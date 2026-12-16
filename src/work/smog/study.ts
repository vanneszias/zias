import type { Study } from "../types";
import gesture from "./gesture.webp";
import phoneGesture from "./phone-gesture.webp";
import phoneList from "./phone-list.webp";
import qr from "./qr.webp";
import search from "./search.webp";

const study: Study = {
  slug: "smog",
  name: "SMOG & Co",
  url: "https://app.smog.vlaanderen",
  address: "app.smog.vlaanderen",
  year: "2025",
  ongoing: true,
  kind: {
    nl: "web- en mobiele app",
    en: "web and mobile app",
  },
  summary: {
    nl: "Hoe maak je het gebaar voor ‘vlinder’? Zoek het woord op, bekijk het filmpje en deel het met iemand die mee oefent.",
    en: "How do you sign ‘butterfly’? Look up the word, watch someone sign it and share the clip with the person you’re practising with.",
  },
  lead: {
    nl: "SMOG staat voor Spreken Met Ondersteuning van Gebaren. Terwijl je praat, maak je bij de belangrijkste woorden een gebaar. In de app van SMOG & Co zie je in een kort filmpje hoe dat gaat. Je kan ook gewoon op de website meekijken.",
    en: "SMOG stands for <em>Spreken Met Ondersteuning van Gebaren</em>. It’s a way of supporting speech by signing the key words as you talk. The SMOG & Co app and website show each sign in a short video.",
  },
  facts: {
    client: {
      nl: "SMOG & Co vzw, Antwerpen",
      en: "SMOG & Co vzw, Antwerp",
    },
    role: {
      nl: "Ontwerp en ontwikkeling van de app en de website",
      en: "Design and development of the app and website",
    },
  },
  cover: {
    image: gesture,
    shape: "wide",
    alt: {
      nl: "Een vrouw doet het gebaar voor ‘aap’ voor. Links van de video staan de andere gebaren en thema’s.",
      en: "A woman demonstrates the sign for ‘aap’ (monkey) beside a list of signs and topics.",
    },
  },
  chapters: [
    {
      id: "search",
      title: {
        nl: "Camion",
        en: "Looking up ‘camion’",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "Probeer eens ‘camion’ in te tikken. In de lijst heet het gebaar ‘Autobus’. Ook voor ‘vrachtwagen’ en ‘tractor’ gebruik je datzelfde gebaar. Je vindt het met elk van die woorden.",
            en: "In Flanders you might call a lorry a <em>camion</em> or a <em>vrachtwagen</em>. Try either word and you’ll find a video called ‘Autobus’. All three words share a sign.",
          },
        },
        {
          kind: "shot",
          shot: {
            image: search,
            shape: "wide",
            alt: {
              nl: "De zoekopdracht ‘camion’ levert één resultaat op. Bij ‘Autobus’ staan ook ‘tractor’, ‘vrachtwagen’ en ‘camion’.",
              en: "A search for ‘camion’ returns ‘Autobus’, with ‘tractor’, ‘vrachtwagen’ and ‘camion’ listed underneath.",
            },
            caption: {
              nl: "Ook met een tikfout lukt het. Probeer maar eens ‘vlindr’.",
              en: "Try typing ‘vlindr’ and you’ll still find ‘vlinder’, the Dutch word for butterfly.",
            },
          },
        },
      ],
    },
    {
      id: "practice",
      title: {
        nl: "Samen oefenen",
        en: "Practising together",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "Stel dat je thuis de gebaren voor dieren oefent. Met het plusje naast elk woord zet je ze samen in een lijstje. Op je gsm kan je daar meteen mee beginnen. Maak je later een account aan, dan gaan je lijstjes en favorieten mee.",
            en: "Say you’re practising animal signs at home. Tap the plus beside each word to make a list. In the mobile app you can start as a guest. If you create an account later, your lists and favourites come with you.",
          },
        },
        {
          kind: "shots",
          shots: [
            {
              image: phoneList,
              shape: "tall",
              alt: {
                nl: "De lijst met gebaren op een gsm. Naast elk woord staat een plusje.",
                en: "The mobile list of signs with a plus button beside each word.",
              },
            },
            {
              image: phoneGesture,
              shape: "tall",
              alt: {
                nl: "Onder de video voor ‘aap’ staan de woorden die hetzelfde gebaar gebruiken.",
                en: "The clip for ‘aap’ with related words below it.",
              },
              caption: {
                nl: "Het gebaar voor ‘aap’ kan je ook gebruiken voor ‘gorilla’.",
                en: "You can use the sign for ‘monkey’ for ‘gorilla’ too.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "web-and-app",
      title: {
        nl: "Een gebaar doorsturen",
        en: "Sharing a sign",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "Op een screenshot van een gebaar mis je net de beweging. Maak je er toch een in de app, dan stelt die voor om de link naar het filmpje door te sturen.",
            en: "A screenshot of a sign leaves out the movement. Take one in the app and it offers to share a link to the video.",
          },
        },
        {
          kind: "text",
          text: {
            nl: "Op de website kan je bij elk gebaar ook een QR-code downloaden. Druk die bijvoorbeeld af naast een prentje van een vlinder. Wie de code scant, ziet meteen hoe je het gebaar maakt.",
            en: "Each sign on the website also has a QR code you can download. Print it next to a picture of a butterfly and anyone who scans it can watch the sign.",
          },
        },
        {
          kind: "shot",
          shot: {
            image: qr,
            shape: "wide",
            alt: {
              nl: "Een venster met de QR-code voor ‘aap’ en knoppen om de link te kopiëren of de code te downloaden.",
              en: "The QR code for ‘monkey’ with buttons to copy the link or download the code.",
            },
            caption: {
              nl: "Staat de app op je gsm, dan opent het filmpje daar.",
              en: "If you have the app on your phone, the video opens there.",
            },
          },
        },
      ],
    },
  ],
};

export default study;
