import type { Study } from "../types";

const study: Study = {
  slug: "stay-close",
  name: "Stay Close",
  url: "https://www.stayclose.care",
  address: "stayclose.care",
  year: "2026",
  kind: { nl: "platform en website", en: "platform and website" },
  made: {
    nl: "en een platform voor een bed dicht bij het ziekenhuis.",
    en: "and a platform that finds you a bed near the hospital.",
  },
  summary: {
    nl: "Platform waarop je een bed vindt bij een gastgezin, vlak bij het ziekenhuis waar je familielid ligt.",
    en: "A platform for finding a bed with a host family, close to the hospital where your relative is staying.",
  },
  lead: {
    nl: "Lig je in een ziekenhuis ver van huis, dan kan je familie niet elke dag op en neer. Stay Close zoekt voor hen een bed bij een gastgezin in de buurt. In mijn job bij The Kind Kids bouwde ik samen met collega’s het platform en de website.",
    en: "When you’re in a hospital far from home, your family can’t travel up and down every day. Stay Close finds them a bed with a host family nearby. I built the platform and the website with my colleagues, in my job at The Kind Kids.",
  },
  facts: {
    client: {
      nl: "Stay Close vzw",
      en: "Stay Close vzw, a Belgian non-profit",
    },
    role: {
      nl: "Ontwikkeling van het platform en de website",
      en: "Platform and website development",
    },
    team: {
      nl: "Collega’s van The Kind Kids, waar ik werk",
      en: "Colleagues at The Kind Kids, where I work",
    },
  },
  ground: "#1b1f22",
  film: {
    nl: "De camera begint aan een keukentafel, gaat door het raam naar buiten en toont het huis in de schemering. Het wordt nacht en het huis wordt een van de vele lichtjes rond Gent, Antwerpen en Leuven.",
    en: "The camera starts at a kitchen table, leaves through the window and shows the house at dusk. Night falls, and the house becomes one of many lights around Ghent, Antwerp and Leuven.",
  },
  chapters: [
    {
      id: "finding-a-host-family",
      title: {
        nl: "Zoeken begint bij het ziekenhuis",
        en: "The search starts with the hospital",
      },
      beside: [
        {
          image: "search",
          alt: {
            nl: "Een stuk van de site: ‘In de buurt van Campus Gasthuisberg. Er wonen gastgezinnen op wandelafstand.’",
            en: "A part of the site, in Dutch: ‘Near Campus Gasthuisberg. There are host families within walking distance.’",
          },
        },
      ],
      text: [
        {
          nl: "Wie hier zoekt, heeft al veel aan zijn hoofd. De eerste stap is daarom één vraag: in welk ziekenhuis moet je zijn? Je ziet meteen of er gastgezinnen op wandelafstand wonen.",
          en: "People who come here have a lot on their minds already. So the first step is a single question: which hospital do you need to be near? You see right away whether there are host families within walking distance.",
        },
        {
          nl: "Daarna lees je wat een gezin over zichzelf vertelt en stuur je een bericht. Je legt pas iets vast als het voor jullie allebei goed voelt.",
          en: "Then you read what a family says about themselves and send them a message. Nothing is booked until it feels right to both of you.",
        },
      ],
      blocks: [
        {
          kind: "shot",
          bleed: true,
          shot: {
            image: "house",
            alt: {
              nl: "Een laag houten huis in de schemering. Achter de ramen brandt warm licht.",
              en: "A low wooden house at dusk, with warm light in the windows.",
            },
          },
        },
      ],
    },
    {
      id: "for-host-families",
      title: {
        nl: "Een gastgezin beslist zelf",
        en: "Host families stay in charge",
      },
      text: [
        {
          nl: "Gastgezinnen gebruiken hetzelfde platform van de andere kant. Ze kiezen wanneer hun kamer vrij is en beslissen over elke aanvraag.",
          en: "Host families use the same platform from the other side. They choose when their room is free and decide on every request.",
        },
        {
          nl: "Niet elk huis ligt dicht genoeg bij een ziekenhuis. Dat kan je op de site nakijken nog voor je een account maakt.",
          en: "Not every home is close enough to a hospital. You can check that on the site before you create an account.",
        },
      ],
    },
    {
      id: "region-by-region",
      title: { nl: "Een kaart zonder adressen", en: "A map without addresses" },
      text: [
        {
          nl: "Stay Close begon in Leuven en is nu ook actief in Gent en Antwerpen. Op de kaart is elke regio een groep lichtjes. Die staan niet op de plek waar de gezinnen wonen, want adressen blijven privé.",
          en: "Stay Close began in Leuven and is now active in Ghent and Antwerp too. On the map, each region is a cluster of lights. They don’t mark where the families live, because addresses stay private.",
        },
      ],
      blocks: [
        {
          kind: "shot",
          bleed: true,
          shot: {
            image: "lights",
            alt: {
              nl: "Warme lichtjes rond Gent, Antwerpen en Leuven op een donkerblauwe nacht.",
              en: "Warm lights around Ghent, Antwerp and Leuven against a dark blue night.",
            },
          },
        },
      ],
    },
  ],
};

export default study;
