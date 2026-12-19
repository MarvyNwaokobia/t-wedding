// Copy every guest picture from the live site's storage (Supabase) to your computer.
//   1. Put SUPABASE_URL and SUPABASE_SERVICE_KEY in a file called .env.local (once)
//   2. npm run photos
// Pictures land in the "guest-photos" folder, "approved" and "waiting" (not yet approved) kept apart.
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
for (const file of [".env.local", ".env"]) if (existsSync(join(root, file))) process.loadEnvFile(join(root, file));
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_KEY) {
  console.error("No storage key found. Put SUPABASE_URL and SUPABASE_SERVICE_KEY in .env.local");
  process.exit(1);
}

const { supabaseStore } = await import("./lib/supabase-store.js");
const folders = { approved: "approved", pending: "waiting" };

// "1766140000000-abc….<name>.jpg" -> "2026-12-19_143000_Ada_abc12345.jpg"
const readable = (id) => {
  const [stamp, hex] = id.split(".")[0].split("-");
  const when = new Date(Number(stamp)).toISOString().replace(/\..*/, "").replace("T", "_").replaceAll(":", "");
  const who = Buffer.from(id.split(".")[1], "base64url").toString().replace(/[^\p{L}\p{N}]+/gu, "_").replace(/^_|_$/g, "");
  return `${when}_${who ? `${who}_` : ""}${hex.slice(0, 8)}.jpg`;
};

let saved = 0;
let had = 0;
for (const [remote, local] of Object.entries(folders)) {
  const target = join(root, "guest-photos", local);
  await mkdir(target, { recursive: true });
  for (const { id, url } of await supabaseStore.list(remote)) {
    const path = join(target, readable(id));
    if (existsSync(path)) { had++; continue; }
    const response = await fetch(url);
    if (!response.ok) { console.error(`Couldn't get ${id} (${response.status})`); continue; }
    await writeFile(path, Buffer.from(await response.arrayBuffer()));
    saved++;
  }
}
console.log(`${saved} new picture${saved === 1 ? "" : "s"} saved, ${had} already here. Folder: ${join(root, "guest-photos")}`);
