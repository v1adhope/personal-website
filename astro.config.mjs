// @ts-check
import { defineConfig } from "astro/config";

import cloudflare from "@astrojs/cloudflare";
import { satteri, satteriHeadingIdsPlugin } from "@astrojs/markdown-satteri";
import { satteriAutolinkHeadings } from "satteri-autolink-headings";

// https://astro.build/config
export default defineConfig({
  devToolbar: { enabled: false },
  adapter: cloudflare(),
  session: false,
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      hastPlugins: [
        satteriHeadingIdsPlugin(),
        satteriAutolinkHeadings({
          behavior: "wrap",
          properties: { className: ["heading-link"] },
        }),
      ],
    }),
  },
  site: "https://vladislavgardner.vladislavgardner.workers.dev/",
});
