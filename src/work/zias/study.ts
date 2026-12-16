import type { Study } from "../types";
import essay from "./essay.webp";

const study: Study = {
  slug: "zias",
  name: "zias",
  url: "https://zias.be",
  address: "zias.be",
  year: "2026",
  ongoing: true,
  kind: {
    nl: "portfolio en teksten",
    en: "portfolio and writing",
  },
  summary: {
    nl: "De site die je nu leest. Ik heb de lijnen laten staan die ik gebruik om alles op zijn plaats te zetten.",
    en: "The site you’re reading. I left the grid visible so you can see how the pages fit together.",
  },
  lead: {
    nl: "Als ik ergens een goed stuk lees, ben ik benieuwd wat die persoon nog geschreven heeft. Daarom heb ik mijn teksten op de startpagina onder elkaar gezet. Aan het einde van een stuk kan je gewoon verder scrollen.",
    en: "When I read a good essay, I want to know what else that person has written. So I put my essays one after the other on the homepage. When you reach the end of one, you can just keep scrolling.",
  },
  facts: {
    client: {
      nl: "Mezelf",
      en: "Myself",
    },
    role: {
      nl: "Ontwerp en ontwikkeling",
      en: "Design and development",
    },
  },
  cover: {
    image: essay,
    shape: "wide",
    alt: {
      nl: "De tekst ‘I am busy, I am sorry.’ Rechts staat het essay, links de titel met een rood lijntje eronder.",
      en: "The essay ‘I am busy, I am sorry.’ on the right, with its title and a red line on the left.",
    },
  },
  chapters: [
    {
      id: "grid-and-type",
      title: {
        nl: "De roze lijnen",
        en: "The pink lines",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: 'Op <a href="https://swissgrid.posterhouse.org/" lang="en">The Swiss Grid</a> van Poster House kan je het raster achter de tentoonstelling zichtbaar maken. Ineens zie je hoe de rand van een foto samenvalt met het einde van een titel.',
            en: 'In <a href="https://swissgrid.posterhouse.org/">The Swiss Grid</a>, an online exhibition by Poster House, you can switch on the underlying grid. Suddenly you see how the edge of a photograph lines up with the end of a heading.',
          },
        },
        {
          kind: "text",
          text: {
            nl: "Dat wou ik hier ook. Met het oogje bovenaan zet je de roze lijnen aan en uit. Er verschuift geen letter.",
            en: "I wanted you to be able to do that here too. Try toggling the pink lines with the eye at the top of the page. Every letter stays put.",
          },
        },
      ],
    },
    {
      id: "one-long-page",
      title: {
        nl: "Waar was ik?",
        en: "Where was I?",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "Op een breed scherm blijft de titel links staan terwijl je rechts leest. Het rode lijntje onder de titel wordt langer naarmate je verder leest. Op je gsm vind je dat lijntje bovenaan, vlak bij de pijltjes waarmee je naar het volgende stuk springt.",
            en: "On a wide screen the title stays on the left while you read on the right. The red line under it grows as you go. On a phone the line sits at the top, beside the arrows for moving between pieces.",
          },
        },
        {
          kind: "text",
          text: {
            nl: 'Ik schrijf mijn essays in het Engels. In het <a href="/#teksten">overzicht</a> heb ik er telkens een paar zinnen in het Nederlands bij gezet. Zo kan je even proeven voor je begint te lezen.',
            en: 'I write my essays in English. In the Dutch version of the <a href="/#teksten" hreflang="nl">contents</a>, I give each piece a short introduction in Dutch so you can get a feel for it before you start.',
          },
        },
      ],
    },
    {
      id: "share",
      title: {
        nl: "Eén tekst doorsturen",
        en: "Sharing one essay",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: 'Als je me vraagt hoe het gaat, antwoord ik vaak al ‘druk’ voor ik erover nagedacht heb. Daar schreef ik <a href="/#i-am-busy-i-am-sorry" lang="en">I am busy, I am sorry.</a> over. Klik je op die titel, dan kom je midden op de startpagina uit, precies waar het stuk begint.',
            en: 'Ask me how I’m doing and I’ll often say ‘busy’ before I’ve thought about it. I wrote about that in <a href="/en#i-am-busy-i-am-sorry">I am busy, I am sorry.</a> Follow that link and you’ll land halfway down the homepage, right where the essay begins.',
          },
        },
      ],
    },
  ],
};

export default study;
