/*
 * Every word of the interface, in both languages, so the writing can be read
 * and edited in one place. The essays and the thesis come from the CMS, the
 * case studies from the folders under work/.
 *
 * Voice, after brand/voice.md: curious, personal, a little dry. The cover is
 * lowercase. Everything else uses ordinary sentence case.
 */

export const mail = "hello@zias.be";

export const elsewhere = [
  { label: "LinkedIn", href: "https://linkedin.com/in/ziasvannes" },
  { label: "Instagram", href: "https://instagram.com/ziasvannes" },
  { label: "GitHub", href: "https://github.com/vanneszias" },
];

const reference = `<a href="https://swissgrid.posterhouse.org/" lang="en">The Swiss Grid</a>`;
const cloudflare = "https://www.cloudflare.com/privacypolicy/";
const address = `<a href="mailto:${mail}">${mail}</a>`;

const nl = {
  meta: {
    title: "zias · ontwerper en developer in Leuven",
    description:
      "Ik ben Zias. Ik ontwerp en bouw websites en apps in Leuven, en ik schrijf over geloof, technologie en gewone dagen.",
  },
  skip: "Naar de inhoud",
  tools: {
    language: "Taal",
    lines: "Kolomlijnen",
    menu: "Menu",
    close: "Sluiten",
    contents: "Inhoud",
    elsewhere: "Elders",
    theme: "Donkere modus",
    here: "Op deze pagina",
    previous: "Vorige",
    next: "Volgende",
    start: "begin",
  },
  cover: {
    intro: [
      "ik ben zias, ontwerper en developer uit leuven.",
      "als ik een nummer graag hoor, pak ik mijn gitaar om uit te zoeken hoe het in mekaar zit. bij een goeie website duik ik de code in.",
    ],
    jump: "Ga verder",
    toWork: "wat ik maak",
    toWriting: "wat ik schrijf",
    toContact: "zeg eens hallo",
  },
  work: {
    title: "werk",
    when: (year: string, ongoing = false) => (ongoing ? `sinds ${year}` : year),
    back: "al het werk",
    next: "Volgend project",
    facts: {
      client: "Voor",
      role: "Mijn rol",
      team: "Samen met",
      where: "Te zien op",
    },
  },
  writing: {
    title: "teksten",
    all: "alle teksten",
    side: "Ik schrijf in het Engels, over geloof, technologie en de dingen die me tussendoor bezighouden.",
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
  contact: {
    title: "contact",
    invite:
      "Heb je een idee voor een site of een app? Of wil je gewoon iets vragen? Stuur me gerust een mailtje.",
    privacy: "Privacy",
    imprint: "Colofon",
    top: "terug naar boven",
  },
  page: {
    home: "terug naar zias",
    chapters: "Hoofdstukken",
  },
  thesis: {
    kind: "bachelorproef",
    summary:
      "Je kan een taalmodel downloaden. Maar hoe kom je te weten met welke teksten het getraind is en wat je ermee mag doen?",
    description:
      "Voor mijn bachelorproef vergeleek ik wat open en gesloten taalmodellen prijsgeven over hun trainingsdata, licenties en veiligheidsrisico’s.",
  },
  lost: {
    title: "Deze pagina bestaat niet.",
    text: "Misschien heb ik ze uit elkaar gehaald om te zien hoe ze in elkaar zat.",
    home: "Terug naar het begin",
  },
  legal: {
    privacy: {
      title: "privacy",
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
            "Je browser onthoudt of je de kolomlijnen wil zien en of je voor licht of donker kiest. Die voorkeuren blijven op je toestel.",
            "Als je me mailt, bewaar ik je bericht zolang ik het nodig heb om je te antwoorden.",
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
      title: "colofon",
      note: "",
      sections: [
        {
          heading: "Wie deze site maakt",
          text: [`Zias van Nes<br />Leuven, België<br />${address}`],
        },
        {
          heading: "Inhoud",
          text: [
            "Alles op deze site heb ik zelf geschreven, ontworpen en gebouwd, tenzij het er anders bij staat. Vraag het me even voor je er iets van overneemt.",
            "Ik hou de inhoud zo juist en actueel als ik kan, maar ik kan dat niet garanderen. Sites waar ik naar link, zijn zelf verantwoordelijk voor hun inhoud.",
          ],
        },
        {
          heading: "Letters",
          text: [
            "De titels staan in Jost van Owen Earnest, de tekst in Standard van Bryce Wilner. Allebei zijn het open lettertypes, uitgegeven onder de SIL Open Font License.",
          ],
        },
        {
          heading: "Raster",
          text: [
            `Het raster en de manier waarop de pagina’s bewegen, heb ik afgekeken van ${reference}, een online tentoonstelling van Poster House.`,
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
  tools: {
    language: "Language",
    lines: "Column lines",
    menu: "Menu",
    close: "Close",
    contents: "Contents",
    elsewhere: "Elsewhere",
    theme: "Dark mode",
    here: "On this page",
    previous: "Previous",
    next: "Next",
    start: "start",
  },
  cover: {
    intro: [
      "i’m zias, a designer and developer based in leuven.",
      "when i hear a song i love, i pick up my guitar and try to work it out. when i find a website i love, i have a look at the code.",
    ],
    jump: "Keep going",
    toWork: "what i make",
    toWriting: "what i write",
    toContact: "say hello",
  },
  work: {
    title: "work",
    when: (year: string, ongoing = false) => (ongoing ? `since ${year}` : year),
    back: "all work",
    next: "Next project",
    facts: {
      client: "For",
      role: "My role",
      team: "With",
      where: "See it at",
    },
  },
  writing: {
    title: "writing",
    all: "all writing",
    side: "I write about faith, technology and the things I catch myself thinking about in between.",
    kinds: {},
    // In English the posts introduce themselves with their own excerpts.
    leads: {},
  },
  contact: {
    title: "contact",
    invite:
      "Got an idea for a site or an app? Or just want to ask me something? Send me an email.",
    privacy: "Privacy",
    imprint: "Imprint",
    top: "back to the top",
  },
  page: {
    home: "back to zias",
    chapters: "Chapters",
  },
  thesis: {
    kind: "bachelor’s thesis",
    summary:
      "You can download a language model. How do you find out what it was trained on and what you’re allowed to do with it?",
    description:
      "For my bachelor’s thesis I compared what open and closed language models disclose about training data, licences and security risks.",
  },
  lost: {
    title: "This page doesn’t exist.",
    text: "Maybe I took it apart to see how it worked.",
    home: "Back to the start",
  },
  legal: {
    privacy: {
      title: "privacy",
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
            "Your browser remembers whether to show the grid and whether you prefer light or dark mode. Those settings stay on your device.",
            "If you email me, I keep your message for as long as I need it to answer you.",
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
      title: "imprint",
      note: "",
      sections: [
        {
          heading: "Who runs this site",
          text: [`Zias van Nes<br />Leuven, Belgium<br />${address}`],
        },
        {
          heading: "Content",
          text: [
            "I wrote, designed and built everything on this site unless it says otherwise. Ask me before you reproduce any of it.",
            "I keep the content accurate and current as well as I can, but I cannot guarantee it. Other sites I link to are responsible for their own content.",
          ],
        },
        {
          heading: "Typefaces",
          text: [
            "Titles are set in Jost by Owen Earnest, and the text in Standard by Bryce Wilner. Both are open typefaces, released under the SIL Open Font License.",
          ],
        },
        {
          heading: "Grid",
          text: [
            `The grid, and the way the pages move, are borrowed from ${reference}, an online exhibition by Poster House.`,
          ],
        },
      ],
    },
  },
};

export type Words = typeof nl;
export const words = (english: boolean): Words => (english ? en : nl);

/** A page's address in one of the two languages. Dutch has no prefix, English lives under /en. */
export const link = (english: boolean, path = "", hash = "") =>
  `${english ? "/en" : ""}${path || (english ? "" : "/")}${hash}`;
