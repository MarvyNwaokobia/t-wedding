import { supabaseStore } from "../lib/supabase-store.js";
import { handle } from "../lib/gallery.js";

const run = (request) => handle(request, supabaseStore);
export { run as GET, run as POST, run as PATCH };
