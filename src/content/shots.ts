export interface ShotText {
  title: string;
  alt: string;
  /** Has no window of its own on the desktop, so none is drawn round it. */
  bare?: true;
  /** Has no zoom button in its tab, as most settings have none. */
  fixed?: true;
}

const describe = <Id extends string>(shots: Record<Id, ShotText>) => shots;

export const shots = describe({
  "bento-all": { title: "Bento", alt: "Apps in Bento as cards, each with its icon and a button to install it, and the categories beside them" },
  "bento-install": { title: "Bento", alt: "Resonant Grand’s page in Bento, with a button that installs it" },
  "bento-updates": { title: "Bento", alt: "Updates waiting in Bento, apps and command-line tools, each with a tick to take it or leave it" },
  "boffin-chat": { title: "Boffin", alt: "A conversation in Boffin: what to see in Greenwich, how to get there, and a question put into French" },
  "boffin-models": { title: "Boffin settings", alt: "The models Boffin offers: one on this computer, the rest to download", fixed: true },
  "cally-event": { title: "Cally", alt: "A new event in Cally, its title, time and alert filled in", bare: true },
  "cally-month": { title: "Cally", alt: "The month in Cally, with what is coming up", bare: true },
  "ditty-player": { title: "Ditty", alt: "Ditty in its own skin: its player, equaliser, playlist and visualisation", bare: true },
  "ditty-radio": { title: "Internet radio", alt: "Radio stations found by “london” in Ditty, one of them playing", fixed: true },
  "ditty-skin-ascii": { title: "Ditty", alt: "Ditty in a skin drawn as a terminal’s text: its player, equaliser, playlist and visualisation", bare: true },
  "ditty-skin-bento": { title: "Ditty", alt: "Ditty in a grey skin, over a visualisation of violet glass", bare: true },
  "ditty-skin-classic": { title: "Ditty", alt: "Ditty in Winamp 2’s classic skin: its player, equaliser, playlist and visualisation", bare: true },
  "ditty-skin-jeans": { title: "Ditty", alt: "Ditty in a skin of denim: its player, equaliser, playlist and visualisation", bare: true },
  "ditty-skin-microchip": { title: "Ditty", alt: "Ditty in a skin like a circuit board: its player, equaliser, playlist and visualisation", bare: true },
  "ditty-skin-necromech": { title: "Ditty", alt: "Ditty in a skin of bones and pipes, over a visualisation of a red room", bare: true },
  "ditty-skin-purple": { title: "Ditty", alt: "Ditty in a purple skin, over a visualisation of a green coil", bare: true },
  "ditty-skin-soundlair": { title: "Ditty", alt: "Ditty in a skin of old copper, over a visualisation of woven ribbons", bare: true },
  "ditty-skins": { title: "Skins and visuals", alt: "Skins from the Winamp Skin Museum in Ditty, to choose from", fixed: true },
  "ditty-visual-2": { title: "Ditty", alt: "Ditty over a visualisation of a glowing rose", bare: true },
  "ditty-winamp": { title: "Ditty", alt: "Ditty in a yellow Winamp skin: its player, equaliser, playlist and visualisation", bare: true },
  "flit-page": { title: "London – Travel guide at Wikivoyage", alt: "Wikivoyage’s page on London in Flit, with three more tabs open" },
  "flit-search": { title: "London – Travel guide at Wikivoyage", alt: "Flit’s search, open over a page, with the tabs, bookmarks and visited pages it found" },
  "flit-settings": { title: "Settings", alt: "Flit’s settings, on one page in a tab: the search engine, downloads, websites and privacy" },
  "games-all": { title: "Games", alt: "Games’ library, its games as boxes on a shelf" },
  "games-commandos": { title: "Commandos: Behind Enemy Lines", alt: "Commandos: Behind Enemy Lines, being played" },
  "games-commandos-desert": { title: "Commandos: Behind Enemy Lines", alt: "A mission in the desert in Commandos: Behind Enemy Lines" },
  "games-controls": { title: "Mega Drive controls", alt: "A Mega Drive pad, and the key for each of its buttons", fixed: true },
  "games-halflife": { title: "Half-Life", alt: "Half-Life, being played" },
  "games-page-commandos": { title: "Games", alt: "Commandos: Behind Enemy Lines’ page in Games, with what it is about and pictures of it" },
  "games-page-halflife": { title: "Games", alt: "Half-Life’s page in Games, with what it is about and pictures of it" },
  "games-page-sonic": { title: "Games", alt: "Sonic the Hedgehog’s page in Games, with its cover, what it is about and pictures of it" },
  "games-sonic": { title: "Sonic the Hedgehog", alt: "Sonic the Hedgehog, being played" },
  "kino-classic": { title: "Big Buck Bunny – Kino", alt: "Kino playing Big Buck Bunny" },
  "kino-floating": { title: "Big Buck Bunny – Kino", alt: "A film in Kino, its controls floating over the picture" },
  "maps-city": { title: "Maps", alt: "London and the Thames in Maps" },
  "maps-place": { title: "Maps", alt: "The Tower of London on the map, with its address" },
  "maps-search": { title: "Maps", alt: "“Tower of London” typed in Maps, and the places found" },
  "markdown-edit": { title: "London weekend.md", alt: "A document in Markdown, being edited" },
  "markdown-read": { title: "London weekend.md", alt: "A document in Markdown, as a page to read" },
  "spotty-game": { title: "Spotty", alt: "Spotty, finding a game and web pages by four letters", bare: true },
  "spotty-london": { title: "Spotty", alt: "Spotty, finding web pages and documents about London", bare: true },
  "spotty-recent": { title: "Spotty", alt: "Spotty before anything is typed, with the apps and documents opened lately", bare: true },
  "telly-channels": { title: "Peer TV South Tyrol – Telly", alt: "Telly playing a channel, beside a list of channels by country" },
  "telly-guide": { title: "Guide – UK", alt: "Telly’s guide: what is on each channel, hour by hour" },
});

export type ShotId = keyof typeof shots;
