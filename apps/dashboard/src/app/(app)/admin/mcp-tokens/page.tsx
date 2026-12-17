import { prisma } from "@ytc/core";
import { headers } from "next/headers";
import { requireAdmin } from "@/lib/auth";
import { getLocale } from "@/lib/locale";
import { getDictionary } from "@/lib/i18n";
import { revokeMcpToken } from "./actions";
import CreateMcpTokenForm from "./CreateMcpTokenForm";

export const dynamic = "force-dynamic";

export default async function McpTokensPage() {
  await requireAdmin();
  const locale = await getLocale();
  const t = getDictionary(locale);
  const [tokens, doors, users] = await Promise.all([
    prisma.mcpToken.findMany({ orderBy: [{ revokedAt: "asc" }, { createdAt: "desc" }] }),
    prisma.device.findMany({
      where: { active: true },
      orderBy: { sortOrder: "asc" },
      select: { key: true, name: true },
    }),
    prisma.staffUser.findMany({ select: { id: true, name: true } }),
  ]);
  const doorName = new Map(doors.map((d) => [d.key, d.name]));
  const userName = new Map(users.map((u) => [u.id, u.name]));
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "access.ytchaim.com";
  const endpoint = `https://${host}/api/mcp`;
  const date = (d: Date | null) =>
    d ? d.toLocaleString(locale === "he" ? "he-IL" : "en-GB", { dateStyle: "medium", timeStyle: "short" }) : t.mcp.never;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold">{t.mcp.title}</h1>
        <p className="text-stone-500">{t.mcp.subtitle}</p>
        <p className="mt-2 text-sm text-stone-600">
          {t.mcp.endpoint}:{" "}
          <code dir="ltr" className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">
            {endpoint}
          </code>
        </p>
      </div>

      <div className="rounded-xl border border-stone-200 bg-white overflow-x-auto">
        {tokens.length === 0 ? (
          <p className="px-4 py-6 text-sm text-stone-500">{t.mcp.none}</p>
        ) : (
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-stone-50 text-stone-500">
              <tr>
                <th className="px-4 py-3 font-medium text-start">{t.mcp.name}</th>
                <th className="px-4 py-3 font-medium text-start">{t.mcp.perms}</th>
                <th className="px-4 py-3 font-medium text-start">{t.mcp.doors}</th>
                <th className="px-4 py-3 font-medium text-start">{t.mcp.created}</th>
                <th className="px-4 py-3 font-medium text-start">{t.mcp.lastUsed}</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {tokens.map((tk) => (
                <tr key={tk.id} className={tk.revokedAt ? "text-stone-400" : undefined}>
                  <td className="px-4 py-3">
                    <div className="font-medium">{tk.name}</div>
                    <code dir="ltr" className="text-xs text-stone-400">{tk.prefix}…</code>
                  </td>
                  <td className="px-4 py-3">
                    {tk.perms.includes("enroll") ? t.mcp.permEnroll : t.mcp.permView}
                  </td>
                  <td className="px-4 py-3">
                    {tk.allDoors
                      ? t.mcp.allDoors
                      : tk.doorKeys.map((k) => doorName.get(k) ?? k).join(", ")}
                  </td>
                  <td className="px-4 py-3">
                    {date(tk.createdAt)}
                    <div className="text-xs text-stone-400">{userName.get(tk.createdById) ?? ""}</div>
                  </td>
                  <td className="px-4 py-3">{date(tk.lastUsedAt)}</td>
                  <td className="px-4 py-3 text-end">
                    {tk.revokedAt ? (
                      <span className="text-xs">{t.mcp.revoked}</span>
                    ) : (
                      <form action={revokeMcpToken}>
                        <input type="hidden" name="id" value={tk.id} />
                        <button type="submit" className="text-xs text-red-700 hover:underline">
                          {t.mcp.revoke}
                        </button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-6 max-w-md">
        <h2 className="font-semibold mb-4">{t.mcp.createTitle}</h2>
        <CreateMcpTokenForm doors={doors} />
      </div>
    </div>
  );
}
