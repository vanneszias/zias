import type { Study } from "../types";

const study: Study = {
  slug: "smog",
  name: "SMOG & Co",
  url: "https://app.smog.vlaanderen",
  address: "app.smog.vlaanderen",
  year: "2025",
  ongoing: true,
  kind: { nl: "web- en mobiele app", en: "web and mobile app" },
  made: {
    nl: "een app met bijna vijfhonderd gebaren",
    en: "an app with nearly five hundred signs",
  },
  summary: {
    nl: "App waarin ouders, leerkrachten en vrienden bijna vijfhonderd gebaren kunnen opzoeken.",
    en: "An app where parents, teachers and friends can look up nearly five hundred signs.",
  },
  lead: {
    nl: "SMOG helpt kinderen en volwassenen die moeilijk praten. Je spreekt gewoon, en bij de belangrijkste woorden maak je een gebaar. Ik ontwierp en bouwde de app waarin je die gebaren opzoekt, en de website van SMOG & Co.",
    en: "SMOG helps children and adults who find it hard to speak. You talk as you normally would, and make a sign for the most important words. I designed and built the app for looking up those signs, and the SMOG & Co website.",
  },
  facts: {
    client: { nl: "SMOG & Co vzw, Antwerpen", en: "SMOG & Co vzw, Antwerp" },
    role: {
      nl: "Ontwerp en ontwikkeling van de app en de website",
      en: "Design and development of the app and website",
    },
  },
  ground: "#0a4f45",
  film: {
    nl: "Een vrouw toont het gebaar voor ‘vlinder’ op een telefoon. Daarachter schuift een muur van filmpjes voorbij, elk met een ander woord en een ander gebaar.",
    en: "A woman shows the sign for ‘vlinder’, butterfly, on a phone. Behind it a wall of clips slides past, each with another word and another sign.",
  },
  chapters: [
    {
      id: "at-the-table",
      title: {
        nl: "Een gebaar snel terugvinden",
        en: "Finding a sign again quickly",
      },
      text: [
        {
          nl: "SMOG werkt pas als ouders, leerkrachten en vrienden de gebaren ook kennen. Ze leren die in een cursus. Een week later zijn ze er vaak al enkele vergeten.",
          en: "SMOG only works if parents, teachers and friends know the signs too. They learn them on a course. A week later, they’ve often forgotten a few.",
        },
        {
          nl: "Daarvoor dient de app. Je zoekt een woord op en ziet een kort filmpje waarin iemand het gebaar voordoet. Dat is duidelijker dan een beschrijving of een tekening, zeker bij een beweging als ‘vlinder’ hieronder. Er staan ondertussen bijna vijfhonderd gebaren in.",
          en: "That’s what the app is for. You look up a word and watch a short clip of someone making the sign. That’s clearer than a description or a drawing, especially for a movement like <em>vlinder</em>, butterfly, below. There are nearly five hundred signs in it by now.",
        },
      ],
      blocks: [
        {
          kind: "row",
          shots: [
            {
              image: "frames",
              part: [0, 4],
              alt: {
                nl: "Het gebaar voor ‘vlinder’ begint met de handen bij mekaar, laag voor het lichaam.",
                en: "The sign for ‘butterfly’ starts with the hands together, low in front of the body.",
              },
            },
            {
              image: "frames",
              part: [1, 4],
              alt: {
                nl: "De handen komen omhoog.",
                en: "The hands come up.",
              },
            },
            {
              image: "frames",
              part: [2, 4],
              alt: {
                nl: "De polsen kruisen.",
                en: "The wrists cross.",
              },
            },
            {
              image: "frames",
              part: [3, 4],
              alt: {
                nl: "Twee open handen, gekruist voor de borst.",
                en: "Two open hands, crossed in front of the chest.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "search",
      title: {
        nl: "Zoeken met je eigen woorden",
        en: "Searching in your own words",
      },
      text: [
        {
          nl: "Niet iedereen gebruikt hetzelfde woord. Zoek je ‘camion’ of ‘vrachtwagen’, dan kom je bij hetzelfde filmpje uit. Het heet ‘Autobus’, omdat een bus en een vrachtwagen in SMOG hetzelfde gebaar hebben.",
          en: "Not everyone uses the same word. In Flanders a lorry is a <em>camion</em> or a <em>vrachtwagen</em>, and both lead to the same clip. It’s called <em>Autobus</em>, because a bus and a lorry share one sign in SMOG.",
        },
        {
          nl: "De app vangt ook tikfouten op: met ‘vlindr’ vind je ‘vlinder’. Je kan het hieronder proberen met negen gebaren uit de app.",
          en: "The app handles typos too: <em>vlindr</em> still finds <em>vlinder</em>. You can try it below with nine signs from the app.",
        },
      ],
      blocks: [
        {
          kind: "try",
        },
      ],
    },
    {
      id: "sponsor-a-sign",
      title: { nl: "Een gebaar sponsoren", en: "Sponsoring a sign" },
      beside: [
        {
          image: "sponsor",
          part: [0, 2],
          alt: {
            nl: "Het filmpje voor ‘vlinder’: een vrouw met gekruiste handen voor haar borst.",
            en: "The clip for ‘vlinder’: a woman with her hands crossed in front of her chest.",
          },
        },
        {
          image: "sponsor",
          part: [1, 2],
          alt: {
            nl: "Het einde van dat filmpje: ‘Met de warme steun van: de Vleugels’.",
            en: "The end of that clip, in Dutch: ‘With the warm support of: de Vleugels’.",
          },
        },
      ],
      text: [
        {
          nl: "SMOG & Co is een vzw. Wie wil helpen, kan een gebaar kiezen en dat een jaar lang steunen. De naam van de sponsor staat dan aan het einde van het filmpje.",
          en: "SMOG & Co is a non-profit. If you want to help, you can choose a sign and support it for a year. The sponsor’s name then appears at the end of the clip.",
        },
        {
          nl: "Het gebaar voor ‘vlinder’ wordt gesteund door De Vleugels.",
          en: "The sign for <em>vlinder</em>, butterfly, is supported by De Vleugels, which means ‘the wings’.",
        },
      ],
    },
  ],
};

export default study;
