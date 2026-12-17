/**
 * Retention: door-scanner submissions are transient — if a denied scan isn't
 * acted on within a week, drop it (and its stored snapshot). Emailed photos are
 * NOT expired here; they're kept until a human rejects/approves them.
 */
import { prisma } from "./db";
import { deletePhoto } from "./storage";

const DOOR = "door-scanner";

export async function cleanupExpiredDoorSubmissions(days = 7): Promise<number> {
  const cutoff = new Date(Date.now() - days * 86400000);
  const old = await prisma.photoSubmission.findMany({
    where: {
      fromAddress: DOOR,
      status: { in: ["RECEIVED", "NEEDS_MATCH", "MATCHED"] },
      createdAt: { lt: cutoff },
    },
    select: { id: true, imagePath: true, altImagePaths: true },
  });
  if (old.length === 0) return 0;
  for (const s of old) {
    // Every image the email carried, not just the one in use — otherwise the
    // unpicked ones linger in storage forever.
    for (const key of [s.imagePath, ...s.altImagePaths]) {
      if (key) await deletePhoto(key).catch(() => {});
    }
  }
  await prisma.photoSubmission.deleteMany({ where: { id: { in: old.map((s) => s.id) } } });
  return old.length;
}

/**
 * Photos staged through POST /api/mcp/photo are deleted as soon as add_person
 * uses them. One that was never used (the chat moved on, the bot gave up) is
 * still a face in storage, so drop it after `hours`.
 */
export async function cleanupStagedMcpPhotos(hours = 24): Promise<number> {
  const cutoff = new Date(Date.now() - hours * 3600000);
  const old = await prisma.mcpPhoto.findMany({
    where: { createdAt: { lt: cutoff } },
    select: { id: true, key: true },
  });
  for (const p of old) await deletePhoto(p.key).catch(() => {});
  if (old.length) {
    await prisma.mcpPhoto.deleteMany({ where: { id: { in: old.map((p) => p.id) } } });
  }
  return old.length;
}
