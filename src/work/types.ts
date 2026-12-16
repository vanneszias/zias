import type { ImageMetadata } from "astro";

/**
 * One piece of text in both languages. Plain text, with three inline tags
 * allowed and nothing else: `<a>`, `<em>` and `<code>`.
 */
export interface Text {
  nl: string;
  en: string;
}

/** A capture of the real thing, stored beside the study that shows it. */
export interface Shot {
  /** `import home from "./home.webp"`, from the study's own folder. */
  image: ImageMetadata;
  /** What is in the picture, for someone who can't see it. */
  alt: Text;
  /** One line under the picture: what to look at, or where this lives. */
  caption?: Text;
  /** `wide` is a desktop window, `tall` is a phone screen. */
  shape: "wide" | "tall";
}

export type Block =
  | { kind: "text"; text: Text }
  /** One picture across the column. */
  | { kind: "shot"; shot: Shot }
  /** Two or three pictures side by side, usually phone screens. */
  | { kind: "shots"; shots: Shot[] };

export interface Chapter {
  /** The anchor in the address, the same in both languages: `the-calendar`. */
  id: string;
  title: Text;
  blocks: Block[];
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
  /** Short description for the list on the homepage and for search engines. */
  summary: Text;
  /** The opening paragraph of the page. */
  lead: Text;
  facts: {
    /** Who it was made for. */
    client: Text;
    /** What Zias did on it. */
    role: Text;
    /** Who else worked on it, when it wasn't a solo job. */
    team?: Text;
  };
  cover: Shot;
  chapters: Chapter[];
}
