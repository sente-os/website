# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro and Tailwind, built to static files. It is published at getsente.io, by GitHub Pages, on each push to `main`.

## Users

People who already use or love Haiku, air/OS or BeOS and want it as their everyday computer. They are customers, not developers: they want a modern, coherent, useful and convenient desktop, and care how it looks, feels and holds together, not how it is made.

## Product Purpose

Sente makes the apps Haiku is missing, each made as if it had been born in Haiku: BeOS's legacy in mind, its interface guidelines followed. Together they make the Haiku-based system someone has, Haiku or air/OS, a daily driver that just works. It succeeds when someone can live in it every day.

## Positioning

Sente is a modern, coherent set of apps for Haiku, built on what BeOS and Haiku got right. They are developed as parts of a larger whole, not as products apart, and look and work as if they had always been part of Haiku, as elementary OS's do of theirs.

Haiku is like no other, and its own way of doing things is Sente's foundation: every part works with every other, and nothing is there without a reason. The goal is Haiku as a solid daily driver, with what people love most about it kept. It is not solid yet, and nothing says that it is.

How the parts stand to each other: Sente is the ecosystem, the apps are its products, guitype is the technology that makes them native and alike, and Haiku is the system they are for.

## Wording

Sente's own words, the same wherever it is presented:

| Text | Is |
|---|---|
| Its line | Modern. Coherent. Haiku. |
| Its description | Native apps for real needs, designed to belong together. |

An app has two texts, each written once and copied to the rest word for word:

| Text | Says | Written in | Copied to |
|---|---|---|---|
| Line | what it is: "A music player for Haiku." | `what` in `src/content/apps.ts` | its README's first line; its `dune-project`'s synopsis and GitHub's description, with no full stop; `SUMMARY` in its `package/build.sh`, as "A music player" |
| Paragraph | what one gets from it, in two or three sentences | `lede` in `src/content/apps.ts` | its README, under the line; `DESCRIPTION` in its `package/build.sh`, with no links, which the store shows, Bento and HaikuDepot among it, from its next release |

- An app with no page here, as Solitaire and Lovat, has its paragraph written in its README, and its `DESCRIPTION` copied from there. Resonant Grand, another's, has a description of its own.
- **Say what someone gets, never how it works inside.** The copy is for a person at their desktop, as Apple's is: what they can do, and what it spares them. No filesystem, attributes, folders' paths, packages' insides, protocols or services; that an event is a file in `~/calendar` is for the README. A format is named only where someone has to know whether their file will open. Terminal is offered, never the first way.
- A button and the part it leads to have one name, as *Get Sente*. Beside each system it says the oldest version the apps are for, before the processor.
- **Say what Sente stands for, never defend it.** No answer to an objection nobody made, no comparison with other desktops or with Haiku's forks, and no start from what Haiku lacks.
- *Principles* says how Sente decides: its opening is about Sente, and each principle is a plain statement about any app that stands on its own, from one app to all of them together. It names no app and no feature, and claims nothing the apps do not do. The four are of one length, so that they stand level. BeOS is not named on the site, as not everyone knows it, but in *Knowledge*.
- **Explain the app, never sell it.** The paragraph says what the app is and what one does with it, in two or three sentences of everyday English, as to someone who asked. No praise, no promises, no instructions, no list of buttons and keys, and nothing the picture beside it already shows; Spotty's Alt+Space is the exception, as it is what Spotty is.
- **No ready-made sentence shapes.** Never "You add a game, and it sets it up", an action and its reward; never "not this, but that"; no "but" that makes an excuse; no run of orders, as "Find…, browse…, install…". Each is what a model writes by default, and readers hear it.
- **Where there is nothing to tell, nothing is told.** A picture that speaks for itself has no heading and no line: it goes in the carousel under the paragraph.
- **Nothing trivial.** What anyone expects of any app of its kind, as results that appear while one types, is not a feature and is not mentioned. Nor is a count that the next release changes, as how many models Boffin offers.
- Sente is presented to people who know Haiku; what Haiku is needs no explaining in its line or description. What is promoted is that the apps are modern in what they do, coherent with each other and the system, and built on Haiku's classic base; never how they are made, with no word of toolkits or guitype.
- Sente's line stands alone, with no slogan under it: its description follows where there is room, and always where Sente is new to the reader. The line is three words, by the owner's decision; nothing else is written in clipped fragments.
- "Modern" in the line is what the apps do, never their look, which is Haiku's own. Not used of Sente in its line or description: a desktop, as Haiku's is not rewritten; "a Haiku project".
- An app's line is a plain noun phrase, never a verb, a mood or a comparison: "A video player for Haiku.", not "Plays films" or "in the spirit of Winamp 2". What sets the app apart is in the paragraph, unless it is what the app is, as Cally's Deskbar is.
- "for Haiku" stands for every system based on Haiku, air/OS among them, and is all a line, a label, a badge or a GitHub description says: never "for Haiku and air/OS". air/OS is named only where the reader has to choose or the fact is air/OS's alone: which package to download, how to install, the system updates Bento gives it. Where the reader is on one already, as in the store and in Spotty, the line ends before "for Haiku".
- The paragraph follows the line and does not repeat it: it opens with the app's name and a verb, "Ditty plays…".
- Flit's GitHub description alone adds to its line, "A web browser for Haiku, based on Ladybird", as that is the first reason to choose it; its row on the organisation's page follows.
- What is not proven yet is not named, though it is in the app: Kino's AirPlay is one.
- A text says only what the app's latest release does. It gives its limits: "where they are known", "for MP3 and FLAC files".
- One word for one thing: app, not application or program, but where a program is what is meant, as in Boffin's messages; gamepad; mini-player; visualisations; software centre. British spelling: equaliser, licence.
- Not used: "native" of a single app, as all are; "modern", "powerful", "seamless", "simple" of an app. Kino, "simple and lightweight", and Markdown, "small and simple", are the exceptions, by the owner's decision.

## Knowledge and the blog

Knowledge is what is true of BeOS, Haiku and Sente OS, kept right as it changes; a post is what we did or think on its day, dated, and left as it was. Both are on this site, at `/knowledge/` and `/blog/`, and not on subdomains of their own: one design, one finder, one deployment. The blog is not begun; it is linked to once it has a post.

*Knowledge* holds documents that stay true and are kept up to date, by subject: BeOS and Haiku, and a system of Sente's own only once that is announced. It is for whoever makes apps for Haiku or wants to know why it is as it is, so it may be technical and may name BeOS, which the rest of the site does not.

- Another's document keeps its wording, but for typing errors and long titles. What is out of date or contradicts itself has a note beside it, marked as Sente's.
- It names its authors, links to its original and carries its licence. One whose licence does not allow it is linked to, never copied.
- A picture shows real controls of Haiku's. An example of what not to do is a window of our own made for it, never someone's app.

## Operating Context

Sente's apps run on air/OS and on Haiku, and are installed by Bento. There are two ways to get Sente: download Bento's package for one's system and open it, and Bento has every app; or add the repository in Terminal. It is added once, and every app is then in Bento, HaikuDepot and pkgman, updated with the system. Any one app can also be downloaded from its page and opened, and has updates once the repository is added. Each app has a page of its own: its windows, what it does, how to install it, and its changes.

## Capabilities and Constraints

- The site shows eleven apps, all released: Bento, Boffin, Cally, Ditty, Flit, Games, Kino, Maps, Markdown, Spotty and Telly. None is shown as coming later. Solitaire is one of Games' games: it has no page, icon or card here.
- Every app uses the system's native controls. No Qt, no GTK.

## Brand Commitments

- Sente is an independent maker of apps for Haiku, working in Haiku's language and never mistaken for the Haiku project: Haiku's leaf, logo and name are never Sente's marks, and Haiku is named only as the system the apps are for: never "a Haiku project" or "a Haiku desktop project", which read as the Haiku project's own.
- Every place Sente shows itself, the site, GitHub, pkg.getsente.io and a blog to come, is a Haiku desktop at work, signed by the gold pebble where Haiku's leaf would be.
- The site says nothing of a system of Sente's own.
- The name is Sente, at getsente.io and github.com/sente-os. Nothing a visitor sees names a company behind it.
- The site is fashioned after Haiku and air/OS in its interface and palette; airos.works is liked for its overall look and feel.
- The voice and feel: minimal, zen, Japanese, as a haiku; light, fast, wise, caring for people.
- The home page's hero is Sente's line. An app's page's has a haiku about the app, a moment and not a list of features. All other prose comes after the hero, plain and exact: it says what a thing is and does.
- The site does not tell how Sente is developed.
- The logo is a pebble, a river stone in gold lit from the top left, beside "sente" in lower case. The pebble alone is the mark. `src/assets/brand/sente-board.png` shows it all.

## Evidence on Hand

- Screenshots of the apps, in `src/assets/shots/`; the store's, in `registry/` in `sente-os/packages`.
- The logo, in `src/assets/brand/`.
- Absent, and not to be invented: testimonials, user numbers, reviews.

## Product Principles

These guide the work. The first four are *Principles* on the home page and on `/support/`, written once: `principles` in `src/content/site.ts`.

1. Native: an app is designed the way the system itself is designed, and follows the same guidelines.
2. Focused: an app does one thing, and does it well. What is another job is another app's.
3. Coherent: apps share their conventions and a common look, so whoever knows one knows their way round the next.
4. Connected: apps are made to be used together. They extend each other and the system, and do not reinvent what it has.
5. Everyday use decides what is made next.
