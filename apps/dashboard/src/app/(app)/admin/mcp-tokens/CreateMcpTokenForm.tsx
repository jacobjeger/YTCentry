"use client";

import { useActionState, useState } from "react";
import { createMcpToken, type McpTokenState } from "./actions";
import { useT } from "@/components/LocaleProvider";

const input =
  "rounded-lg border border-stone-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-bronze";

export default function CreateMcpTokenForm({
  doors,
}: {
  doors: { key: string; name: string }[];
}) {
  const t = useT();
  const [state, action, pending] = useActionState<McpTokenState, FormData>(createMcpToken, {});
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const copied = !!state.token && copiedToken === state.token;

  return (
    <div className="flex flex-col gap-4">
      {state.token ? (
        <div className="rounded-lg border border-amber-300 bg-amber-50 p-4">
          <p className="text-sm font-medium text-amber-900">{t.mcp.tokenOnce}</p>
          <p className="mt-1 text-xs text-amber-800">{state.name}</p>
          <div className="mt-2 flex items-center gap-2">
            <code dir="ltr" className="flex-1 break-all rounded bg-white px-2 py-1.5 text-xs">
              {state.token}
            </code>
            <button
              type="button"
              onClick={() => {
                const tk = state.token!;
                navigator.clipboard?.writeText(tk).then(() => setCopiedToken(tk));
              }}
              className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium"
            >
              {copied ? t.mcp.copied : t.mcp.copy}
            </button>
          </div>
        </div>
      ) : null}

      {/* keyed on the token, so a successful create starts a fresh, empty form */}
      <form key={state.token ?? "new"} action={action} className="flex flex-col gap-3">
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium text-stone-700">{t.mcp.name}</span>
          <input name="name" required maxLength={80} placeholder={t.mcp.namePh} className={input} />
        </label>

        <fieldset className="flex flex-col gap-1.5">
          <legend className="mb-1 text-sm font-medium text-stone-700">{t.mcp.perms}</legend>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="perms" value="view" defaultChecked disabled />
            <input type="hidden" name="perms" value="view" />
            {t.mcp.permView}
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="perms" value="enroll" defaultChecked />
            {t.mcp.permEnroll}
          </label>
        </fieldset>

        <DoorsField doors={doors} />

        {state.error ? <p className="text-sm text-red-600">{state.error}</p> : null}
        <button
          type="submit"
          disabled={pending}
          className="mt-2 rounded-lg bg-bronze px-4 py-2.5 font-medium text-white hover:bg-bronze-dark disabled:opacity-60"
        >
          {pending ? t.mcp.creating : t.mcp.create}
        </button>
      </form>
    </div>
  );
}

function DoorsField({ doors }: { doors: { key: string; name: string }[] }) {
  const t = useT();
  const [allDoors, setAllDoors] = useState(true);
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1 text-sm font-medium text-stone-700">{t.mcp.doors}</legend>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="allDoors"
          checked={allDoors}
          onChange={(e) => setAllDoors(e.target.checked)}
        />
        {t.mcp.allDoors}
      </label>
      {!allDoors
        ? doors.map((d) => (
            <label key={d.key} className="flex items-center gap-2 ps-6 text-sm">
              <input type="checkbox" name="doorKeys" value={d.key} />
              {d.name}
            </label>
          ))
        : null}
    </fieldset>
  );
}
