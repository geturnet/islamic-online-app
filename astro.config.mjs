import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://workers.dev",
  base: "/",
  srcDir: "./template/src",
  publicDir: "./public",
  output: "static",
  integrations: [react(), tailwind()],
});
