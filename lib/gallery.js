// Guest photo rules, shared by the live site (api/photos.js) and the local preview (dev-server.mjs).
// A photo waits in "pending" until the couple approves it with their passcode.
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

const MAX_BYTES = 4 * 1024 * 1024;
const MAX_PENDING = 300;
const ID = /^\d{13}-[a-f0-9]{24}\.[A-Za-z0-9_-]{0,220}\.jpg$/;

const reply = (status, body) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

const isCouple = (request) => {
  const secret = process.env.ADMIN_PASSCODE;
  if (!secret) return false;
  const hash = (text) => createHash("sha256").update(text).digest();
  return timingSafeEqual(hash(request.headers.get("x-passcode") || ""), hash(secret));
};

const describe = ({ id, url }) => ({ id, url, name: Buffer.from(id.split(".")[1], "base64url").toString() });
const newestFirst = (items) => items.filter((i) => ID.test(i.id)).sort((a, b) => b.id.localeCompare(a.id)).map(describe);

export async function handle(request, store) {
  const query = new URL(request.url).searchParams;

  if (request.method === "GET") {
    if (!query.has("pending")) return reply(200, { photos: newestFirst(await store.list("approved")) });
    if (!isCouple(request)) return reply(401, { error: "Wrong passcode" });
    return reply(200, { photos: newestFirst(await store.list("pending")) });
  }

  if (request.method === "POST") {
    const bytes = Buffer.from(await request.arrayBuffer());
    if (bytes.length > MAX_BYTES) return reply(413, { error: "That picture is too large" });
    if (!(bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff)) return reply(415, { error: "That file is not a picture we can use" });
    if ((await store.list("pending")).length >= MAX_PENDING) return reply(429, { error: "Lots of pictures are waiting. Please try again later" });
    const name = Buffer.from((query.get("name") || "").trim().slice(0, 40)).toString("base64url");
    await store.save("pending", `${Date.now()}-${randomBytes(12).toString("hex")}.${name}.jpg`, bytes);
    return reply(201, { ok: true });
  }

  if (request.method === "PATCH") {
    if (!isCouple(request)) return reply(401, { error: "Wrong passcode" });
    const { id, action } = await request.json().catch(() => ({}));
    if (!ID.test(id || "")) return reply(400, { error: "Unknown picture" });
    if (action === "approve") await store.move("pending", "approved", id);
    else if (action === "reject") await store.remove("pending", id);
    else if (action === "remove") await store.remove("approved", id);
    else return reply(400, { error: "Unknown action" });
    return reply(200, { ok: true });
  }

  return reply(405, { error: "Not allowed" });
}
