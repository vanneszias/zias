/*
 * Every word of the interface, in both languages, so the writing can be read
 * and edited in one place. The essays and the thesis come from the CMS, the
 * case studies from the folders under work/.
 *
 * Voice: brand/copywriting.md.
 */

export const mail = "hello@zias.be";

export const elsewhere = [
  { label: "LinkedIn", href: "https://linkedin.com/in/ziasvannes" },
  { label: "Instagram", href: "https://instagram.com/ziasvannes" },
  { label: "GitHub", href: "https://github.com/vanneszias" },
];

const cloudflare = "https://www.cloudflare.com/privacypolicy/";
const address = `<a href="mailto:${mail}">${mail}</a>`;

const nl = {
  meta: {
    title: "zias · ontwerper en developer in Leuven",
    description:
      "Ik ben Zias. Ik ontwerp en bouw websites en apps in Leuven, en ik schrijf over geloof, technologie en gewone dagen.",
  },
  skip: "Naar de inhoud",
  other: { short: "EN", label: "EN, English" },
  cover: "Ik ontwerp en bouw websites en apps.",
  intro:
    "Ik ben Zias, uit Leuven. Ik wil altijd weten hoe dingen in mekaar zitten, en dan maak ik ze graag zelf.",
  belief: {
    open: "Ik werkte aan",
    close: "Hieronder zie je hoe ze werken en waarom ze zo gemaakt zijn.",
  },
  about: {
    title: "Over mij",
    text: "Als kind haalde ik van alles uit elkaar om te zien hoe het in elkaar zat. Nu maak ik zelf dingen, vooral websites en apps. Meestal doe ik zowel het ontwerp als de code. Alles wat ik teken, moet ik dus ook zelf bouwen.",
  },
  work: {
    title: "Werk",
    when: (year: string, ongoing = false) => (ongoing ? `sinds ${year}` : year),
    next: "Volgend project",
    facts: {
      client: "Voor",
      role: "Mijn rol",
      team: "Samen met",
      where: "Te zien op",
    },
  },
  writing: {
    title: "Teksten",
    intro: "Ik schrijf ook, over geloof, technologie en gewone dagen.",
    all: "Alle teksten",
    description:
      "Alles wat ik schreef over geloof, technologie en gewone dagen.",
    left: ["nog", "min"],
    kinds: { note: "notitie", essay: "essay" } as Record<string, string>,
    // The posts are written in English. A Dutch reader gets a Dutch way in.
    leads: {
      "everything-is-hevel-according-to-qohelet":
        "Ik had eindelijk mijn droomjob en toch voelde het leeg. Wat Prediker daarover te zeggen heeft.",
      "i-am-busy-i-am-sorry":
        "Als iemand me vraagt hoe het gaat, zeg ik vaak al ‘druk’ voor ik er goed en wel over nagedacht heb. Ik oefen op een ander antwoord.",
      "living-in-a-post-ai-society":
        "Vijfhonderd jaar geleden had niemand een fitness nodig. Wat als zelf nadenken over honderd jaar even overbodig lijkt?",
      "ejv-youth-day-2025-my-highlights":
        "Ik mocht spreken over het jaarthema, Vollenbak 100%, en hielp achter de schermen mee opbouwen.",
      "why-i-am-starting-a-blog-in-2026":
        "Ik weet niet hoe dat bij jou zit, maar bij een blog denk ik meteen aan het internet van twintig jaar geleden. En nu begin ik er dus zelf een.",
    } as Record<string, string>,
  },
  archive: {
    title: "Archief",
    intro: "Foto’s en andere dingen die ik gemaakt heb en graag laat zien.",
    back: "Vorige foto",
    next: "Volgende foto",
    close: "Sluiten",
  },
  film: {
    play: "Speel de film af",
    pause: "Zet de film stil",
    home: "vier sites uit mekaar gehaald",
    sites: "De sites in de film",
    alt: "Vier sites draaien rond in het donker: Atelier 4, Ichtus Leuven, de app van SMOG en Stay Close. Bij elke draai komen de titel, de foto en de knoppen los van de pagina, en leggen die van de volgende zich neer.",
  },
  contact: {
    title: "Contact",
    description:
      "Stuur Zias een bericht over een idee, een site of een app, of gewoon om hallo te zeggen.",
    invite: "Een idee, een vraag of gewoon hallo?",
    write: "Schrijf me",
    photo: "Zias, lachend in een wollen trui",
    hello: [
      "Hey, ik ben Zias. Waar denk je aan?",
      "Wat je hier schrijft, komt recht in mijn mailbox.",
    ],
    dear: "Dag Zias,",
    message: "Je bericht",
    placeholder: "schrijf hier je bericht",
    reach: "Je bereikt me op",
    email: "je e-mailadres",
    send: "Verstuur",
    sent: ["Bedankt voor je bericht. Ik antwoord je op", "."],
    incomplete: "Vul een bericht en een geldig e-mailadres in.",
    failed: `Versturen lukt nu even niet. Mail me gerust op ${mail}.`,
    copy: "Kopieer",
    copied: "Gekopieerd",
    privacy: "Privacy",
    imprint: "Colofon",
  },
  thesis: {
    kind: "bachelorproef",
    chapters: "Hoofdstukken",
    description:
      "Voor mijn bachelorproef vergeleek ik wat open en gesloten taalmodellen prijsgeven over hun trainingsdata, licenties en veiligheidsrisico’s.",
  },
  lost: {
    title: "Deze pagina bestaat niet.",
    home: "Terug naar het begin",
  },
  legal: {
    privacy: {
      title: "Privacy",
      note: "Laatst bijgewerkt in december 2026",
      sections: [
        {
          heading: "Wie verantwoordelijk is",
          text: [
            `Dit is de persoonlijke site van Zias van Nes, developer en ontwerper in Leuven. Je kan me bereiken op ${address}.`,
          ],
        },
        {
          heading: "Wat er bijgehouden wordt",
          text: [
            "Ik hou geen bezoekersstatistieken bij en de site plaatst geen cookies.",
            "Als je me mailt of het contactformulier invult, krijg ik je bericht en je e-mailadres in mijn mailbox. Ik bewaar ze zolang ik ze nodig heb om je te antwoorden. Cloudflare verstuurt het formulier.",
          ],
        },
        {
          heading: "Hosting",
          text: [
            `De site draait op Cloudflare. Cloudflare verwerkt je IP-adres en de headers van je browser om elke pagina af te leveren. Meer lees je in <a href="${cloudflare}">het privacybeleid van Cloudflare</a>.`,
          ],
        },
        {
          heading: "Je rechten",
          text: [
            `Onder de AVG kan je vragen om de persoonsgegevens die ik over je heb in te kijken, te verbeteren of te wissen. Mail naar ${address}.`,
          ],
        },
      ],
    },
    imprint: {
      title: "Colofon",
      note: "",
      sections: [
        {
          heading: "Wie deze site maakt",
          text: [`Zias van Nes<br />Leuven, België<br />${address}`],
        },
        {
          heading: "Inhoud",
          text: [
            "Ik ontwierp en bouwde deze site, en de foto’s in het archief zijn van mij. De foto’s en filmpjes bij de projecten zijn van de organisaties zelf. Vraag het me even voor je er iets van overneemt.",
            "Ik hou de inhoud zo juist en actueel als ik kan, maar ik kan dat niet garanderen. Sites waar ik naar link, zijn zelf verantwoordelijk voor hun inhoud.",
          ],
        },
        {
          heading: "Letters",
          text: [
            "De site staat in Standard van Bryce Wilner, een open lettertype onder de SIL Open Font License.",
          ],
        },
      ],
    },
  },
};

const en: typeof nl = {
  meta: {
    title: "zias · designer and developer in Leuven",
    description:
      "I’m Zias. I design and build websites and apps in Leuven, and I write about faith, technology and day-to-day life.",
  },
  skip: "Skip to content",
  other: { short: "NL", label: "NL, Nederlands" },
  cover: "I design and build websites and apps.",
  intro:
    "I’m Zias, from Leuven in Belgium. I always want to know how things fit together, and then I like to make them myself.",
  belief: {
    open: "I’ve worked on",
    close: "Below you can see how they work and why they’re made that way.",
  },
  about: {
    title: "About",
    text: "As a kid, I used to take things apart to see how they worked. Now I make things myself, mostly websites and apps. I usually do both the design and the code, so whatever I draw, I have to build myself.",
  },
  work: {
    title: "Work",
    when: (year: string, ongoing = false) => (ongoing ? `since ${year}` : year),
    next: "Next project",
    facts: {
      client: "For",
      role: "My role",
      team: "With",
      where: "See it at",
    },
  },
  writing: {
    title: "Writing",
    intro: "I also write, about faith, technology and day-to-day life.",
    all: "All writing",
    description:
      "Everything I’ve written about faith, technology and day-to-day life.",
    left: ["", "min left"],
    kinds: {},
    // In English the posts introduce themselves with their own excerpts.
    leads: {},
  },
  archive: {
    title: "Archive",
    intro: "Photos and other things I’ve made and like to show.",
    back: "Previous photo",
    next: "Next photo",
    close: "Close",
  },
  film: {
    play: "Play the film",
    pause: "Pause the film",
    home: "four sites taken apart",
    sites: "The sites in the film",
    alt: "Four sites turn in the dark: Atelier 4, Ichtus Leuven, the SMOG app and Stay Close. With every turn the heading, the photo and the buttons come off the page, and those of the next one settle into place.",
  },
  contact: {
    title: "Contact",
    description:
      "Send Zias a message about an idea, a website or an app, or just to say hello.",
    invite: "Got an idea, a question or just want to say hello?",
    write: "Write to me",
    photo: "Zias, smiling in a woollen jumper",
    hello: [
      "Hey, I’m Zias. What’s on your mind?",
      "What you write here goes straight to my inbox.",
    ],
    dear: "Hi Zias,",
    message: "Your message",
    placeholder: "write your message here",
    reach: "You can reach me at",
    email: "your email address",
    send: "Send",
    sent: ["Thanks for your message. I’ll write back to", "."],
    incomplete: "Fill in a message and a valid email address.",
    failed: `Sending isn’t working right now. You can email me at ${mail}.`,
    copy: "Copy",
    copied: "Copied",
    privacy: "Privacy",
    imprint: "Imprint",
  },
  thesis: {
    kind: "bachelor’s thesis",
    chapters: "Chapters",
    description:
      "For my bachelor’s thesis I compared what open and closed language models disclose about training data, licences and security risks.",
  },
  lost: {
    title: "This page doesn’t exist.",
    home: "Back to the start",
  },
  legal: {
    privacy: {
      title: "Privacy",
      note: "Last updated December 2026",
      sections: [
        {
          heading: "Who is responsible",
          text: [
            `This is the personal site of Zias van Nes, a developer and designer in Leuven, Belgium. You can reach me at ${address}.`,
          ],
        },
        {
          heading: "What is collected",
          text: [
            "I keep no visitor statistics, and the site sets no cookies.",
            "If you email me or fill in the contact form, your message and email address arrive in my inbox. I keep them for as long as I need them to answer you. Cloudflare sends the form.",
          ],
        },
        {
          heading: "Hosting",
          text: [
            `The site runs on Cloudflare. Cloudflare processes your IP address and browser headers to deliver each page. See <a href="${cloudflare}">Cloudflare’s privacy policy</a> for details.`,
          ],
        },
        {
          heading: "Your rights",
          text: [
            `Under the GDPR you can ask to see, correct or delete any personal data I hold about you. Email ${address}.`,
          ],
        },
      ],
    },
    imprint: {
      title: "Imprint",
      note: "",
      sections: [
        {
          heading: "Who runs this site",
          text: [`Zias van Nes<br />Leuven, Belgium<br />${address}`],
        },
        {
          heading: "Content",
          text: [
            "I designed and built this site, and the photos in the archive are mine. The photos and clips with the projects belong to the organisations themselves. Ask me before you reproduce any of it.",
            "I keep the content accurate and current as well as I can, but I cannot guarantee it. Other sites I link to are responsible for their own content.",
          ],
        },
        {
          heading: "Typefaces",
          text: [
            "The site is set in Standard by Bryce Wilner, an open typeface released under the SIL Open Font License.",
          ],
        },
      ],
    },
  },
};

export type Lang = "nl" | "en";
export type Words = typeof nl;
export const words = (lang: Lang): Words => (lang === "en" ? en : nl);

/** A page's address in a language. Dutch has no prefix, English lives under /en. */
export const link = (lang: Lang, path = "", hash = "") =>
  `${lang === "en" ? "/en" : ""}${path || (lang === "en" ? "" : "/")}${hash}`;

/** The other way round: the language an address is in, and the page it is for. */
export function split(address: string): { lang: Lang; path: string } {
  const english = address.match(/^\/en(\/.*)?$/);
  return english
    ? { lang: "en", path: english[1] || "/" }
    : { lang: "nl", path: address };
}
