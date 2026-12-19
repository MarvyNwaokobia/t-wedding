// Preview on your own computer:  node dev-server.mjs  then open http://localhost:4321
// Guest pictures are kept in the "guest-uploads" folder, or in Supabase when .env.local has the storage keys.
import { randomBytes } from "node:crypto";
import { createServer } from "node:http";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { mkdir, readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { handle } from "./lib/gallery.js";
import { supabaseStore } from "./lib/supabase-store.js";

const root = dirname(fileURLToPath(import.meta.url));
const uploads = join(root, "guest-uploads");
const codeFile = join(root, ".passcode");
if (!existsSync(codeFile)) writeFileSync(codeFile, randomBytes(5).toString("hex"), { mode: 0o600 });
process.env.ADMIN_PASSCODE = readFileSync(codeFile, "utf8").trim();
if (existsSync(join(root, ".env.local"))) process.loadEnvFile(join(root, ".env.local"));
const online = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_KEY); // true = use the real Supabase storage

const folder = async (name) => {
  await mkdir(join(uploads, name), { recursive: true });
  return join(uploads, name);
};
const folderStore = {
  list: async (name) => (await readdir(await folder(name))).map((id) => ({ id, url: `/uploads/${name}/${id}` })),
  save: async (name, id, bytes) => writeFile(join(await folder(name), id), bytes),
  move: async (from, to, id) => rename(join(uploads, from, id), join(await folder(to), id)).catch(() => {}),
  remove: async (name, id) => rm(join(uploads, name, id), { force: true }),
};

const store = online ? supabaseStore : folderStore;

const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".jpg": "image/jpeg", ".png": "image/png" };
const publicFile = /^\/(index\.html|admin\.html|styles\.css|(details|script|upload|admin)\.js|photos\/[\w-]+\.(jpg|png))$/;
const guestFile = /^\/uploads\/((pending|approved)\/\d{13}-[a-f0-9]{24}\.[\w-]*\.jpg)$/;

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  try {
    if (url.pathname === "/api/photos") {
      const chunks = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > 5 * 1024 * 1024) return res.writeHead(413).end();
        chunks.push(chunk);
      }
      const body = ["GET", "HEAD"].includes(req.method) ? undefined : Buffer.concat(chunks);
      const answer = await handle(new Request(url, { method: req.method, headers: req.headers, body }), store);
      res.writeHead(answer.status, Object.fromEntries(answer.headers));
      return res.end(Buffer.from(await answer.arrayBuffer()));
    }
    const path = url.pathname === "/" ? "/index.html" : url.pathname;
    const guest = path.match(guestFile);
    if (!guest && !publicFile.test(path)) return res.writeHead(404).end("Not found");
    const data = await readFile(guest ? join(uploads, guest[1]) : join(root, path));
    res.writeHead(200, { "content-type": types[extname(path)], "cache-control": "no-store" }).end(data);
  } catch {
    res.writeHead(404).end("Not found");
  }
}).listen(4321, "127.0.0.1", () => console.log(`Wedding site: http://localhost:4321 (pictures: ${online ? "Supabase storage" : "guest-uploads folder"})`));
