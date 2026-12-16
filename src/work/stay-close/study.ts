import type { Study } from "../types";
import finder from "./finder.webp";
import home from "./home.webp";
import phoneAddress from "./phone-address.webp";
import phoneRegister from "./phone-register.webp";
import regions from "./regions.webp";
import steps from "./steps.webp";

const study: Study = {
  slug: "stay-close",
  name: "Stay Close",
  url: "https://www.stayclose.care",
  address: "stayclose.care",
  year: "2026",
  kind: {
    nl: "platform en website",
    en: "platform and website",
  },
  summary: {
    nl: "Via Stay Close vinden mantelzorgers een bed bij een gastgezin in de buurt van het ziekenhuis.",
    en: "Stay Close helps carers find a room with a host family near the hospital.",
  },
  lead: {
    nl: "Als iemand die je graag ziet in het ziekenhuis ligt, wil je soms gewoon in de buurt blijven slapen. Samen met Statik en The Kind Kids werkte ik aan een plek waar mantelzorgers en gastgezinnen mekaar vinden.",
    en: "When someone you love is in hospital, sometimes you just want to stay close by overnight. I worked with Statik and The Kind Kids on a way for carers to find a spare room with a local family.",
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
      nl: "Statik en The Kind Kids",
      en: "Statik and The Kind Kids",
    },
  },
  cover: {
    image: home,
    shape: "wide",
    alt: {
      nl: "Een lange keukentafel en de titel ‘Een bed vlak bij het ziekenhuis.’ Daaronder kan je een bed zoeken of een kamer aanbieden.",
      en: "A long kitchen table under the heading ‘A bed near the hospital’, with options to find a bed or offer a room.",
    },
  },
  chapters: [
    {
      id: "what-it-is",
      title: {
        nl: "Op wandelafstand",
        en: "Within walking distance",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "Hoe ver is het van de voordeur van je gastgezin tot aan het ziekenhuis? Kies de campus waar je moet zijn en geef aan welke nachten je wil blijven. Bij elk gezin dat dan plaats heeft, zie je hoelang je onderweg bent.",
            en: "How long will it take to get from your host’s front door to the hospital? Choose the hospital campus and the nights you need. You’ll see the journey time for each family with a room available.",
          },
        },
        {
          kind: "shot",
          shot: {
            image: finder,
            shape: "wide",
            alt: {
              nl: "In het zoekveld staat Campus Gasthuisberg. Daaronder verschijnt ‘Er wonen gastgezinnen op wandelafstand.’",
              en: "The hospital search shows Campus Gasthuisberg and a message that host families live within walking distance.",
            },
            caption: {
              nl: "Van bij sommige gezinnen kan je te voet naar Gasthuisberg.",
              en: "Some hosts live a short walk from Gasthuisberg in Leuven.",
            },
          },
        },
      ],
    },
    {
      id: "request-to-stay",
      title: {
        nl: "Eerst even kennismaken",
        en: "Getting to know your hosts",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "Bij je aanvraag kan je een berichtje sturen. Misschien weet je nog niet hoe laat je ’s avonds aan de deur zal staan. Jij en het gastgezin kunnen dat eerst bespreken. Zodra het gezin toezegt, krijg je het adres en kan je je verblijf bevestigen en online betalen.",
            en: "You can send a note with your request. You might be unsure what time you’ll arrive in the evening, for instance. You and the family can talk that through first. Once they agree to host you, you get the address and can confirm and pay online.",
          },
        },
        {
          kind: "shot",
          shot: {
            image: steps,
            shape: "wide",
            alt: {
              nl: "Drie stappen op de startpagina. Je zoekt een slaapplek, maakt kennis met het gezin en gaat er logeren.",
              en: "Three steps on the homepage show how to find a room, meet the family and stay with them.",
            },
            caption: {
              nl: "Je kan dat in het Nederlands, Frans of Engels doen.",
              en: "Guests and hosts can use Dutch, French or English.",
            },
          },
        },
      ],
    },
    {
      id: "region-by-region",
      title: {
        nl: "Een kamer over?",
        en: "Have a spare room?",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "Als gastgezin wil je waarschijnlijk eerst weten of je dicht genoeg bij een ziekenhuis woont. Dat kan je met je adres nakijken nog voor je een account maakt.",
            en: "If you’re thinking of hosting, you’ll want to know whether you live close enough to a hospital. Enter your address to check before you create an account.",
          },
        },
        {
          kind: "shots",
          shots: [
            {
              image: phoneRegister,
              shape: "tall",
              alt: {
                nl: "Bij de registratie kan je kiezen voor ‘Ik zoek een slaapplek’ of ‘Ik wil gastgezin worden’.",
                en: "Two ways to sign up, as a guest looking for a bed or as a host family.",
              },
            },
            {
              image: phoneAddress,
              shape: "tall",
              alt: {
                nl: "Een zoekveld waarin je als gastgezin je adres kan opzoeken.",
                en: "An address field for checking how close you live to a hospital.",
              },
            },
          ],
        },
        {
          kind: "shot",
          shot: {
            image: regions,
            shape: "wide",
            alt: {
              nl: "Rond Gent, Antwerpen en Leuven staan groepjes lichtpuntjes op een donkerblauwe kaart.",
              en: "Clusters of lights around Ghent, Antwerp and Leuven on a dark blue map.",
            },
            caption: {
              nl: "De lichtjes tonen in welke regio’s Stay Close actief is. De adressen van de gezinnen blijven privé.",
              en: "The lights show the regions where Stay Close is active. The families’ addresses stay private.",
            },
          },
        },
      ],
    },
  ],
};

export default study;
