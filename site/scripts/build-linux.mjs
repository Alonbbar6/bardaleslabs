// Packs the /free/ offer page for a classic Linux host (Apache + PHP, e.g. cPanel shared hosting).
// Run after `vite build`. Output: dist-linux/, ready to upload into the site's web folder.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const out = "dist-linux";
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
cpSync("dist/assets", `${out}/assets`, { recursive: true });
cpSync("linux", out, { recursive: true });

// The offer page becomes the home page. /t.js is the Cloudflare analytics beacon, which this host does not have.
const html = readFileSync("dist/free/index.html", "utf8").replace(/\s*<script[^>]*src="\/t\.js"[^>]*><\/script>/, "");
writeFileSync(`${out}/index.html`, html);
console.log(`✓ ${out}/ ready: upload its contents to the server's web folder`);
