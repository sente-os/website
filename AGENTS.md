# AGENTS.md

This repository is in Astro: Sente's site, getsente.io, built to static files.
Work lands on `main` directly. What Sente is, and how its parts fit, is in the
`AGENTS.md` of the folder this repository is in.

| Before changing | Read |
|---|---|
| what the site says | [PRODUCT.md](PRODUCT.md) |
| how it looks | [DESIGN.md](DESIGN.md) |

## Commands

```sh
make setup    # once
make dev      # the site, on http://localhost:4321
make check    # type-check it
make build    # build it into dist/
```

The scripts are TypeScript, which Node runs as it is, but for `cards.sh`:

| After a change to | Run |
|---|---|
| an app's icon, in its own repository | `node scripts/icons.ts '~/Projects/sente-os/{}'` |
| the pictures of the apps | `node scripts/shots.ts '<folder>'` |
| the logo | `node scripts/logo.ts` |
| the Be Newsletters, from a folder of their pages on haiku-os.org, and `Issue23.html` from the copy of be.com that `lost` names in `newsletters.ts` | `node scripts/knowledge/newsletters.ts <folder>` |
| the OpenBeOS Newsletters, from a folder of their pages on haiku-os.org | `node scripts/knowledge/openbeos.ts <folder>` |
| a diagram of the OpenBeOS Newsletters, `scripts/knowledge/figures/*.svg` | the same `openbeos.ts`, which puts it in its issue |
| the examples in Knowledge, `scripts/knowledge/examples.cpp` | `scripts/knowledge/examples.sh`, with the workbench's guest and the screenshots guest up; those of Haiku's own programs, as Deskbar, Tracker and Terminal, are taken by hand in the screenshots guest, with none of our apps in sight |
| an app's name, line, icon or hero, or the logo | `scripts/cards.sh` |

What they write is never edited by hand.

After a change to the home page's hero, `.github/screenshot.jpg`, the README's
picture of it, is taken again.

## Where things are

| | |
|---|---|
| `src/content/` | all that is written once: `apps.ts`, `shots.ts` (each picture's title and description), `credits.ts`, `site.ts` |
| `src/content/newsletters.ts`, `src/content/newsletters/` | the guide to the Be Newsletters; the issues, made by the script and never edited: their licence allows no change to a word, and no use for money, so nothing on their pages asks for any |
| `src/content/resources.ts` | the links on Knowledge's *Resources*; one that is dead or no longer kept up is taken out, and `checked` is the day all were last opened |
| `src/content/openbeos/` | the OpenBeOS Newsletters, made by their script and never edited; a diagram the original made of table cells or characters is drawn again, in SVG, but a Be Newsletter’s never is, by its licence; Haiku states no licence for them, so each page credits Haiku, Inc. and the authors and links to the original. Haiku last changed them in September 2021 |
| `src/content/knowledge.ts`, `src/content/knowledge/` | Knowledge's documents and the order of their chapters; each chapter's text, in MDX |
| `src/lib/` | `releases.ts` reads each app's release from GitHub, `schema.ts` tells search engines what a page is, `search.ts` writes the index the finder searches in Knowledge, with Pagefind, from the built pages: `make dev` has none, so try it with `make serve`. A page is in it once its text has `data-document` |
| `src/styles/site.css` | the tokens, the type and the two splits; and, drawn whole, what is Haiku's or Sente's own, as a window or a fan |
| `src/cards/` | the share cards' pages, for `cards.sh` alone: they are not published |
| `src/assets/cards/` | the share cards |
| `src/assets/profiles/` | Sente's pictures on GitHub, Ko-fi, X, Mastodon and Reddit, set there by hand; `header.png` is for X and Mastodon |

## Code

- A page's layout is Tailwind's utilities in its markup.
- A file in another folder is imported by its alias, `@components/`,
  `@content/`, `@lib/` and the rest in `tsconfig.json`, never by `../`.
- A comment says only what the code cannot: a decision a later change would
  otherwise undo, in a line or two.
- Markup used twice is a component.
- A link to another site opens in a new tab, `target="_blank"`; one to a page of
  ours or to a package does not.

## Apps

- An app is an entry in `apps.ts`, its icon and its shots. Its page,
  `/apps/<id>/`, and its place among the icons are made of them; its row on the
  home page is named in `index.astro`.
- Maps, Cally, Markdown and Boffin have no row on the home page, and the first
  three are not in its command, by the owner's decision.
- `hero` is what heads its page, and `home` its row where that differs. A
  window is shown whole once on a page: one in front in the hero has no part of
  its own below, and what it shows is a line in `also`.
- `pictures` are those that need no words, under the paragraph, in place of
  features that would only say what they show: several windows are a
  carousel, and `bare` panels, as Spotty's, stand side by side.
- A feature has a title that names it and a line that adds a fact. Neither, nor
  a line in `also`, repeats the paragraph.
- A haiku is five, seven and five syllables. Count them aloud, and leave out
  words people count differently, as "every" and "fire".
- An app not announced yet is not named, in a comment or a commit either.

## Releases

- An app's version, packages and changes are read from GitHub as the site is
  built, and it is built again once the store has a release.
- Its changes are read from its `main`, from the released version on, so an
  entry is reworded there with no release. It says what a person meets, never
  how the package is made.

## Pictures

- A shot is a real window of the app's latest version, doing its job with
  real-looking content, never empty or idle, and nothing imitates one.
- It is taken in a copy of the guest's disk, at 2560x1440 and 200%, with the
  window at least 1680 pixels wide, or it stands small on the page.
- `shots.ts` cuts them from the store's pictures, `registry/<app>/` in
  `sente-os/packages`: take a new picture and run it, and never crop one.
- The hero's three desktops, in `src/assets/grounds/`, are 3840x2160, each with
  the apps doing one kind of thing. `desktop.png` is the banner's.
- Others' work that a picture shows, and that asks to be named, is in
  `credits.ts`, and in `credits` of each app that shows it. Look for it in every
  new picture, a desktop's most of all.

## Search and sharing

- Every page but `/credits/` and the 404 is listed, in `sitemap.xml.ts` too.
- A share card is built under a name that hashes its bytes, so that a site that
  cached the old one fetches the new.
- `schema.ts` says only what the page shows: no rating or review is made up.

## Donations

They are taken on Ko-fi's own page, which *Support Sente* leads to, on the
home page and on `/support/`. Its panel and its floating button are not used:
in a frame its check for robots cannot be shown, and the button is a script of
others' on every page.
