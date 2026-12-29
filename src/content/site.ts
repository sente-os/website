export const github = "https://github.com/sente-os";
export const x = "https://x.com/getsenteio";
export const mastodon = "https://mastodon.social/@getsenteio";
/** Where else Sente is. Reddit stands in for an account we do not have yet: it leads to the site's own front page. */
export const elsewhere = [
  { id: "github", name: "GitHub", href: github },
  { id: "x", name: "X", href: x },
  { id: "mastodon", name: "Mastodon", href: mastodon },
  { id: "reddit", name: "Reddit", href: "https://www.reddit.com" },
] as const;
export const discussions = "https://github.com/orgs/sente-os/discussions";
export const kofi = "https://ko-fi.com/M2C42CU8AK";

export const support = {
  title: "Support Sente",
  line: "Help us take Haiku further.",
  reason: "Sente is an independent project, and all our apps are free and open source. Your support helps us look after them and build new ones.",
};

export const principles = {
  title: "Principles",
  lead: "Haiku has its own way of doing things, and we love it. Every decision we make starts there.",
  list: [
    {
      name: "Native",
      says: "An app is designed the way the system itself is designed. It follows the same guidelines as Haiku’s own apps.",
    },
    {
      name: "Focused",
      says: "An app does one thing, and does it well. Its purpose is clear, and nothing is there without a reason.",
    },
    {
      name: "Coherent",
      says: "Apps share their conventions and a common look. Whoever learns one of them knows their way round the next.",
    },
    {
      name: "Connected",
      says: "Apps are made to be used together. They extend each other and add to what the system can do on its own.",
    },
  ],
};
