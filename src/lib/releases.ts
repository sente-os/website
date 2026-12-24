import { apps, type AppId } from "@content/apps";
import { changelog, type Entry } from "@lib/changelog";

export interface Package {
  system: string;
  since: string;
  processor: string;
  path: string;
  url: string;
  file: string;
  sha256: string;
  size: number;
}

export interface Release {
  version: string;
  date: string;
  packages: Package[];
  changes: Entry[];
}

export const repository = (path: string) => `https://pkg.getsente.io/${path}`;

const raw = "https://raw.githubusercontent.com/sente-os";
const packageLine =
  /^(\S+) (https:\/\/github\.com\/sente-os\/\w+\/releases\/download\/([^/]+)\/([\w.-]+\.hpkg)) ([0-9a-f]{64})$/;

/* A build asks GitHub some fifty times: a fault that may pass is asked for
   again, and only a 404 means that there is nothing. */
async function get(url: string, method = "GET", retries = 2): Promise<Response | undefined> {
  const answer = await fetch(url, { method, signal: AbortSignal.timeout(30_000) }).catch((e: Error) => e);
  if (answer instanceof Error || answer.status === 429 || answer.status >= 500) {
    if (!retries) throw new Error(`${url}: ${answer instanceof Error ? answer.message : answer.status}`);
    await new Promise((done) => setTimeout(done, 2_000));
    return get(url, method, retries - 1);
  }
  if (answer.status === 404) return undefined;
  if (!answer.ok) throw new Error(`${url}: ${answer.status}`);
  return answer;
}

const text = async (url: string) => (await get(url))?.text();

/* The oldest system the packages are for is written where they are built. */
async function since(path: string) {
  const target = `${raw}/packages/main/cross/targets/${path.replace("/", "-")}`;
  const found = /^SINCE="(.+)"$/m.exec((await text(target)) ?? "");
  if (!found) throw new Error(`${target}: it does not say the oldest system it is for`);
  return found[1];
}

export const systems = await Promise.all(
  [
    { system: "Haiku", processor: "64-bit Intel or AMD", path: "haiku/x86_64" },
    { system: "air/OS", processor: "64-bit ARM", path: "airos/arm64" },
  ].map(async (system) => ({ ...system, since: await since(system.path) })),
);

function parseRegistry(app: AppId, registry: string) {
  const lines = registry
    .split("\n")
    .filter((line) => line.trim() && !/^(#|store )/.test(line))
    .map((line) => {
      const found = packageLine.exec(line);
      if (!found) throw new Error(`${app}: the registry has a line it should not: ${line}`);
      const [, path, url, tag, file, sha256] = found;
      return { path, url, tag, file, sha256 };
    });
  const version = lines[0]?.tag;
  if (lines.length !== systems.length || lines.some((line) => line.tag !== version))
    throw new Error(`${app}: the registry should name one release, with a package for each system`);
  return { version, lines };
}

async function measure(url: string) {
  const headers = (await get(url, "HEAD"))?.headers;
  const size = Number(headers?.get("content-length"));
  const made = headers?.get("last-modified");
  if (!size || !made) throw new Error(`${url}: no such package`);
  return { size, made: new Date(made).toISOString().slice(0, 10) };
}

async function latest(app: AppId): Promise<Release | undefined> {
  const registry = await text(`${raw}/packages/main/registry/${app}/release`);
  if (registry === undefined) return undefined;
  const { version, lines } = parseRegistry(app, registry);

  const measured = await Promise.all(
    systems.map(async (system) => {
      const line = lines.find(({ path }) => path === system.path);
      if (!line) throw new Error(`${app}: the registry has no package for ${system.system}`);
      const { url, file, sha256 } = line;
      const { size, made } = await measure(url);
      return { made, package: { ...system, url, file, sha256, size } };
    }),
  );

  /* From `main`, not the release's tag: an entry is reworded with no release. */
  const entries = changelog((await text(`${raw}/${app}/main/CHANGES.md`)) ?? "");
  const at = entries.findIndex((entry) => entry.version === version);
  const changes = at < 0 ? [] : entries.slice(at);
  return {
    version,
    date: changes[0]?.date ?? measured[measured.length - 1].made,
    packages: measured.map((m) => m.package),
    changes,
  };
}

const found = await Promise.all(apps.map(async ({ id }) => [id, await latest(id)] as const));

/** An app that is not here is not released yet. */
export const releases: Partial<Record<AppId, Release>> = Object.fromEntries(found.filter(([, release]) => release));
