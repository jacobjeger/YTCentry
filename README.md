# YTC Entry — Face Enrollment Dashboard

A friendly web dashboard for managing the yeshiva's **Akuvox E16C** face scanners,
so office staff (not just IT) can add and manage who gets through the doors.
Hebrew (primary, RTL) and English, auto-detected from the browser.

---

## What it does

- **Add a person** — type a name, pick a photo (upload or webcam), choose the
  door(s) + group + optional PIN. The face is pushed to the scanner and verified
  before it reports success.
- **Review queue** — photos that arrive by email *or* as denied door scans get
  matched to people and approved into the door. Door scans expire after a week;
  emails are kept until rejected.
- **Directory** — everyone on a door (legacy + system-added) in one fast,
  cached, paginated, sortable, searchable list. Edit a person's name/PIN/group
  (face preserved), replace their photo, re-push, download their photo, or remove
  them (with a confirm; stronger warning for pre-existing records).
- **Temporary PINs** — PIN-only guest codes (no face) that **auto-expire** (1h–7d),
  with a live countdown, "add time", and revoke. Auto-deleted from the door when
  they lapse.
- **Multiple doors** — front + kitchen scanners; a person is pushed to whichever
  doors you select. Doors are managed in Settings (URL + web password, connection-
  tested on add).
- **Staff & roles** — admin-created logins (argon2), ADMIN/STAFF, full audit log.

Reserved-ID policy: this system only ever writes UserIDs **≥ 100000** (temp PINs
use **≥ 200000**). The ~832 pre-existing hand-managed records are shown read-only
and never written by automation.

---

## Architecture

```
[Staff browser] → [dashboard (Railway, Next.js 16)] → [Postgres (Railway)]
        │                    │  ▲                            ▲
        │                    │  └── reads the door directly through the (public)
        │                    │      Cloudflare tunnel for sync pushes + edits
        ▼                    ▼
  [Railway Bucket (S3)] ← face photos      [worker (Railway service "pusher")]
                                             one process (apps/worker) running:
                                             pusher (apps/pusher)
                                             • drains PushJob queue
                                             • polls denied door scans → Review Queue
                                             • syncs the directory cache (6 h)
                                             • expires temp PINs + old door scans
                                             ingest (apps/ingest)
                                             • IMAP-watches the enrollment mailbox
                                             • matches photos to the roster

         Cloudflare tunnel:  https://door.<your-domain>  →  E16C (LAN)
```

The dashboard and workers reach the door through the existing **Cloudflare
tunnel** (currently not Access-gated), using the device's **`/web` session API**
(login with the web password → token). No on-site agent.

---

## The Akuvox E16C `/web` API (confirmed from live captures)

All under `https://<door>/web`, session from `POST /web {target:login,
action:login, data:{userName, password: md5(webPassword)}}` → `token`.

| Operation | Request |
|---|---|
| List users | `GET /web/user/get?page&search&type=0&facestatus=0` → `data.userList[]` (paged) |
| Create + face | `POST /web/user/set?…&id=0&faceID=0&faceupload=1` + multipart `file` (creates user + face in one call) |
| Create PIN-only | same, `faceupload=0` + empty `file`, `PrivatePIN=…` (unique PIN enforced) |
| Edit (no face) | `POST /web/user/edit?…&faceupload=0&FaceStatus=<0/1>` + empty `file` (preserves face) |
| Delete | `POST /web {target:user, action:del, data:{type:"select", ids:[<internalId>], faceIDs:[<faceId>]}}` |
| Groups | `GET /web/usergroup/get`; delete `{target:usergroup, action:del, data:{type:"select", ids:[…]}}` |
| Schedules | `GET /web/schedule/get`; add `{target:schedule, action:add, data:{name, mode, dayrange_*, weekly, time_*}}` |
| Access log | `GET /web/accesslog/get?page&logstatus=3` → rows `{id,userID,name,type,date,time,status,picture}` (type 4=face, 12=exit; status 1=denied) |
| Snapshot | `GET /Image/DoorPicture/<picture>` (no auth on-device) |

Verify a face actually landed by re-reading the user — `faceID > 0` means a real
template enrolled. `AkuvoxClient` (`packages/core/src/akuvox.ts`) implements all
of this, including CF Access headers and session re-login.

---

## Monorepo (npm workspaces)

- `packages/core` — shared library: `AkuvoxClient`, name matcher, Prisma schema +
  client, storage (S3), id allocation, face validation (sharp → JPEG), queue,
  devices + password crypto, temp PINs, cleanup, audit.
- `apps/dashboard` — Next.js 16 App Router UI + API.
- `apps/pusher` — cloud worker: push queue, denied-scan polling, directory-cache
  sync, temp-PIN + door-scan expiry.
- `apps/ingest` — Gmail IMAP worker: matches emailed photos to the roster.

Each Railway service builds from a Dockerfile (from the repo root) set by
`RAILWAY_DOCKERFILE_PATH`: `dashboard` → `apps/dashboard/Dockerfile`, `pusher` →
`apps/worker/Dockerfile` (pusher + ingest in one process). The `ingest` service
is retired.

**Deploys are automatic:** both services redeploy on every push to `main` that
touches their files (watch paths: `apps/dashboard/**` for the dashboard,
`apps/worker|pusher|ingest/**` for the worker, and `packages/core/**` plus the
root package files for both). Database migrations are **not** run by a deploy:
apply them before pushing code that needs them.

---

## Local development

```bash
npm install
npm run db:generate
# .env files are gitignored — see .env.example. Prisma reads packages/core/.env;
# the dashboard reads apps/dashboard/.env.local (DATABASE_URL, SESSION_SECRET,
# S3_*, AKUVOX_BASE_URL, AKUVOX_WEB_PASSWORD, AGENT_BEARER_TOKEN).
npm run db:migrate
SEED_ADMIN_PASSWORD=… npm run db:seed
npm run dev            # dashboard at http://localhost:3000
```

Infra (Railway project "YTC Entry"): Postgres (+ pg_trgm), a native S3 **Bucket**
`ytc-faces`, and two services: `dashboard`, and `pusher`, which runs
`apps/worker` (pusher + ingest in one process, built to plain JS, Dockerfile
`apps/worker/Dockerfile`). They were separate services until 2026-11; running
them as one halves the memory Railway bills for. Door web
passwords are AES-encrypted in the DB (`DEVICE_SECRET` / `SESSION_SECRET`).

---

## Adding a kitchen door

Settings → **Doors → Add a door**: name + tunnel URL + web password (it connection-
tests before saving). It then appears in the Add Person door picker and the
Directory door selector automatically. Tick "receives emails" only on the front
door (kitchen = staff-only).

---

## YTC central portal (single sign-on)

Staff sign in once at the YTC portal and open Door Access from its sidebar; the
site runs inside the portal's iframe. **The site's own email + password sign-in
is unchanged** — the portal is an extra way in.

**How it works**

1. The portal sends the browser to `GET /portal-sso?token=<JWT>&next=/path`.
   The token is RS256, signed by the portal, valid ~60 s, single use.
2. `lib/portal-core.ts` verifies it with `jose`: `iss=ytc-portal`,
   `aud=doors`, `algorithms=["RS256"]`, `clockTolerance=30`, `exp` required and
   no more than 5 min out. Its `jti` is burned in the `PortalJti` table (pruned
   after a day); a reused token is refused.
3. The user is found by email or created (no usable local password). Their
   portal name, admin flag (`role === "admin"`), `perms` and `scope` are saved
   on the `StaffUser` (`portal*` columns) and refreshed on every portal sign-in.
   A login switched off in Staff stays off.
4. A normal session cookie is started, marked as a portal session; the language
   is set from `lang`; the browser goes to `next` (only a path starting with a
   single `/`, otherwise `/`). Any failure → `/login?error=portal_<code>` with a
   short message; the token is never echoed or logged.

**Permissions** (`lib/access.ts`, checked server-side in every page, Server
Action and API route — hiding a button is cosmetic only):

| key | allows |
|---|---|
| `view` | Home, door status, Directory (photos) |
| `enroll` | Add Person, replace a photo, re-send to the door |
| `review` | Review Queue: approve / reject emailed photos and denied scans |
| `roster` | Roster page: upload, add, remove, download photos |
| `edit_access` | Grant another door; edit name / PIN / group; see PINs |
| `remove` | Remove from a door or from every door |
| `temp_pins` | See / create / extend / revoke temporary PINs |
| `logs` | Activity Log (`/logs`) |
| `admin` | Settings, doors, schedules, staff — implies everything, every door |

Door scope: the token may carry `scope: { "doors": ["front", …] }` using the
door keys as listed in the manifest (the Settings door key with `-` → `_`, e.g. `kitchen_back`; the raw key is accepted too). Missing = every door. Not a list, or no known
door = **no doors** (fail closed). Admins are never limited.

Which access applies is decided by **how the session started**: a portal
session uses the portal's perms; an email + password session (web or phone
app) keeps today's role access — ADMIN everything, STAFF everything but
`/admin`. To cut someone off completely, also disable them in Staff.

**Framing and cookies.** Every response sends
`Content-Security-Policy: frame-ancestors <PORTAL_ORIGINS>` (from env, with the
portal list as default; no `X-Frame-Options`). In production the session cookie
is `SameSite=None; Secure; HttpOnly; Partitioned` so it survives the cross-site
iframe. In a portal session the site's own sign-out and account menu are hidden.

**Manifest.** `GET /portal-manifest.json` (public, cached 5 min) lists the
permissions, sidebar tiles and the `doors` scope options (read from the DB).

**Railway variables (dashboard service)**

- `PORTAL_PUBLIC_KEY` — the portal's public key PEM (literal `\n` is fine).
- `PORTAL_ORIGINS` — optional; space-separated frame-ancestors list.
- Run the migration once: `npm run migrate:deploy -w packages/core` with the
  production `DATABASE_URL` (adds the `portal*` columns and `PortalJti`).

**Testing** with a throwaway key pair (never the real portal key):

```bash
cd apps/dashboard
npx tsx scripts/make-test-token.ts                       # unit tests
npx tsx scripts/make-test-token.ts keys /tmp/pk          # make a test key pair
PORTAL_PUBLIC_KEY="$(cat /tmp/pk/public.pem)" npm run start   # test server
npx tsx scripts/make-test-token.ts e2e http://localhost:3000 /tmp/pk/private.pem
npx tsx scripts/make-test-token.ts sign /tmp/pk/private.pem --perms view,enroll --scope '{"doors":["front"]}'
```

---

## MCP server (assistants, the WhatsApp bot)

`POST /api/mcp` is a small, stateless MCP server (Streamable HTTP, JSON
replies), hand-rolled in `apps/dashboard/src/app/api/mcp/route.ts`. It
authenticates with an MCP token (`Authorization: Bearer ytc_mcp_…`) that an
admin creates in **Admin → MCP tokens**. A token has `view` and optionally
`enroll`, and either all doors or a list of door keys. It never acts as an
admin. Only the token's SHA-256 is stored (`McpToken`), and actions are
attributed to the admin who created it (`lib/mcpAuth.ts`).

| Tool | Perm | What it does |
|---|---|---|
| `list_doors` | view | doors in the token's scope (no door contact) |
| `health` | view | live login probe of each door + people waiting to sync |
| `search_people` | view | enrolled people whose name contains a query |
| `add_person` | enroll | `enrollPerson()` on the chosen doors; per door: added / queued / failed |

Photos: `POST /api/mcp/photo` (multipart `photo`, or raw `image/*` body) stages
an image and returns `photo_id`, which `add_person` takes, so a client never has
to put megabytes of base64 into a tool call. A staged photo is deleted when used,
or by the worker's hourly cleanup after 24 h (`McpPhoto`).

Connect Claude Code:

```bash
claude mcp add --transport http ytc https://access.ytchaim.com/api/mcp \
  --header "Authorization: Bearer ytc_mcp_…"
```

## Known follow-ups

- **Groups & Schedules management UI** — assignment works (a person's
  group + access schedule); the create/edit screens are pending.
- **Scan log** — a text-only "when each person scanned" history (cheap; the
  device already logs it). The new Activity Log covers *changes*, not entries.
- **Remote door unlock** — not supported yet (`AkuvoxClient` has no relay
  trigger), so there is no `unlock` permission.
- **PIN column** in the Directory.
- Rotate the device web password off the setup value; keep it in Railway/Doppler.
