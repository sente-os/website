import type { CreditId } from "./credits";
import type { ShotId } from "./shots";

export type AppId = "bento" | "boffin" | "cally" | "ditty" | "flit" | "games" | "kino" | "maps" | "markdown" | "spotty" | "telly";

/** Three lines, of five, seven and five syllables. */
export type Haiku = [string, string, string];

export interface Feature {
  title: string;
  /** As HTML: it may link. */
  line: string;
  shots: ShotId[];
  stacked?: true;
  /** Its windows are shown one at a time. */
  carousel?: true;
  /** The second window lies on the first, over its lower right corner, at the same scale. */
  over?: true;
}

export interface App {
  id: AppId;
  name: string;
  what: string;
  /** One of the kinds search engines know: schema.org's applicationCategory. */
  category: string;
  haiku: Haiku;
  lede: string;
  /** What the lede names and links to. */
  names?: { name: string; href: string }[];
  /** As HTML: it may link. */
  note?: string;
  /** As HTML: each may link. */
  also?: string[];
  hero: ShotId[];
  /** Its windows on the home page, where they are not its hero's. */
  home?: ShotId[];
  /** Pictures that need no words, under the paragraph: windows in a carousel, if several, and panels side by side. */
  pictures?: ShotId[];
  features?: Feature[];
  credits?: CreditId[];
  builtOn?: { name: string; href: string; note: string };
}

/** In the order the site shows them. */
export const apps: App[] = [
  {
    id: "bento",
    name: "Bento",
    what: "A software centre for Haiku.",
    category: "UtilitiesApplication",
    haiku: ["The lid lifts. Plum, rice,", "one green leaf between the two.", "Where will you begin?"],
    lede: "Bento is where you find, install and update apps on Haiku. You can browse by category or search, and look at an app’s details and screenshots before you decide.",
    hero: ["bento-updates", "bento-all", "bento-install"],
    pictures: ["bento-install", "bento-updates"],
  },
  {
    id: "games",
    name: "Games",
    what: "A game library and launcher for Haiku.",
    category: "GameApplication",
    haiku: ["One more try, you said.", "The cartridge is warm by now.", "Birds begin outside."],
    lede: "Games is where you install, organise and play games on Haiku. It runs a growing list of PC classics from your own copies, and keeps your console games on the same shelf.",
    hero: ["games-controls", "games-commandos", "games-all", "games-halflife", "games-sonic"],
    home: ["games-sonic", "games-all", "games-commandos"],
    features: [
      {
        title: "Console games.",
        line: "Play your favourite retro games from the Mega Drive, NES, Nintendo 64 and more. Add the ones you have, and they appear on the shelf with their covers and screenshots.",
        shots: ["games-page-sonic", "games-controls"],
        over: true,
      },
      {
        title: "PC classics.",
        line: "Play some of the best-loved shooters, strategy and role-playing games without the hassle. Pick one from the library, add the copy you bought on GOG or elsewhere, and Games sets it up for you.",
        shots: ["games-page-commandos", "games-commandos-desert", "games-page-halflife", "games-halflife"],
        carousel: true,
      },
    ],
  },
  {
    id: "flit",
    name: "Flit",
    what: "A web browser for Haiku.",
    category: "BrowserApplication",
    haiku: ["A bird on the sill.", "It has seen the other shore", "and comes back singing."],
    lede: "Flit brings Ladybird, a truly independent web browser, to Haiku. It’s made for everyday use, runs Firefox extensions, and lets you find your bookmarks and visited pages from Spotty.",
    names: [
      { name: "Ladybird", href: "https://ladybird.org" },
      { name: "Spotty", href: "/apps/spotty/" },
    ],
    note: "Ladybird is still in alpha, so some websites may not work properly yet.",
    hero: ["flit-page"],
    home: ["flit-search"],
    pictures: ["flit-search", "flit-settings"],
    credits: ["pages"],
    builtOn: { name: "Ladybird", href: "https://ladybird.org", note: "’s engine, © the Ladybird contributors, under the BSD 2-Clause licence" },
  },
  {
    id: "ditty",
    name: "Ditty",
    what: "A music player for Haiku.",
    category: "MultimediaApplication",
    haiku: ["An old song comes on.", "The small green numbers count up.", "Rain, and no hurry."],
    lede: "Ditty plays your music and internet radio in the spirit of Winamp, with classic skins and MilkDrop visualisations. Find the mini-player in Deskbar for quick access.",
    hero: ["ditty-skin-jeans", "ditty-skin-ascii", "ditty-skin-classic", "ditty-skin-microchip", "ditty-winamp"],
    home: ["ditty-player", "ditty-winamp", "ditty-visual-2"],
    features: [
      {
        title: "The Winamp we love.",
        line: "Choose from thousands of skins in the Winamp Skin Museum and 1,420 MilkDrop visualisations, enough for a new one every day for almost four years.",
        shots: ["ditty-skins", "ditty-skin-soundlair", "ditty-skin-purple", "ditty-skin-necromech", "ditty-skin-bento"],
      },
    ],
  },
  {
    id: "kino",
    name: "Kino",
    what: "A video player for Haiku.",
    category: "MultimediaApplication",
    haiku: ["The lamps are put out.", "On the wall, another sea", "begins to come in."],
    lede: "Kino is a simple and lightweight video player, with nothing to distract you from what you’re watching.",
    hero: ["kino-classic"],
    home: ["kino-floating"],
    pictures: ["kino-floating"],
    credits: ["film"],
  },
  {
    id: "telly",
    name: "Telly",
    what: "An IPTV player for Haiku.",
    category: "MultimediaApplication",
    haiku: ["Snow on the rooftops.", "In Lisbon, the evening news.", "Someone laughs in Rome."],
    lede: "Telly plays live television from around the world, with some 2,000 free channels from more than 80 countries. You can see what’s on in the Guide, and add playlists of your own.",
    note: 'Telly ships with an <a href="https://github.com/Free-TV/IPTV" target="_blank">open IPTV playlist</a>. We don’t control the channels in it, so some of them may be unavailable or have no schedule.',
    hero: ["telly-channels"],
    pictures: ["telly-guide"],
  },
  {
    id: "maps",
    name: "Maps",
    what: "A map viewer for Haiku.",
    category: "TravelApplication",
    haiku: ["A name, typed slowly.", "The river bends to meet it.", "Your grandmother’s street."],
    lede: "Maps has one simple task and does it really well: it shows you the whole world on OpenStreetMap. Use it together with Spotty to find your favourite places.",
    names: [
      { name: "OpenStreetMap", href: "https://www.openstreetmap.org" },
      { name: "Spotty", href: "/apps/spotty/" },
    ],
    hero: ["maps-city"],
    pictures: ["maps-search", "maps-place"],
    credits: ["map"],
  },
  {
    id: "cally",
    name: "Cally",
    what: "A Deskbar calendar for Haiku.",
    category: "BusinessApplication",
    haiku: ["The month, folded small,", "waits in the corner for you.", "Friday: cherry trees."],
    lede: "Cally is a calendar that lives in Deskbar. Your events and reminders are one click away, so you always know what’s coming up.",
    hero: ["cally-month", "cally-event"],
  },
  {
    id: "spotty",
    name: "Spotty",
    what: "A desktop search and launcher for Haiku.",
    category: "UtilitiesApplication",
    haiku: ["Where did I put it?", "Two keys, then half of a word.", "There, in the long grass."],
    lede: "Spotty is one search for everything: your apps, games and documents, favourite places in Maps, bookmarks and history in Flit, and even answers from Boffin. Alt+Space brings it up over whatever you’re doing.",
    names: [
      { name: "Maps", href: "/apps/maps/" },
      { name: "Flit", href: "/apps/flit/" },
      { name: "Boffin", href: "/apps/boffin/" },
    ],
    hero: ["spotty-london"],
    home: ["spotty-london", "spotty-game"],
    pictures: ["spotty-recent", "spotty-game"],
    credits: ["pages"],
  },
  {
    id: "boffin",
    name: "Boffin",
    what: "A local AI assistant for Haiku.",
    category: "UtilitiesApplication",
    haiku: ["Fog has closed the road.", "Still, the lamp knows a story", "and tells only you."],
    lede: "Boffin is an AI assistant that runs entirely on your own computer, with open models such as Gemma, Llama and Qwen. You can also ask a quick question from Spotty, and continue in Boffin when you need to.",
    names: [{ name: "Spotty", href: "/apps/spotty/" }],
    note: "Small models are often wrong and still need a powerful computer. Always double-check their answers.",
    hero: ["boffin-chat"],
    pictures: ["boffin-models"],
  },
  {
    id: "markdown",
    name: "Markdown",
    what: "A Markdown reader and editor for Haiku.",
    category: "BusinessApplication",
    haiku: ["One star on each side,", "and the word begins to lean.", "Wind across the page."],
    lede: "Markdown is a small and simple app for reading and editing Markdown documents, with live preview and export to PDF.",
    hero: ["markdown-read"],
    pictures: ["markdown-edit"],
  },
];
