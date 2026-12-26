import type { Study } from "../types";

const study: Study = {
  slug: "atelier-4",
  name: "Atelier 4",
  url: "https://ateliervier.be",
  address: "ateliervier.be",
  year: "2026",
  kind: { nl: "huisstijl en website", en: "identity and website" },
  made: {
    nl: "de huisstijl van een nieuw netwerk voor makers,",
    en: "the identity of a new network for makers,",
  },
  summary: {
    nl: "Huisstijl en website voor een nieuw initiatief van Kunstenkamp. Elke stad kreeg een eigen pagina met eigen kleuren.",
    en: "Identity and website for a new initiative by Kunstenkamp. Every city has its own page in its own colours.",
  },
  lead: {
    nl: "Op Kunstenkamp leren kunstenaars, muzikanten en makers mekaar kennen. Atelier 4 brengt hen ook de rest van het jaar samen, in steden over heel Vlaanderen. Ik maakte de huisstijl en de website.",
    en: "Artists, musicians and makers get to know each other at Kunstenkamp. Atelier 4 brings them together for the rest of the year too, in cities across Flanders. I made the identity and the website.",
  },
  facts: {
    client: {
      nl: "Atelier 4, een initiatief van Kunstenkamp",
      en: "Atelier 4, an initiative of Kunstenkamp",
    },
    role: {
      nl: "Huisstijl, ontwerp en ontwikkeling",
      en: "Identity, design and development",
    },
  },
  ground: "#f1f1ee",
  film: {
    nl: "Vier blokken vormen het logo van Atelier 4. Ze draaien en tonen telkens een andere stad: Gent, Antwerpen, Leuven, Brussel en Mechelen.",
    en: "Four blocks form the Atelier 4 logo. They turn to show one city after another: Ghent, Antwerp, Leuven, Brussels and Mechelen.",
  },
  chapters: [
    {
      id: "just-started",
      title: {
        nl: "Een site voor iets dat nog moet beginnen",
        en: "A site for something that hasn’t started yet",
      },
      text: [
        {
          nl: "Toen ik aan de site begon, was er een naam en een idee. Er was nog geen datum, geen locatie en geen foto van een eerste avond.",
          en: "When I began on the site, there was a name and an idea. There was no date yet, no venue and no photo of a first evening.",
        },
        {
          nl: "De site zegt daarom duidelijk wat al vastligt en wat niet. ‘We zijn net begonnen. Wie er nu bij komt, bouwt mee’, staat er. Een plan dat nog kan veranderen heeft een stippellijn, en een avond zonder definitieve naam staat er met een werktitel.",
          en: "So the site is clear about what is settled and what isn’t. It says: ‘We’ve only just started. Join now and you help build it.’ A plan that may still change has a dotted outline, and an evening without a final name is marked as a working title.",
        },
      ],
      blocks: [
        {
          kind: "shot",
          shot: {
            image: "phones",
            alt: {
              nl: "Drie telefoons op roze: de pagina van Leuven, het formulier ‘Ik wil erbij zijn’ en de startpagina.",
              en: "Three phones on pink: the Leuven page, the form for joining in and the homepage.",
            },
            caption: {
              nl: "De pagina van Leuven, het inschrijfformulier en de startpagina. In het formulier geef je aan wat je maakt, of dat je liever komt helpen.",
              en: "The Leuven page, the sign-up form and the homepage. In the form you say what you make, or that you’d rather come and help.",
            },
          },
        },
      ],
    },
    {
      id: "the-mark",
      title: {
        nl: "Het logo is ook de indeling van de site",
        en: "The logo is also the layout",
      },
      text: [
        {
          nl: "Het logo bestaat uit vier vierkanten. Drie ervan hebben dezelfde kleur. Het vierde staat rechtsboven, heeft een eigen kleur en draagt de 4.",
          en: "The logo is made of four squares. Three of them share a colour. The fourth sits top right, has a colour of its own and carries the 4.",
        },
        {
          nl: "De startpagina gebruikt dezelfde vier vakken, zo groot als je scherm: een titel, een foto, een korte tekst met een knop, en de 4.",
          en: "The homepage uses the same four squares at the size of your screen: a headline, a photo, a short text with a button, and the 4.",
        },
      ],
      blocks: [
        {
          kind: "shot",
          bleed: true,
          shot: {
            image: "blocks",
            alt: {
              nl: "De vier blokken halverwege een draai, van het groen van Gent naar het rood van Antwerpen.",
              en: "The four blocks halfway through a turn, from Ghent’s green to Antwerp’s red.",
            },
          },
        },
      ],
    },
    {
      id: "the-cities",
      title: {
        nl: "Vijf steden, vijf kleurenpaletten",
        en: "Five cities, five colour palettes",
      },
      text: [
        {
          nl: "Wie wil meedoen, kiest de stad die het dichtst bij is. Atelier 4 begint waar de meeste makers wonen.",
          en: "If you want to join, you choose the city nearest to you. Atelier 4 begins where most of the makers live.",
        },
        {
          nl: "Elke stad heeft een eigen pagina met drie kleuren en een foto. Gent is bosgroen met oranje. Leuven is kobaltblauw met abrikoos en toont het Groot Begijnhof. Voor Antwerpen gebruikte ik een foto van de Sint-Annatunnel. Hieronder kan je ze alle vijf bekijken.",
          en: "Every city has its own page with three colours and a photo. Ghent is forest green with orange. Leuven is cobalt blue with apricot and shows the Groot Begijnhof. For Antwerp I used a photo of the Sint-Anna tunnel. You can look at all five below.",
        },
        {
          nl: "Kunstenkamp kan zelf een stad toevoegen en er drie kleuren voor kiezen. De site meet meteen het contrast en waarschuwt als tekst op een van die kleuren moeilijk leesbaar is.",
          en: "Kunstenkamp can add a city and pick its three colours without my help. The site measures the contrast right away and gives a warning if text would be hard to read on one of them.",
        },
      ],
      blocks: [
        {
          kind: "try",
        },
      ],
    },
    {
      id: "the-voice",
      title: {
        nl: "Een schrijfwijzer voor nieuwe teksten",
        en: "A guide for writing new texts",
      },
      text: [
        {
          nl: "Bij de site hoort een korte schrijfwijzer, voor wie er later teksten aan toevoegt. Die beschrijft de toon: zoals een vriend van op kamp je iets zou vertellen. Vlaamse woorden als ‘goesting’ en ‘amai’ mogen, met een maximum van twee per pagina.",
          en: "The site comes with a short writing guide, for whoever adds texts to it later. It describes the tone: the way a friend from camp would tell you something. Flemish words like <em>goesting</em> and <em>amai</em> are welcome, with a maximum of two per page.",
        },
      ],
    },
  ],
};

export default study;
