import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
const site = (
  process.env.SITE_URL || "https://bond-ivan.github.io/peak-man-website/"
).replace(/\/?$/, "/");
export default defineConfig({
  root: "src",
  publicDir: "../public",
  base: "./",
  build: { outDir: "../dist", emptyOutDir: true },
  plugins: [
    react(),
    {
      name: "social-url",
      transformIndexHtml(html) {
        return html.replaceAll("__SITE__", site);
      },
    },
  ],
});
