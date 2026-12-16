import type { Study } from "../types";
import cities from "./cities.webp";
import home from "./home.webp";
import leuven from "./leuven.webp";
import phoneAntwerpen from "./phone-antwerpen.webp";
import phoneForm from "./phone-form.webp";
import plans from "./plans.webp";

const study: Study = {
  slug: "atelier-4",
  name: "Atelier 4",
  url: "https://ateliervier.be",
  address: "ateliervier.be",
  year: "2026",
  kind: {
    nl: "website en huisstijl",
    en: "website and identity",
  },
  summary: {
    nl: "Ook na de zomer blijven de makers van Kunstenkamp afspreken. Op de site van Atelier 4 kies je mee waar.",
    en: "Atelier 4 brings artists and musicians from Kunstenkamp together year-round. You help choose where they’ll meet first.",
  },
  lead: {
    nl: "Wat doe je met al die muziek en kunst als het kamp gedaan is? Met Atelier 4 brengt Kunstenkamp de makers ook door het jaar samen. Toen ik de site ontwierp, lagen de datum en de plek voor de eerste bijeenkomst nog niet vast.",
    en: "What happens to all the music and art you make together once camp is over? Kunstenkamp started Atelier 4 to keep those collaborations going. When I designed the site, the first date and venue were still up in the air.",
  },
  facts: {
    client: {
      nl: "Atelier 4, een initiatief van Kunstenkamp",
      en: "Atelier 4, an initiative of Kunstenkamp",
    },
    role: {
      nl: "Ontwerp en ontwikkeling",
      en: "Design and development",
    },
  },
  cover: {
    image: home,
    shape: "wide",
    alt: {
      nl: "Vier vakken met de slogan ‘Kunstenkamp, het hele jaar door.’, een 4 op een roze vlak, een gitaar en de knop ‘Ik wil erbij zijn’.",
      en: "Four panels with a year-round invitation to Kunstenkamp, a 4 on pink, a guitar and a button to join in.",
    },
  },
  chapters: [
    {
      id: "the-cities",
      title: {
        nl: "Waar beginnen we?",
        en: "Where do we start?",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "Gent, Antwerpen, Leuven, Brussel of Mechelen. Als je je naam achterlaat, kies je de stad waar jij naartoe zou komen. Atelier 4 begint waar de meeste mensen zich melden.",
            en: "Leave your name and choose the city you’d travel to. Whichever city gets the most names hosts the first gathering.",
          },
        },
        {
          kind: "shot",
          shot: {
            image: cities,
            shape: "wide",
            alt: {
              nl: "Vijf gekleurde tegels voor de steden en een zesde met de vraag ‘Jouw stad hier?’.",
              en: "Tiles for Ghent, Antwerp, Leuven, Brussels and Mechelen, with one more asking ‘Your city here?’",
            },
            caption: {
              nl: "Woon je ergens anders? In het zesde vak kan je zelf een stad voorstellen.",
              en: "The sixth tile lets you suggest a town of your own.",
            },
          },
        },
      ],
    },
    {
      id: "just-started",
      title: {
        nl: "Dertig jaar kampliederen",
        en: "Thirty years of camp songs",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "‘30 jaar kampliederen’ is een van de eerste ideeën. Je kan al laten weten dat je wil meedoen, ook al is er nog geen datum. Rond ‘In voorbereiding’ staat een stippellijn. Overal op de site betekent die dat er nog iets kan veranderen.",
            en: "One of the first ideas was to revisit thirty years of camp songs. You can put your name down before there’s a date. A dotted outline marks anything that’s still up for discussion. Here it frames the words ‘In voorbereiding’, or ‘in the works’.",
          },
        },
        {
          kind: "shot",
          shot: {
            image: plans,
            shape: "wide",
            alt: {
              nl: "Een grote roze 30 naast een foto van een kloostergewelf. Bij allebei staat ‘In voorbereiding’ in een gestippeld kader.",
              en: "A pink 30 and a photograph of a vaulted ceiling. Both plans carry the same dotted ‘In preparation’ label.",
            },
          },
        },
      ],
    },
    {
      id: "the-mark",
      title: {
        nl: "Vier vakken",
        en: "Four squares",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "Bovenaan zie je het logo van Atelier 4 in het klein. Kijk je naar de hele pagina, dan zie je het nog eens. Ik heb de vier vakken gevuld met tekst en beeld. De 4 blijft rechtsboven staan.",
            en: "Look in the corner and you’ll see the Atelier 4 logo. Take a step back and you’ll see it again. I used its four squares to frame the words and pictures, with the 4 in the top right.",
          },
        },
        {
          kind: "shot",
          shot: {
            image: leuven,
            shape: "wide",
            alt: {
              nl: "De Leuvense pagina met een straatje in het Groot Begijnhof in blauwe rasterpuntjes en een 4 op een abrikooskleurig vlak.",
              en: "A lane in Leuven’s Groot Begijnhof in blue halftone dots, with a 4 on an apricot square.",
            },
            caption: {
              nl: "Voor Leuven koos ik kobaltblauw en abrikoos.",
              en: "I paired cobalt blue with apricot for Leuven.",
            },
          },
        },
        {
          kind: "shots",
          shots: [
            {
              image: phoneAntwerpen,
              shape: "tall",
              alt: {
                nl: "De Antwerpse pagina met de Sint-Annatunnel in rode rasterpuntjes.",
                en: "The Antwerp page with the Sint-Annatunnel in red halftone dots.",
              },
              caption: {
                nl: "De Antwerpse tunnel in vermiljoen en hemelsblauw.",
                en: "Antwerp’s pedestrian tunnel in vermilion and sky blue.",
              },
            },
            {
              image: phoneForm,
              shape: "tall",
              alt: {
                nl: "Op het formulier ‘Ik wil erbij zijn’ staat Leuven al aangeduid.",
                en: "Leuven is selected in the form for joining in.",
              },
              caption: {
                nl: "Kom je via de pagina van Leuven, dan is je stad al ingevuld.",
                en: "Arrive from the Leuven page and the form remembers your city.",
              },
            },
          ],
        },
      ],
    },
  ],
};

export default study;
