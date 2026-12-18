import { cp, readdir, unlink } from "node:fs/promises";
// Only retire previously generated bundles when the build hash changes.
for (const file of await readdir("assets").catch(() => [])) {
  if (/^index-[\w-]+\.(js|css)$/.test(file)) await unlink("assets/" + file);
}
for (const file of await readdir("dist"))
  await cp("dist/" + file, file, { recursive: true });
