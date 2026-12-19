// Photo storage on Supabase Storage (used by the live site, the local preview and the download script)
// Needs SUPABASE_URL and SUPABASE_SERVICE_KEY. SUPABASE_BUCKET is optional (default "guest-photos").
const settings = () => {
  const base = (process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const key = process.env.SUPABASE_SERVICE_KEY || "";
  if (!base || !key) throw new Error("Storage is not set up: SUPABASE_URL or SUPABASE_SERVICE_KEY is missing");
  const bucket = process.env.SUPABASE_BUCKET || "guest-photos";
  // Old-style keys are JWTs and also go in Authorization; new-style "sb_secret_" keys only go in apikey
  const headers = { apikey: key, ...(key.startsWith("eyJ") && { authorization: `Bearer ${key}` }) };
  return { api: `${base}/storage/v1/object`, bucket, headers, publicUrl: (path) => `${base}/storage/v1/object/public/${bucket}/${path}` };
};

const call = async (url, options, headers) => {
  const response = await fetch(url, { ...options, headers: { ...headers, ...options.headers } });
  if (!response.ok) throw new Error(`Storage said ${response.status}: ${(await response.text()).slice(0, 200)}`);
  return response;
};
const json = { "content-type": "application/json" };

export const supabaseStore = {
  async list(folder) {
    const { api, bucket, headers, publicUrl } = settings();
    const found = [];
    for (let offset = 0; ; offset += 100) {
      const page = await (await call(`${api}/list/${bucket}`, {
        method: "POST", headers: json,
        body: JSON.stringify({ prefix: folder, limit: 100, offset, sortBy: { column: "name", order: "asc" } }),
      }, headers)).json();
      found.push(...page.filter((file) => file.id && !file.name.startsWith(".")));
      if (page.length < 100) break;
    }
    return found.map((file) => ({ id: file.name, url: publicUrl(`${folder}/${file.name}`) }));
  },
  async save(folder, id, bytes) {
    const { api, bucket, headers } = settings();
    await call(`${api}/${bucket}/${folder}/${id}`, { method: "POST", headers: { "content-type": "image/jpeg", "cache-control": "max-age=31536000" }, body: bytes }, headers);
  },
  async move(from, to, id) {
    const { api, bucket, headers } = settings();
    await call(`${api}/move`, { method: "POST", headers: json, body: JSON.stringify({ bucketId: bucket, sourceKey: `${from}/${id}`, destinationKey: `${to}/${id}` }) }, headers).catch(() => {});
  },
  async remove(folder, id) {
    const { api, bucket, headers } = settings();
    await call(`${api}/${bucket}`, { method: "DELETE", headers: json, body: JSON.stringify({ prefixes: [`${folder}/${id}`] }) }, headers);
  },
};
