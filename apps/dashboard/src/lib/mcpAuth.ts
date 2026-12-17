/**
 * MCP tokens: bearer auth for /api/mcp and /api/mcp/photo.
 *
 * An admin creates a token in Admin → MCP tokens and picks its permissions
 * (`view`, `enroll`) and doors. The token is shown once; only its SHA-256 is
 * stored. A request resolves to an ordinary `Access`, so `can()`,
 * `filterDoors()` and `canUseDoors()` from lib/access apply unchanged. The
 * token never acts as an admin, whatever its creator is.
 *
 * Actions are attributed to the admin who created the token. If that login is
 * disabled, every token they made stops working with it.
 */
import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { prisma, type McpToken } from "@ytc/core";
import type { Access } from "./access";
import type { Perm } from "./portal-core";

/** What a token can be given. Deliberately small: no remove, no admin. */
export const MCP_PERMS = ["view", "enroll"] as const satisfies readonly Perm[];
export type McpPerm = (typeof MCP_PERMS)[number];

const PREFIX = "ytc_mcp_";

export function hashMcpToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/** A new random token and what gets stored for it. */
export function newMcpToken(): { token: string; tokenHash: string; prefix: string } {
  const token = PREFIX + randomBytes(24).toString("base64url");
  return { token, tokenHash: hashMcpToken(token), prefix: token.slice(0, PREFIX.length + 4) };
}

export interface McpAccess extends Access {
  token: McpToken;
}

/** Resolve the bearer token on a request, or null. */
export async function mcpAccess(req: Request): Promise<McpAccess | null> {
  const header = req.headers.get("authorization") ?? "";
  const match = /^Bearer\s+(ytc_mcp_[A-Za-z0-9_-]{20,})\s*$/i.exec(header.trim());
  if (!match) return null;

  const token = await prisma.mcpToken.findUnique({
    where: { tokenHash: hashMcpToken(match[1]) },
  });
  if (!token || token.revokedAt) return null;

  const user = await prisma.staffUser.findUnique({ where: { id: token.createdById } });
  if (!user || !user.active) return null;

  // At most once a minute, so a busy chat doesn't write on every call.
  if (!token.lastUsedAt || Date.now() - token.lastUsedAt.getTime() > 60_000) {
    await prisma.mcpToken
      .update({ where: { id: token.id }, data: { lastUsedAt: new Date() } })
      .catch(() => undefined);
  }

  const perms = new Set<Perm>(
    token.perms.filter((p): p is McpPerm => (MCP_PERMS as readonly string[]).includes(p)),
  );
  return {
    isAdmin: false,
    perms,
    doorKeys: token.allDoors ? null : token.doorKeys,
    user,
    via: "local",
    displayName: `${token.name} (MCP)`,
    token,
  };
}
