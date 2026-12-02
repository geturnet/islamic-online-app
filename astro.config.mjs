import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import AdSlot from '@geturnet/islamic-online-app/AdSlot';
import { names99 } from '@geturnet/islamic-online-app/names99';

export default defineConfig({
  site: "https://workers.dev",
  base: "/",
  srcDir: "./template/src",
  publicDir: "./public",
  output: "static",
  integrations: [react(), tailwind()],
});
