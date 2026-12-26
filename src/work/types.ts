/**
 * One piece of text in both languages. Plain text, with three inline tags
 * allowed and nothing else: `<a>`, `<em>` and `<code>`.
 */
export interface Text {
  nl: string;
  en: string;
}

/** A picture stored beside the study that shows it. */
export interface Shot {
  /** The file in the study's own folder, without `.webp`. */
  image: string;
  /** One of several equally wide pictures that lie side by side in the file: `[0, 4]`. */
  part?: [index: number, of: number];
  /** What is in the picture, for someone who can't see it. */
  alt: Text;
  /** One line under the picture: what to look at, or where this lives. */
  caption?: Text;
}

export type Block =
  /** One picture across the page, or right up to the edges of the screen. */
  | { kind: "shot"; shot: Shot; bleed?: boolean }
  /** Pictures side by side, all equally high. */
  | { kind: "row"; shots: Shot[] }
  /** The project's own `Try.astro`, if it has one: a part of it to use here. */
  | { kind: "try" };

export interface Chapter {
  /** The anchor in the address, the same in both languages: `the-calendar`. */
  id: string;
  title: Text;
  /** One or two upright pictures beside the words, or the part to try. */
  beside?: Shot[] | "try";
  /** The paragraphs. Two short ones are usually enough. */
  text: Text[];
  /** What follows them. */
  blocks?: Block[];
}

export interface Study {
  /** The folder name and the last part of the address. */
  slug: string;
  /** The project's name the way the project writes it. */
  name: string;
  /** Where it lives, in full, and the short form to show. */
  url: string;
  address: string;
  /** The year the work first shipped. */
  year: string;
  ongoing?: boolean;
  /** Short label in lowercase. */
  kind: Text;
  /** What it is in a few words, for the sentence on the homepage. */
  made: Text;
  /** Short description for the list on the homepage and for search engines. */
  summary: Text;
  /** The opening of the story. */
  lead: Text;
  facts: {
    /** Who it was made for. */
    client: Text;
    /** What Zias did on it. */
    role: Text;
    /** Who else worked on it, when it wasn't a solo job. */
    team?: Text;
  };
  /** The colour behind the film while it loads, taken from the film. */
  ground: string;
  /** What happens in the film, for someone who can't see it. */
  film: Text;
  chapters: Chapter[];
}
