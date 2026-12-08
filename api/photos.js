import { blobStore } from "../lib/blob-store.js";
import { handle } from "../lib/gallery.js";

const run = (request) => handle(request, blobStore);
export { run as GET, run as POST, run as PATCH };
