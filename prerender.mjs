import { build } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
// Generate static HTML so the program and Telegram links work before JS loads.
await build({
  build: {
    ssr: "App.tsx",
    outDir: "../node_modules/.prerender",
    copyPublicDir: false,
  },
});
const { App } = await import("./node_modules/.prerender/App.js");
const file = "dist/index.html";
const html = await readFile(file, "utf8");
const markup = renderToString(createElement(App)).replace(/<link [^>]+>/g, "");
await writeFile(
  file,
  html.replace(
    '<div id="root"></div>',
    () => '<div id="root">' + markup + "</div>",
  ),
);
