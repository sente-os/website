import issues from "./newsletters/issues.json";
import openbeosIssues from "./openbeos/issues.json";

export interface Issue {
  id: string;
  date: string;
  articles: { id: string; title: string; by: string }[];
}
export { issues };

export const newsletters = {
  title: "Be Newsletters",
  says: "All 224 issues of Be’s weekly newsletter, from December 1995 to April 2000.",
  about: "Be wrote to its developers every week: its engineers on how BeOS worked, and its founder, Jean-Louis Gassée, on the company and the industry.",
  source: "https://www.haiku-os.org/legacy-docs/benewsletter/index.html",
  licence: "https://creativecommons.org/licenses/by-nc-nd/3.0/",
};

/** The issue Haiku's archive has another's text in place of, and where ours is from. */
export const lost = {
  id: "1-23",
  source: "https://asleson.org/public/mirrors/www-classic.be.com/aboutbe/benewsletter/Issue23.html",
};

/** Haiku's own, from when it was OpenBeOS. */
export const openbeos = {
  title: "OpenBeOS Newsletters",
  says: "All 53 issues of the newsletter Haiku’s developers wrote from September 2001 to May 2004.",
  about: "Haiku was called OpenBeOS until 2004. Its developers wrote about how they were building it, how to program for BeOS, and where the project was going.",
  source: "https://www.haiku-os.org/legacy-docs/openbeosnewsletter/index.html",
  issues: openbeosIssues as Issue[],
};

/** The volumes, as Be numbered them. */
export const volumes = [
  { id: "1", years: "1995–1996" },
  { id: "2", years: "1997" },
  { id: "3", years: "1998" },
  { id: "4", years: "1999" },
  { id: "5", years: "2000" },
].map((volume) => ({ ...volume, issues: issues.filter(({ id }) => id.startsWith(`${volume.id}-`)) }));

/** Where to begin, by subject. What `today` says of an article is tried on air/OS or read in Haiku's source. */
const guide: { id: string; title: string; says: string; articles: { at: string; title: string; what: string; today: string }[] }[] = [
  {
    id: "files",
    title: "Files, attributes and queries",
    says: "Files carry named values, called attributes, and can be found by them. These articles explain how, in the order to read them.",
    articles: [
      {
        at: "3-2#DevWorkshop3-2",
        title: "Proper Attribution",
        what: "What to keep in attributes and what in the file itself, with mail and People as examples.",
        today: "The cp command now copies attributes too. The tar command still leaves them out.",
      },
      {
        at: "3-17#DevWorkshop3-17",
        title: "addattr, catattr, listattr, rmattr",
        what: "The Terminal commands that write, read, list and remove attributes.",
        today: "Haiku has all of them, and addattr knows more types.",
      },
      {
        at: "3-8#DevWorkshop3-8",
        title: "Of Indexes And entry_refs",
        what: "Why a new index leaves out the files that were there before it, and how a program can add them.",
        today: "Haiku’s reindex command does this without a program.",
      },
      {
        at: "3-28#DevWorkshop3-28",
        title: "Let’s See What We Can Find, Part 1",
        what: "Finding files from a program, with the BQuery class or with C functions.",
        today: "Haiku has the same class and functions. The quotation marks inside the printed C strings need a backslash.",
      },
      {
        at: "3-29#DevWorkshop3-29",
        title: "Let’s See What We Can Find, Part 2",
        what: "Live queries, which report files as they begin or cease to match.",
        today: "An update now also comes when an attribute without an index changes, so the order they are written in no longer matters.",
      },
      {
        at: "3-10#Engineering3-10",
        title: "File Types, the Tracker, and You",
        what: "How a file’s type decides which apps can open it, and which types an app should claim.",
        today: "Holding Control still drops a file on an app that does not claim its type.",
      },
      {
        at: "3-11#DevWorkshop3-11",
        title: "How To Get Tracker to See Your Attributes",
        what: "Showing attributes of your own as columns in Tracker, which can be edited there.",
        today: "Tracker reads the same fields. The FileTypes preferences can also set them, without code.",
      },
      {
        at: "3-19#Engineering3-19",
        title: "The Tracker Is Your Friend",
        what: "Keeping an app’s data as a folder of small files, so that Tracker can edit it.",
        today: "One node monitor can now watch every file in a folder, with B_WATCH_CHILDREN.",
      },
    ],
  },
];

export const subjects = guide.map((subject) => ({
  ...subject,
  articles: subject.articles.map((article) => {
    const [issue, id] = article.at.split("#");
    const found = issues.find((one) => one.id === issue);
    const original = found?.articles.find((one) => one.id === id);
    if (!found || !original) throw new Error(`There is no article ${article.at}`);
    return { ...article, by: original.by, year: found.date.slice(0, 4), href: `/knowledge/newsletters/${article.at.replace("#", "/#")}` };
  }),
}));
