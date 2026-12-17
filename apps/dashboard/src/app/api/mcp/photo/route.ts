/**
 * POST /api/mcp/photo   (Authorization: Bearer ytc_mcp_…, `enroll` perm)
 *   body: multipart/form-data with `photo`, or the raw image bytes with an
 *         image/* Content-Type
 * -> { photo_id, expires_in_hours } | { error }
 *
 * Stages a photo for the MCP `add_person` tool. An LLM can't pass a
 * multi-megabyte photo as a tool argument, so the client (the WhatsApp bot)
 * uploads it here and gives Claude the short id instead. The photo is deleted
 * when add_person uses it, or by the worker after a day.
 */
import { randomBytes } from "node:crypto";
import { prisma, putPhoto } from "@ytc/core";
import { mcpAccess } from "@/lib/mcpAuth";
import { can } from "@/lib/access";

export const dynamic = "force-dynamic";

const MAX_BYTES = 15 * 1024 * 1024; // same limit as the web form and the phone app

export async function POST(request: Request) {
  const a = await mcpAccess(request);
  if (!a) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (!can(a, "enroll")) return Response.json({ error: "forbidden" }, { status: 403 });

  const contentType = request.headers.get("content-type") ?? "";
  let bytes: Uint8Array;
  let type = "image/jpeg";
  try {
    if (contentType.startsWith("multipart/form-data")) {
      const photo = (await request.formData()).get("photo");
      if (!(photo instanceof File) || photo.size === 0) {
        return Response.json({ error: "photo_required" }, { status: 400 });
      }
      if (photo.size > MAX_BYTES) return Response.json({ error: "photo_too_large" }, { status: 400 });
      bytes = new Uint8Array(await photo.arrayBuffer());
      if (photo.type.startsWith("image/")) type = photo.type;
    } else if (contentType.startsWith("image/")) {
      bytes = new Uint8Array(await request.arrayBuffer());
      type = contentType.split(";")[0]!.trim();
    } else {
      return Response.json({ error: "photo_required" }, { status: 400 });
    }
  } catch {
    return Response.json({ error: "upload_incomplete" }, { status: 400 });
  }
  if (bytes.length === 0) return Response.json({ error: "photo_required" }, { status: 400 });
  if (bytes.length > MAX_BYTES) return Response.json({ error: "photo_too_large" }, { status: 400 });

  const id = randomBytes(16).toString("hex");
  const key = `mcp-staging/${id}`;
  await putPhoto(key, bytes, type);
  await prisma.mcpPhoto.create({ data: { id, key, tokenId: a.token.id } });
  return Response.json({ photo_id: id, expires_in_hours: 24 });
}
