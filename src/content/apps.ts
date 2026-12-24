import type { CreditId } from "./credits";
import type { ShotId } from "./shots";

export type AppId = "bento" | "boffin" | "cally" | "ditty" | "flit" | "games" | "kino" | "maps" | "markdown" | "spotty" | "telly";

/** Three lines, of five, seven and five syllables. */
export type Haiku = [string, string, string];

export interface Feature {
  title: string;
  line: string;
  shots: ShotId[];
  stacked?: true;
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
  note?: string;
  also?: string[];
  hero: ShotId[];
  /** Its windows on the home page, where they are not its hero's. */
  home?: ShotId[];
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
    lede: "Bento is where you find new apps for Haiku and look after the ones you have. Search across all your repositories, or explore by category. Apps install in the background, so you can carry on browsing.",
    hero: ["bento-updates", "bento-all", "bento-install"],
    features: [
      {
        title: "See an app before you install it.",
        line: "Read what it does, look through the screenshots, and decide if it’s for you.",
        shots: ["bento-install"],
      },
      {
        title: "Keep everything up to date.",
        line: "Update everything at once, or only what you choose.",
        shots: ["bento-updates"],
      },
    ],
  },
  {
    id: "games",
    name: "Games",
    what: "A game library and launcher for Haiku.",
    category: "GameApplication",
    haiku: ["One more try, you said.", "The cartridge is warm by now.", "Birds begin outside."],
    lede: "Games is the home for everything you play on Haiku. Install free games, play a growing list of PC classics from your own copies, and keep your console games in the same library.",
    hero: ["games-controls", "games-commandos", "games-all", "games-halflife", "games-sonic"],
    home: ["games-sonic", "games-all", "games-commandos"],
    features: [
      {
        title: "Console games.",
        line: "Install an emulator from the game’s page and play with the keyboard or a gamepad. Games shows you the console’s own pad, so you always know which button is which.",
        shots: ["games-page-sonic", "games-controls"],
        over: true,
      },
      {
        title: "PC classics.",
        line: "Play some of the best-loved shooters, strategy and role-playing games without the hassle. Pick one from the library, add the copy you bought on GOG or elsewhere, and Games sets it up for you.",
        shots: ["games-page-commandos", "games-commandos-desert"],
        stacked: true,
      },
    ],
  },
  {
    id: "flit",
    name: "Flit",
    what: "A web browser for Haiku.",
    category: "BrowserApplication",
    haiku: ["A bird on the sill.", "It has seen the other shore", "and comes back singing."],
    lede: "Flit brings Ladybird, a truly independent web browser, to Haiku as a first-class citizen. It is a native browser, simple to use, beautifully designed and deeply integrated with your desktop.",
    note: "Ladybird is still in alpha, so some websites will not work in Flit yet, and it may crash at times. Printing, private windows and saved passwords are still to come.",
    hero: ["flit-page"],
    home: ["flit-search"],
    features: [
      {
        title: "One box for everything.",
        line: "Search the web, go to an address, or get back to a page you’ve seen before.",
        shots: ["flit-search"],
      },
      {
        title: "Everything you need, no clutter.",
        line: "Flit is minimal but ready for everyday use, with tabs, bookmarks and Firefox extensions.",
        shots: ["flit-settings"],
      },
    ],
    credits: ["pages"],
    builtOn: { name: "Ladybird", href: "https://ladybird.org", note: "’s engine, © the Ladybird contributors, under the BSD 2-Clause licence" },
  },
  {
    id: "ditty",
    name: "Ditty",
    what: "A music player for Haiku.",
    category: "MultimediaApplication",
    haiku: ["An old song comes on.", "The small green numbers count up.", "Rain, and no hurry."],
    lede: "Ditty plays your music and internet radio in the spirit of Winamp 2. Dress it in any skin you like, watch visualisations that move with the music, and keep the mini-player at hand in Deskbar.",
    also: ["Plays MP3, AAC, FLAC, Ogg and WAV files."],
    hero: ["ditty-skin-jeans", "ditty-skin-ascii", "ditty-skin-classic", "ditty-skin-microchip", "ditty-winamp"],
    home: ["ditty-player", "ditty-winamp", "ditty-visual-2"],
    features: [
      {
        title: "Any Winamp 2 skin.",
        line: "Browse thousands of skins from the Winamp Skin Museum without leaving Ditty, and change its look with a click.",
        shots: ["ditty-skins"],
      },
      {
        title: "Internet radio.",
        line: "Listen to thousands of stations, from jazz in Paris to news in Tokyo.",
        shots: ["ditty-radio"],
      },
      {
        title: "1,420 MilkDrop visualisations.",
        line: "Sit back and watch them dance to your music.",
        shots: ["ditty-skin-soundlair", "ditty-skin-purple", "ditty-skin-necromech", "ditty-skin-bento"],
      },
    ],
  },
  {
    id: "kino",
    name: "Kino",
    what: "A video player for Haiku.",
    category: "MultimediaApplication",
    haiku: ["The lamps are put out.", "On the wall, another sea", "begins to come in."],
    lede: "Kino brings the feel of a cinema to your desktop. It is an elegant, uncluttered player for your films and series, made for sitting back and watching.",
    hero: ["kino-classic"],
    home: ["kino-floating"],
    features: [
      {
        title: "Two ways to watch.",
        line: "Choose between a classic and a cinematic look.",
        shots: ["kino-classic", "kino-floating"],
        stacked: true,
      },
    ],
    credits: ["film"],
  },
  {
    id: "telly",
    name: "Telly",
    what: "An IPTV player for Haiku.",
    category: "MultimediaApplication",
    haiku: ["Snow on the rooftops.", "In Lisbon, the evening news.", "Someone laughs in Rome."],
    lede: "Telly has some 2,000 free channels from more than 80 countries. Pick a country and start watching, with nothing to sign up for, or add playlists of your own.",
    note: "Telly ships with an open IPTV playlist. We don’t control the channels in it, so some of them may be unavailable or have no schedule.",
    hero: ["telly-channels"],
    features: [
      {
        title: "What’s on, and when.",
        line: "Open the Guide to see what’s playing now and plan the evenings ahead.",
        shots: ["telly-guide"],
      },
    ],
  },
  {
    id: "maps",
    name: "Maps",
    what: "A map viewer for Haiku.",
    category: "TravelApplication",
    haiku: ["A name, typed slowly.", "The river bends to meet it.", "Your grandmother’s street."],
    lede: "Maps is a map of the whole world, based on OpenStreetMap. Find the street you need, wander through cities you’ve never been to, and save the places you want to visit.",
    hero: ["maps-city"],
    features: [
      {
        title: "Go anywhere.",
        line: "Look up a place and learn more about it before you go.",
        shots: ["maps-search", "maps-place"],
        stacked: true,
      },
    ],
    credits: ["map"],
  },
  {
    id: "cally",
    name: "Cally",
    what: "A Deskbar calendar for Haiku.",
    category: "BusinessApplication",
    haiku: ["The month, folded small,", "waits in the corner for you.", "Friday: cherry trees."],
    lede: "Cally keeps your calendar in Deskbar, always one click away. See the month and what’s coming up, add an event on the spot, and get a reminder in time.",
    hero: ["cally-month", "cally-event"],
  },
  {
    id: "spotty",
    name: "Spotty",
    what: "A desktop search and launcher for Haiku.",
    category: "UtilitiesApplication",
    haiku: ["Where did I put it?", "Two keys, then half of a word.", "There, in the long grass."],
    lede: "Spotty puts everything on your computer one shortcut away. Press Alt+Space to open an app, a document or a game, a favourite place in Maps, or a page from your Flit bookmarks and history. You can even ask Boffin a question and read the answer on the spot.",
    hero: ["spotty-london"],
    home: ["spotty-london", "spotty-game"],
    features: [
      {
        title: "Ready before you type.",
        line: "The apps and documents you opened last are already there.",
        shots: ["spotty-recent", "spotty-game"],
      },
    ],
    credits: ["pages"],
  },
  {
    id: "boffin",
    name: "Boffin",
    what: "A local AI assistant for Haiku.",
    category: "UtilitiesApplication",
    haiku: ["Fog has closed the road.", "Still, the lamp knows a story", "and tells only you."],
    lede: "Boffin lets you chat with Gemma, Llama, Qwen and other AI models on your own computer. Ask a question, translate text or get help with your writing, in private and without a subscription.",
    note: "Small models are often wrong and still need a powerful computer. Always double-check their answers.",
    also: ["Works with Spotty, so you can ask a question from anywhere on your desktop."],
    hero: ["boffin-chat"],
    features: [
      {
        title: "Quick or clever, your choice.",
        line: "Pick a small model for speed, or a bigger one for better answers.",
        shots: ["boffin-models"],
      },
    ],
  },
  {
    id: "markdown",
    name: "Markdown",
    what: "A Markdown reader and editor for Haiku.",
    category: "BusinessApplication",
    haiku: ["One star on each side,", "and the word begins to lean.", "Wind across the page."],
    lede: "Markdown lets you read and edit Markdown documents without any clutter. It is small and simple, yet has everything you need, including export to PDF.",
    hero: ["markdown-read"],
    features: [
      {
        title: "See it as you write.",
        line: "Headings, lists and emphasis take shape while you type.",
        shots: ["markdown-edit"],
      },
    ],
  },
];
