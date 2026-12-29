import { defineConfig } from "astro/config";
import night from "./src/styles/code-theme.json" with { type: "json" };
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import { search } from "./src/lib/search.ts";

/* The pages scripts/cards.sh shoots are no part of the published site. */
const cards = {
  name: "cards",
  hooks: {
    "astro:config:setup": ({ command, injectRoute }) => {
      if (command === "dev" || process.env.CARDS)
        injectRoute({ pattern: "/cards/[name]", entrypoint: "./src/cards/Page.astro" });
    },
  },
};

export default defineConfig({
  site: "https://getsente.io",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  integrations: [cards, mdx(), search],
  markdown: { shikiConfig: { theme: night } },
  vite: { plugins: [tailwindcss()] },
});
