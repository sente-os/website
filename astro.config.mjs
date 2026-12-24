import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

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
  integrations: [cards],
  vite: { plugins: [tailwindcss()] },
});
