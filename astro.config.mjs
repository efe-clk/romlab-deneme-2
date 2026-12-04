// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://romlab.dev",
  trailingSlash: "always",
  // Sayfalar statik üretilir; tarayıcı bağlantıları görünür olunca önceden yükler.
  prefetch: { prefetchAll: true, defaultStrategy: "viewport" },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "tr", locales: { tr: "tr-TR", en: "en-US" } },
      filter: (page) => !page.endsWith("/404/"),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
