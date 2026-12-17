/**
 * POST /api/mcp  — a small MCP server (Streamable HTTP, stateless, JSON replies).
 *
 * Auth: `Authorization: Bearer ytc_mcp_…`, a token an admin created in
 * Admin → MCP tokens. Its permissions and doors limit every tool.
 *
 * Tools:
 *   list_doors     the doors this token may use (no door contact, fast)
 *   health         live check of each door + how many people wait to sync
 *   search_people  find people already enrolled, to catch duplicates
 *   add_person     enroll a face on doors (photo_id from /api/mcp/photo, or base64)
 *
 * Hand-rolled rather than the MCP SDK: the server only needs initialize,
 * tools/list and tools/call, answered as plain JSON, which every MCP client
 * accepts for a stateless server, and it keeps the route free of transport
 * code that has to suit Next's route handlers.
 */
import { z } from "zod";
import {
  prisma,
  getDoorHealth,
  getPhotoBytes,
  deletePhoto,
  isUnreachableError,
  type Device,
  type McpPhoto,
} from "@ytc/core";
import { enrollPerson, EnrollError } from "@/lib/enroll";
import { mcpAccess, type McpAccess } from "@/lib/mcpAuth";
import { can, allowedDoorIds, filterDoors } from "@/lib/access";
import { audit } from "@/lib/audit";
import { describeDeviceError } from "@/lib/device";

export const dynamic = "force-dynamic";
export const maxDuration = 120; // pushing to three doors can take a while

const SERVER_INFO = { name: "ytc-entry", version: "1.0.0" };
const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const MAX_PHOTO_BYTES = 15 * 1024 * 1024;

const INSTRUCTIONS =
  "YTC Entry adds people to the Akuvox face scanners at the doors. To add someone you " +
  "need a photo of their face, their name, and which doors. Call list_doors to get the " +
  "door names, search_people to check they aren't already enrolled, then add_person. " +
  "A door that is offline does not lose the person: they are queued and land on the " +
  "door by themselves when it is back.";

// ── Tools ────────────────────────────────────────────────────────────────────

type ToolResult = { text: string; isError?: boolean };
type Tool = {
  name: string;
  title: string;
  description: string;
  perm: "view" | "enroll";
  inputSchema: Record<string, unknown>;
  run: (a: McpAccess, args: unknown) => Promise<ToolResult>;
};

const json = (v: unknown): ToolResult => ({ text: JSON.stringify(v, null, 2) });
const fail = (msg: string): ToolResult => ({ text: msg, isError: true });

async function scopedDoors(a: McpAccess): Promise<Device[]> {
  const doors = await prisma.device.findMany({
    where: { active: true },
    orderBy: { sortOrder: "asc" },
  });
  return filterDoors(a, doors);
}

const searchArgs = z.object({ query: z.string().trim().min(1).max(100) });

const addArgs = z
  .object({
    name: z.string().trim().min(1).max(64),
    doors: z.array(z.string().trim().min(1)).optional(),
    photo_id: z.string().regex(/^[a-f0-9]{32}$/).optional(),
    photo_base64: z.string().min(100).optional(),
    group: z.string().trim().max(64).optional(),
    requested_by: z.string().trim().max(120).optional(),
  })
  .refine((v) => !!v.photo_id !== !!v.photo_base64, {
    message: "Give exactly one of photo_id or photo_base64.",
  });

const TOOLS: Tool[] = [
  {
    name: "list_doors",
    title: "List doors",
    description:
      "The doors (face scanners) this token can add people to, with their ids and names. " +
      "Does not contact the doors, so it is fast. Use the names when asking which doors.",
    perm: "view",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    async run(a) {
      const doors = await scopedDoors(a);
      return json({ doors: doors.map((d) => ({ id: d.id, name: d.name })) });
    },
  },
  {
    name: "health",
    title: "Door health",
    description:
      "Live check of every door this token can use: online (answered and accepted our " +
      "login), offline (unreachable; additions queue and sync by themselves), or problem " +
      "(the door refused us; a person has to fix it). Also how many people are waiting " +
      "to sync to each door. Takes up to ~6 seconds.",
    perm: "view",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    async run(a) {
      const allowed = await allowedDoorIds(a);
      const all = await getDoorHealth();
      const doors = all.filter((d) => allowed === null || allowed.has(d.id));
      return json({
        doors: doors.map((d) => ({
          name: d.name,
          state: d.state,
          ms: d.ms,
          waiting_to_sync: d.waiting,
          ...(d.error ? { error: d.error } : {}),
        })),
        all_online: doors.every((d) => d.state === "online"),
      });
    },
  },
  {
    name: "search_people",
    title: "Search people",
    description:
      "Find people already enrolled whose name contains the query (case-insensitive). " +
      "Call this before add_person so you can warn about a duplicate.",
    perm: "view",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Part of a name" } },
      required: ["query"],
      additionalProperties: false,
    },
    async run(a, raw) {
      const p = searchArgs.safeParse(raw);
      if (!p.success) return fail("query is required.");
      const allowed = await allowedDoorIds(a);
      const rows = await prisma.enrollee.findMany({
        where: {
          displayName: { contains: p.data.query, mode: "insensitive" },
          status: { not: "REMOVED" },
          ...(allowed ? { devices: { some: { deviceId: { in: [...allowed] } } } } : {}),
        },
        include: { devices: { include: { device: { select: { name: true } } } } },
        orderBy: { createdAt: "desc" },
        take: 15,
      });
      return json({
        people: rows.map((e) => ({
          name: e.displayName,
          user_id: e.akuvoxUserId,
          added: e.createdAt.toISOString().slice(0, 10),
          doors: e.devices.map((d) => ({ door: d.device.name, status: d.status })),
        })),
      });
    },
  },
  {
    name: "add_person",
    title: "Add a person to the doors",
    description:
      "Enroll a face on the doors. Needs the person's name exactly as it should appear on " +
      "the door, the photo (photo_id from an upload, or photo_base64), and the doors by " +
      "name or id (omit doors for every door). Returns, per door: added, queued (door " +
      "offline; it syncs by itself, do NOT add the person again), or failed with the reason.",
    perm: "enroll",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Full name as it should show on the door" },
        doors: {
          type: "array",
          items: { type: "string" },
          description: "Door names or ids from list_doors. Omit for every door.",
        },
        photo_id: { type: "string", description: "Id returned by POST /api/mcp/photo" },
        photo_base64: { type: "string", description: "The photo itself, base64 (JPEG/PNG)" },
        group: { type: "string", description: "Optional door user group" },
        requested_by: {
          type: "string",
          description: "Who asked for this person to be added (name or phone), for the log",
        },
      },
      required: ["name"],
      additionalProperties: false,
    },
    run: addPerson,
  },
];

async function addPerson(a: McpAccess, raw: unknown): Promise<ToolResult> {
  const p = addArgs.safeParse(raw);
  if (!p.success) return fail(p.error.issues.map((i) => i.message).join(" "));
  const args = p.data;

  // Doors: by id or by name, limited to the token's scope.
  const doors = await scopedDoors(a);
  if (doors.length === 0) return fail("This token has no doors it may use.");
  let chosen: Device[];
  if (!args.doors?.length || args.doors.some((d) => /^(all|כל הדלתות|הכל)$/i.test(d))) {
    chosen = doors;
  } else {
    chosen = [];
    const unknown: string[] = [];
    for (const want of args.doors) {
      const w = want.toLowerCase();
      const hit =
        doors.find((d) => d.id === want) ??
        doors.find((d) => d.name.toLowerCase() === w) ??
        doors.find((d) => d.key.toLowerCase() === w);
      if (hit) {
        if (!chosen.includes(hit)) chosen.push(hit);
      } else unknown.push(want);
    }
    if (unknown.length) {
      return fail(
        `Unknown door(s): ${unknown.join(", ")}. Doors you can use: ${doors.map((d) => d.name).join(", ")}.`,
      );
    }
  }

  // Photo.
  let image: Uint8Array;
  let staged: McpPhoto | null = null;
  if (args.photo_id) {
    staged = await prisma.mcpPhoto.findUnique({ where: { id: args.photo_id } });
    if (!staged || staged.tokenId !== a.token.id) {
      return fail("That photo_id is unknown or expired. Upload the photo again.");
    }
    try {
      image = await getPhotoBytes(staged.key);
    } catch {
      return fail("That photo could not be read back. Upload it again.");
    }
  } else {
    try {
      image = new Uint8Array(Buffer.from(args.photo_base64!, "base64"));
    } catch {
      return fail("photo_base64 is not valid base64.");
    }
    if (image.length > MAX_PHOTO_BYTES) return fail("The photo is larger than 15 MB.");
  }

  let result;
  try {
    result = await enrollPerson({
      displayName: args.name,
      groupName: args.group || null,
      source: "MANUAL",
      image,
      actorId: a.user.id,
      deviceIds: chosen.map((d) => d.id),
    });
  } catch (e) {
    if (e instanceof EnrollError) return fail(`The photo was not accepted: ${e.message}`);
    return fail(describeDeviceError(e, "add person"));
  } finally {
    // The enrollee has its own copy of the photo; the staged one is done either way.
    if (staged) {
      await deletePhoto(staged.key).catch(() => undefined);
      await prisma.mcpPhoto.delete({ where: { id: staged.id } }).catch(() => undefined);
    }
  }

  const perDoor = result.perDoor.map((d) => ({
    door: d.name,
    result: d.ok ? "added" : isUnreachableError(d.error) ? "queued" : "failed",
    ...(d.ok ? {} : { reason: d.error }),
  }));
  await audit({
    actorId: a.user.id,
    action: "mcp.addPerson",
    targetType: "Enrollee",
    targetId: result.enrollee.id,
    meta: {
      via: "mcp",
      token: a.token.name,
      requestedBy: args.requested_by ?? null,
      doors: perDoor.map((d) => `${d.door}: ${d.result}`),
    },
  });

  return {
    text: JSON.stringify(
      {
        name: result.enrollee.displayName,
        user_id: result.enrollee.akuvoxUserId,
        doors: perDoor,
        note: perDoor.some((d) => d.result === "queued")
          ? "Queued doors are offline right now. The person is saved and will be added automatically when the door is back. Do not add them again."
          : undefined,
      },
      null,
      2,
    ),
    isError: perDoor.length > 0 && perDoor.every((d) => d.result === "failed"),
  };
}

// ── JSON-RPC plumbing ────────────────────────────────────────────────────────

type RpcRequest = { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: Record<string, unknown> };

const rpcError = (id: RpcRequest["id"], code: number, message: string) => ({
  jsonrpc: "2.0" as const,
  id: id ?? null,
  error: { code, message },
});

async function handle(a: McpAccess, req: RpcRequest): Promise<object | null> {
  const isNotification = req.id === undefined;
  switch (req.method) {
    case "initialize": {
      const asked = String(req.params?.protocolVersion ?? "");
      return {
        jsonrpc: "2.0",
        id: req.id,
        result: {
          protocolVersion: PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[1],
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER_INFO,
          instructions: INSTRUCTIONS,
        },
      };
    }
    case "ping":
      return { jsonrpc: "2.0", id: req.id, result: {} };
    case "tools/list":
      return {
        jsonrpc: "2.0",
        id: req.id,
        result: {
          tools: TOOLS.filter((t) => can(a, t.perm)).map((t) => ({
            name: t.name,
            title: t.title,
            description: t.description,
            inputSchema: t.inputSchema,
          })),
        },
      };
    case "tools/call": {
      const tool = TOOLS.find((t) => t.name === req.params?.name);
      if (!tool) return rpcError(req.id, -32602, `Unknown tool: ${String(req.params?.name)}`);
      let r: ToolResult;
      if (!can(a, tool.perm)) {
        r = fail(`This token is not allowed to ${tool.perm === "enroll" ? "add people" : "view doors"}.`);
      } else {
        try {
          r = await tool.run(a, req.params?.arguments ?? {});
        } catch (e) {
          console.error(`[mcp] ${tool.name} failed`, e);
          r = fail(e instanceof Error ? e.message : String(e));
        }
      }
      return {
        jsonrpc: "2.0",
        id: req.id,
        result: { content: [{ type: "text", text: r.text }], isError: !!r.isError },
      };
    }
    default:
      if (isNotification) return null; // notifications/initialized and friends
      return rpcError(req.id, -32601, `Method not found: ${req.method}`);
  }
}

export async function POST(request: Request) {
  const a = await mcpAccess(request);
  if (!a) {
    return Response.json(rpcError(null, -32001, "Unauthorized: a valid MCP token is required."), {
      status: 401,
      headers: { "WWW-Authenticate": 'Bearer realm="ytc-entry-mcp"' },
    });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(rpcError(null, -32700, "Parse error"), { status: 400 });
  }

  const batch = Array.isArray(body) ? body : [body];
  const out: object[] = [];
  for (const msg of batch) {
    if (!msg || typeof msg !== "object" || typeof (msg as RpcRequest).method !== "string") {
      // A response or junk; clients only send responses for server requests, which we never make.
      continue;
    }
    const r = await handle(a, msg as RpcRequest);
    if (r) out.push(r);
  }

  if (out.length === 0) return new Response(null, { status: 202 });
  return Response.json(Array.isArray(body) ? out : out[0]);
}

/** Stateless server: no server-to-client stream, no sessions to end. */
export function GET() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}
export function DELETE() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}
