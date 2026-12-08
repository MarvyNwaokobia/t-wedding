// Photo storage on Vercel Blob (used only when the site is online)
import { copy, del, list, put } from "@vercel/blob";

const find = async (prefix) => {
  const found = [];
  let cursor;
  do {
    const page = await list({ prefix, cursor });
    found.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return found;
};

const one = async (folder, id) => (await find(`${folder}/${id}`))[0];

export const blobStore = {
  async list(folder) {
    return (await find(`${folder}/`)).map((blob) => ({ id: blob.pathname.slice(folder.length + 1), url: blob.url }));
  },
  async save(folder, id, bytes) {
    await put(`${folder}/${id}`, bytes, { access: "public", contentType: "image/jpeg", addRandomSuffix: false });
  },
  async move(from, to, id) {
    const blob = await one(from, id);
    if (!blob) return;
    await copy(blob.url, `${to}/${id}`, { access: "public", contentType: "image/jpeg", addRandomSuffix: false });
    await del(blob.url);
  },
  async remove(folder, id) {
    const blob = await one(folder, id);
    if (blob) await del(blob.url);
  },
};
