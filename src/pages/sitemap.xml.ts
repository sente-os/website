import type { APIRoute } from "astro";
import { apps } from "@content/apps";
import { documents } from "@content/knowledge";
import { issues, openbeos, volumes } from "@content/newsletters";
import { releases } from "@lib/releases";

export const GET: APIRoute = ({ site }) => {
  const at = (path: string, date?: string) =>
    `<url><loc>${new URL(path, site)}</loc>${date ? `<lastmod>${date}</lastmod>` : ""}</url>`;
  const newest = Object.values(releases)
    .map((release) => release.date)
    .sort()
    .at(-1);
  const urls = [
    at("/", newest),
    ...apps.map(({ id }) => at(`/apps/${id}/`, releases[id]?.date)),
    at("/support/"),
    at("/knowledge/"),
    ...documents.flatMap(({ id, chapters }) => [at(`/knowledge/${id}/`), ...chapters.map((chapter) => at(`/knowledge/${id}/${chapter.id}/`))]),
    at("/knowledge/newsletters/"),
    ...volumes.map(({ id }) => at(`/knowledge/newsletters/volume-${id}/`)),
    ...issues.map(({ id }) => at(`/knowledge/newsletters/${id}/`)),
    at("/knowledge/openbeos/"),
    ...openbeos.issues.map(({ id }) => at(`/knowledge/openbeos/${id}/`)),
    at("/knowledge/resources/"),
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
