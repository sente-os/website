import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { apps } from "@content/apps";
import { documents } from "@content/knowledge";
import { issues, openbeos, volumes } from "@content/newsletters";
import { releases } from "@lib/releases";

export const GET: APIRoute = async ({ site }) => {
  const at = (path: string, date?: string) =>
    `<url><loc>${new URL(path, site)}</loc>${date ? `<lastmod>${date}</lastmod>` : ""}</url>`;
  const newest = Object.values(releases)
    .map((release) => release.date)
    .sort()
    .at(-1);
  const chapters = await getCollection("knowledge");
  const urls = [at("/", newest), ...apps.map(({ id }) => at(`/apps/${id}/`, releases[id]?.date)), at("/support/"), at("/knowledge/"), ...documents.map(({ id }) => at(`/knowledge/${id}/`)), ...chapters.map(({ id }) => at(`/knowledge/${id}/`)), at("/knowledge/newsletters/"), ...volumes.map(({ id }) => at(`/knowledge/newsletters/volume-${id}/`)), ...issues.map(({ id }) => at(`/knowledge/newsletters/${id}/`)), at("/knowledge/openbeos/"), at("/knowledge/resources/"), ...openbeos.issues.map(({ id }) => at(`/knowledge/openbeos/${id}/`))];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
