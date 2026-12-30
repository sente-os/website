---
name: Sente
description: getsente.io, a Haiku desktop at work, in the board's ink, gold and one face, on the board's paper.
colors:
  ink: "#161412"
  body: "#423c37"
  mute: "#615a53"
  ground: "#f7f2e8"
  gold: "#c38f22"
  key: "#2a5db0"
  blue: "#336698"
  deep: "#0d4580"
  yellow: "#ffcb00"
  panel: "#d8d8d8"
  control: "#8a8a8a"
  menu: "#e8e8e8"
  arrow: "#505050"
  spotty: "#777777"
  field: "#cccccc"
typography:
  hero:
    fontFamily: "Noto Sans Display Variable, sans-serif"
    fontSize: "9.3cqi, of the page's width"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  page-title:
    fontFamily: "Noto Sans Display Variable, sans-serif"
    fontSize: "3rem, and 2.25rem under 40rem"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Noto Sans Display Variable, sans-serif"
    fontSize: "2.25rem, and 1.875rem under 40rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  verse:
    fontFamily: "Noto Sans Display Variable, sans-serif"
    fontSize: "min(2vw - 2px, 1.875rem), and clamp(18px, 5.6vw, 1.875rem) under 64rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.025em"
  heading:
    fontFamily: "Noto Sans Display Variable, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Noto Sans Display Variable, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.4
  copy:
    fontFamily: "Noto Sans Display Variable, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Noto Sans Display Variable, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  fine:
    fontFamily: "Noto Sans Display Variable, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
  code:
    fontFamily: "ui-monospace, Noto Sans Mono, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  control: "3px"
spacing:
  "2": "8px"
  "4": "16px"
  "6": "24px"
  "8": "32px"
  gutter: "32px"
  part: "clamp(48px, 5vw, 76px)"
  apart: "one and a half of part"
  edge: "clamp(20px, 5vw, 88px)"
components:
  button:
    backgroundColor: "linear-gradient(#f7f7f7, #e2e2e2 55%, #d6d6d6)"
    textColor: "#000000"
    typography: "{typography.small}"
    rounded: "{rounded.control}"
    padding: "7px 20px"
  button-default:
    backgroundColor: "linear-gradient(#f7f7f7, #e2e2e2 55%, #d6d6d6)"
    textColor: "#000000"
    rounded: "{rounded.control}"
    padding: "7px 20px"
  window-tab-active:
    backgroundColor: "linear-gradient(#fff1bc, #ffcb00)"
    textColor: "#000000"
    height: "35 of its picture's pixels"
    padding: "7 and 8 of its picture's pixels"
  window-frame:
    backgroundColor: "{colors.panel}"
    padding: "five lines"
---

# Design System: Sente

The tokens above are `src/styles/site.css`'s, and that file is where any of them changes. Sente's brand board, `src/assets/brand/sente-board.png`, rules them: the site follows the board, and never the board the site. Who the site is for, and what it says, is `PRODUCT.md`'s.

## Overview

**Creative North Star: "A Haiku desktop at work"**

The site is a Haiku desktop with Sente's apps open on it, and nothing a desktop would not have. Its pictures are real windows doing their jobs, drawn the size they are on the screen, each with Haiku's yellow tab; its controls are Haiku's buttons; its ground is the board's paper. Everything round them is quiet: one face, one ink, and few sizes.

The board gives the brand: the gold pebble, its ink and its face. Haiku gives the furniture: its tab yellow, its blue, its panel grey, its control shapes. The site adds nothing of its own: no picture behind the words, no fade.

Rejected: cards, boards or panels round a window, which shrink it; a decorative Deskbar; a picture behind words, which fights them; a second face; a light weight.

**Key Characteristics:**
- One face, Noto Sans Display, in three weights.
- Real windows at their own size, standing straight on the paper.
- A twelve-column grid split in two ways and no others: four and eight, or halves.
- Four spaces inside a part, and two between parts.

## Colors

The board's warm ink and gold on its paper, with Haiku's own colours for Haiku's own things.

### Primary
- **Ink** (#161412): every heading and all text that is read; the board's ink.
- **Gold** (#c38f22): the board's gold deep; a rule over a principle or a goal, the pebble's lower light.

### Secondary
- **Haiku Yellow** (#ffcb00): the active window's tab, and text selection. Haiku's, and nothing else is yellow.
- **Haiku Blue** (#336698), **Deep** (#0d4580), **Key** (#2a5db0): Haiku Blue is every hero and the rule over a way to install; Deep, the apps' band; Key, a list's tick and the caret.

### Neutral
- **Ground** (#f7f2e8): the page; the board's paper.
- **Body** (#423c37), **Mute** (#615a53): greys of the ink, for prose and for what is said aside.
- **Panel** (#d8d8d8): a window's frame and Haiku's panels.
- **Control** (#8a8a8a), **Menu** (#e8e8e8), **Arrow** (#505050), **Spotty** (#777), **Field** (#ccc): Haiku's greys, for its things alone: a control's edge, a menu and the arrow that opens it, and the edges of Spotty's panel and field.

### Named Rules
**The Board Rules.** Ink, gold and face come from the board, and a grey is a tint of its ink, never a cool grey.

**The Desktop Rule.** Every hero stands on Haiku Blue, the desktop its windows open on, and so does *Support Sente* on the home page; everything else, the apps' band apart, is on paper. All that is read on the blue is in Ground, which `.desk` sees to.

## Typography

**Face:** Noto Sans Display (variable), for everything but code and a window's title; ui-monospace for code, and Noto Sans, Haiku's own, for the title. The board's face, under the SIL Open Font Licence.

### Hierarchy
Five heading steps and four text sizes, all of them Tailwind's own but the hero; none is added or set by hand. They are given here in pixels at a browser's usual size, and set in rem, so that they grow with the size a visitor has chosen; the hero, and a haiku, follow the screen's width too, as their lines never break. What Haiku draws stays in pixels, and a window's tab in its picture's.
- **Hero** (400, 26–134px, 1.02, -0.03em): the home page's line, "Modern. Coherent. Haiku.", on one line as wide as the page; the site's one peak.
- **Page title** (400, 48px, and 36px on a phone, 1.1, -0.02em; `t-page`): the title in a page's hero, and nothing else.
- **Title** (400, 36px, and 30px on a phone, 1.2; `t-title`): whatever else names a thing: an app, a part of a page.
- **Verse** (400, 18–30px, 1.3): a haiku; three lines, never broken, sized for the longest to fit four columns, or a phone.
- **Heading** (500, 20px, 1.25; `t-heading`): a thing inside a part: a principle, a way to install, a release. It is Lead's size, set apart by its weight.
- **Lead** (20px, `text-xl`): the one paragraph that opens a part; never two parts' worth of prose. **Copy** (16px): all else that is read, a name's line under it among it. **Small** (14px, `text-sm`): what is said aside. **Fine** (12px, `text-xs`): the fine print. **Code** is Small. All are 400, at the line heights Tailwind gives them, but for Small and Fine in a way to install, at 1.5.

### Named Rules
**The Large Text Rule.** At twice a browser's usual text size, on a screen 320px wide, nothing is cut and no page scrolls sideways: a row of links wraps, a word longer than its line breaks, and no space set in rem reaches past the page's edge.

**The Three Weights Rule.** Regular (400) for all that is read; Medium (500) for what a weight sets apart, and the logo; Bold (700) for Haiku's own labels: a default button, a window's title, a panel's names. No light, no semibold.

**The Measure Rule.** Nothing that is read is wider than one measure, 65ch (`max-w-prose`). A document in Knowledge is read for longer: its text is 18px (`text-lg`) at 1.6, code in it 16px, and its measure is 768px (`max-w-3xl`), which its programs and tables keep to as well.

## Layout

One grid, all the way down: twelve columns, a 32px gutter, a page of at most 1440px within an edge of 20–88px. Text starts on a column's left edge; none is centred. The grid is split in one of two ways. Why no third: each row had been fitted to what stood in it, until second columns began at seven places down the site.

- **Split** (`split`), four columns and eight: words beside a window, or a title beside what is read under it. With `flip` it is eight and four. It is every row of an app on the home page, an app's page from its head to its foot, *Support* and the page that is not there. *Credits* is one list from column one.
- **Halves** (`halves`), six and six: two of a kind. On the home page it is the apps' band, the two ways to install and *Support Sente*.

What stands inside a column divides it evenly: four principles are the halves halved, and two windows in the eight have four each. So a left edge is at column one, five, seven or nine, and a name beside its icon is 72px in from it.

**The Neighbours Rule.** Two parts one over the other on the same page, of the same kind, take the same split. A new part takes that of the part over it unless it is a different kind of thing.

**The Whole Column Rule.** A window or a fan fills its columns. One whose picture is too small to is at its own size, from their left edge, never in their middle and never enlarged.

**The home page:** the hero, the principles, the apps' band, the apps, the ways to install, *Support Sente*. An app's words and window change sides from row to row, in chess order, the words at the middle of the window's height. Spotty is last, with two panels beside its words. No heading has a screen to itself.

**An app's page:** the hero has its icon, name and line, a rule, and its haiku, together at the middle of its windows' height, and nothing else. Under it, the four columns have its facts and how to get it, and stay in sight; the eight have what it is, what it does, what is new and whose work its pictures show. In one column, how to get it follows what it is.

Spaces are Tailwind's. Inside a part there are four: **8** between a title and the line under it, or two lines of a list; **16** between paragraphs, and beside an icon; **24** between words and the window, the button or the list they go with; **32** between columns, and over a row of them. Between parts there are two: **part** (48–76px) over and under what stands on a ground, and **apart**, one and a half of it, between one app or part and the next on the same ground.

The page gives way twice: at 40rem, to a phone, and at 64rem, where one column becomes two, everywhere at once.

An icon is 56px beside a Title and in the apps' band, 40px beside a Heading, 24px in a tab, 28px in the bar, and 28px before a section’s Heading in *Resources*, on the title’s own line.

## Elevation & Depth

Flat paper, with windows lifted off it as on a desktop.

**Shadow Vocabulary:**
- **Lift** (`0 16px 36px -16px #0b1c2c5c`): a window or a bare shot on the page, and a fan's front one.
- **Fan lift** (`0 16px 36px -16px #0b1c2c2e`): a window behind in a fan, fainter, as all the fan's shadows add up under the front one.
- **Desk lift** (`0 20px 40px -16px #0b1c2c99`): a window on the blue, a fan's front one too.

A fan stands its windows in perspective: one in front, the rest turned 16° and 150px back each step. Nothing else has depth, and nothing moves by itself.

## Shapes

Haiku's shapes, square almost everywhere: a control's corner is 3px. A window is square, with its tab on its top edge. Rules are full-width lines: 2px gold over a principle or a goal, 2px blue over a way to install, 1px tint of ink between rows.

## Components

Haiku's controls and windows keep Haiku's own measures, which stand outside the ladders.

- **Bar:** the head of every page, on Ground with no line under it: the logo at the left, 128px wide and 96px on a phone, leading home; at the right Spotty's icon, 28px, which opens the finder, then *Get Sente*, a default button. Where they do not fit on one line they wrap, under the logo. It scrolls away with the page.
- **Finder:** Spotty's own panel, over a dimmed page: its icon in a grey frame, a field in Lead, and what is found on white, the chosen one bold in a 2px Key line. It opens from Spotty's icon in the bar, and with Alt+Space, as Spotty does, and finds the apps, *Get Sente*, *Knowledge* and *Support Sente*. In Knowledge it searches the documents instead: a row is an article's or a section's title, then in Small the document it is in and the words around what was found, those bold; more come as the list is scrolled. Without JavaScript the icon leads to the apps.
- **Button:** Haiku's, a grey gradient in a 1px #8a8a8a border with a 3px corner, Small text, 7px by 20px. A default button is bold, in a #555 border and a 3px #c9c9c9 ring, which turns the focus colour under the keyboard, and on the blue stands 2px off too.
- **Short link:** underlined Small text on a line of its own, as *See Bento*, or a package's name that opens; a finger may land 8px above or below it.
- **List of pages:** in Knowledge, what leads to a document, a chapter, an article or a volume: its name an underlined link in Heading, and a line on it below, with no rule over it. The gold rule is for a principle or a goal, which leads nowhere.
- **Tiles:** in Knowledge, icons and cursors: equal white squares of 96, up to five to a row, smaller on a phone so that a row stays whole, each with its picture in the middle, at its size on the screen, and its name centred under it in Small. Windows shown side by side by their looks are three to a row, two on a phone.
- **Window:** as app_server draws it, measured on a real one and in proportion to its picture, never at a size of its own: beside a picture taken at 1.4 pixels a point, the tab is 35 of the picture's pixels high, its title Noto Sans Bold at 18, its close box 24, its zoom's two squares 13 and 18, the small one in front, and the frame five lines: outline, light, face, dark, outline. Every line is one thickness, a whole number of the screen's pixels, but the boxes' outline, about half as thick on a sharp screen. The tab comes down over the frame's outline, which runs into its side. A window that has no zoom button on the desktop has none here. The front one's tab is yellow, and one behind is grey. A skin, Spotty, or what opens from Deskbar is shown bare, with the lift alone.
- **Apps' band:** every app's icon over its name in white, each in a square of 88px, on the home page in one half, beside Sente's description, a Title, in the other, elsewhere in one row across the page, on a gradient from a lighter blue to Deep. The one under the pointer is lightened; the one whose page it is looks pressed in, darker with a shadow inside its edge, as a Haiku button that stays pressed. Its name keeps 4.5:1 in every state.
- **Fan:** two windows of one app, three or five, as cards held in a hand, never a grid of them. The front one is in the middle, or at the left of two. A tab behind never shows past the front one's. Two panels too narrow for a fan, as Spotty's and Cally's, stand side by side.
- **Carousel:** several pictures of one thing on an app's page, under its paragraph or a feature's line, never in the hero: one window at a time, as wide as the eight columns, with two buttons under it at the left. The one with nothing further its way is greyed. It moves only when someone moves it.
- **Hero's desktops:** three whole desktops, fanned from one edge of the screen to the other, and no wider than 1920px. The front one is ten of the page's twelve columns wide, under a line of all twelve. They have no shadow and no border.
- **Footer:** two lines, kept low. The first has the logo, its links beside it, and at the right edge where else Sente is, as 20px marks in Ink: GitHub, X and Mastodon; under 48rem the links go under the logo and the marks. The second is small print. The apps are not listed: there will be dozens. It is the same on every page, and stands at the window's foot where a page is shorter.
- **Way to install:** on the home page, plain columns, each under a blue rule, with a heading, a paragraph and its rows of packages or commands.
- **Tabs:** on an app's page the two ways, Download and Terminal, are Haiku's tabs, one shown at a time and with no paragraph, as the column is narrow and the rows say it themselves. The chosen tab is light, 4px taller, and opens into the page; the other is grey. They start at the column's left edge. Without JavaScript both ways are shown, each under its heading.
- **What's new:** the latest release in full, its version in Heading and its day beside it; then a row to each before it, between 1px rules: its version, its line and its day. Nothing opens.
- **An app's column:** its facts, each name in Mute, then its two ways to install, in tabs; at the left of its page, in sight as the rest scrolls.
- **Share card:** 1280 by 640, drawn at twice that, on Haiku Blue: an app's icon, name and line beside its windows, each whole, with the logo at the foot; Sente's is its banner's picture. Its words are larger than the ladder's, as it is seen a few hundred points wide.
- **Page's hero:** on Haiku Blue, one component at the head of *Support*, *Credits*, *Knowledge*, a document and each of its chapters: a Page title, one sentence in Lead, and under them the one thing to do, a default button, or a chapter's way back to its document, a short link. All of it starts at the page's left edge, with no icon, and from 64rem up it is as high on every page.
- **Document:** in Knowledge, a page to a chapter, under a page's hero. The four columns have the document's chapters, Small, the open one bold with its sections under it, and stay in sight; on a phone they are Haiku's menu field, a button as wide as the text with the open chapter's name, whose menu opens over the text, the open chapter bold and ticked with its sections under it. The eight have the text, each section under a Heading that links to itself, set apart by space and no rule, and what is under that in Copy at 500, so that no part is as large as the page's title, and the chapters before and after at the foot. A program is light on Ink, as in a terminal, in Copy, coloured by `src/styles/code-theme.json`; what a command prints is on Ink too, and not coloured. An issue of the Be Newsletters is the same, with its articles in the four; on a phone they stand above the text. Each article begins with a Heading, 48 under the last, and its author under that in Small, Mute.
- **Diagram:** an SVG drawn by hand, set in the page itself so that it has its face: words at 14, boxes with a 3px corner on a tint of the ink, blue and gold tints for what belongs together, Ink for the end of the line, and 1.5px lines. It shrinks with the page until its words would be too small, then scrolls by itself. It has a title and a description.
- **List of issues:** a newsletter's, between 1px rules: *Issue* and its number, a link, over its date in Small, Mute; beside them its articles, each a link with its author after it.
- **Do and don't:** two windows side by side, the good one's tab yellow and the other's grey, each over its list, ticked in Key blue or crossed in Mute.
- **Sente's note:** Small, beside a 2px gold line, for what we add to another's document.
- **Ticked list:** what else an app does that its paragraph does not say, under it, each line ticked in Key blue.

## Do's and Don'ts

### Do:
- **Do** take every colour, size, weight and space from `src/styles/site.css`'s tokens.
- **Do** show real windows of the latest release, at their own size, with Haiku's tab.
- **Do** lay a part out with `split` or `halves`, a titled one with `Part.astro`, and look at the part over it first.
- **Do** keep space inside a part to 8, 16, 24 or 32px.

### Don't:
- **Don't** set a font size, weight or space by hand, or add a step to a ladder without a need the ladder cannot meet.
- **Don't** use a second face, a light weight or semibold.
- **Don't** centre a section's words, or make another kind of row.
- **Don't** draw a card, board or panel round a window.
- **Don't** change the board to fit the site.
