"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@ytc/core";
import { audit } from "@/lib/audit";
import { requireAdmin } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";
import { MCP_PERMS, newMcpToken } from "@/lib/mcpAuth";

export type McpTokenState = { error?: string; token?: string; name?: string };

const createSchema = z.object({
  name: z.string().trim().min(1).max(80),
  perms: z.array(z.enum(MCP_PERMS)).min(1),
  allDoors: z.boolean(),
  doorKeys: z.array(z.string().min(1)),
});

export async function createMcpToken(
  _prev: McpTokenState,
  formData: FormData,
): Promise<McpTokenState> {
  const admin = await requireAdmin();
  const t = getDictionary(await getLocale());
  const parsed = createSchema.safeParse({
    name: formData.get("name"),
    perms: formData.getAll("perms").map(String),
    allDoors: formData.get("allDoors") === "on",
    doorKeys: formData.getAll("doorKeys").map(String),
  });
  if (!parsed.success) return { error: t.common.error };
  const { name, allDoors } = parsed.data;
  // Adding people implies seeing the doors (the bot has to list them).
  const perms = [...new Set<string>(["view", ...parsed.data.perms])];

  let doorKeys: string[] = [];
  if (!allDoors) {
    const known = await prisma.device.findMany({
      where: { key: { in: parsed.data.doorKeys } },
      select: { key: true },
    });
    doorKeys = known.map((d) => d.key);
    if (doorKeys.length === 0) return { error: t.mcp.noDoors };
  }

  const { token, tokenHash, prefix } = newMcpToken();
  const row = await prisma.mcpToken.create({
    data: { name, tokenHash, prefix, perms, allDoors, doorKeys, createdById: admin.id },
  });
  await audit({
    actorId: admin.id,
    action: "mcpToken.create",
    targetType: "McpToken",
    targetId: row.id,
    meta: { name, perms, allDoors, doorKeys },
  });
  revalidatePath("/admin/mcp-tokens");
  return { token, name };
}

export async function revokeMcpToken(formData: FormData) {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const row = await prisma.mcpToken.findUnique({ where: { id } });
  if (!row || row.revokedAt) return;
  await prisma.mcpToken.update({ where: { id }, data: { revokedAt: new Date() } });
  await audit({
    actorId: admin.id,
    action: "mcpToken.revoke",
    targetType: "McpToken",
    targetId: id,
    meta: { name: row.name },
  });
  revalidatePath("/admin/mcp-tokens");
}
