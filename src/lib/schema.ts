import type { App } from "@content/apps";
import { github, kofi, mastodon, x } from "@content/site";
import { card } from "@lib/assets";
import { summary } from "@lib/format";
import { releases } from "@lib/releases";

const at = (path: string) => new URL(path, import.meta.env.SITE).href;

const organization = {
  "@type": "Organization",
  "@id": at("/#organization"),
  name: "Sente",
  url: at("/"),
  logo: at("/apple-touch-icon.png"),
  sameAs: [github, x, mastodon, kofi],
};
const publisher = { "@id": organization["@id"] };

const trail = (...steps: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: steps.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: at(path) })),
});

export const siteSchema = (description: string) => ({
  "@graph": [
    { "@type": "WebSite", "@id": at("/#website"), name: "Sente", description, url: at("/"), inLanguage: "en-GB", publisher },
    organization,
  ],
});

export function appSchema(app: App) {
  const url = at(`/apps/${app.id}/`);
  const release = releases[app.id];
  return {
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: app.name,
        description: summary(app.lede),
        url,
        image: at(card(app.id)),
        applicationCategory: app.category,
        operatingSystem: "Haiku, air/OS",
        isAccessibleForFree: true,
        publisher,
        ...(release && {
          softwareVersion: release.version,
          dateModified: release.date,
          downloadUrl: release.packages.map((p) => p.url),
          offers: { "@type": "Offer", price: 0, priceCurrency: "GBP" },
        }),
      },
      organization,
      trail(["Sente", "/"], [app.name, `/apps/${app.id}/`]),
    ],
  };
}
