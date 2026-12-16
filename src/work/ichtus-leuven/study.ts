import type { Study } from "../types";
import calendar from "./calendar.webp";
import home from "./home.webp";
import phoneActivity from "./phone-activity.webp";
import phoneCalendar from "./phone-calendar.webp";
import phoneFaq from "./phone-faq.webp";
import phoneHome from "./phone-home.webp";

const study: Study = {
  slug: "ichtus-leuven",
  name: "Ichtus Leuven",
  url: "https://ichtusleuven.be",
  address: "ichtusleuven.be",
  year: "2026",
  kind: {
    nl: "website",
    en: "website",
  },
  summary: {
    nl: "Voor wie voor het eerst naar Ichtus komt, en voor wie gewoon wil weten waar de groep woensdag afspreekt.",
    en: "Meet the students at Ichtus Leuven and find out what’s happening this Wednesday.",
  },
  lead: {
    nl: "‘Kan ik alleen komen?’ Dat wil je liefst weten voor je aan de deur staat. Op de site van Ichtus Leuven staat het antwoord al open als je bij de vragen over je eerste avond komt.",
    en: "‘Can I come on my own?’ It’s the sort of thing you’d like to know before you get to the door. On the Ichtus Leuven site that answer is already open when you reach the questions about your first evening.",
  },
  facts: {
    client: {
      nl: "Ichtus Leuven, christelijke studentenvereniging",
      en: "Ichtus Leuven, a Christian student association",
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
      nl: "Onder de handgetekende titel ‘Door en voor studenten.’ zitten studenten samen in het gras.",
      en: "A photograph of students sitting on the grass below a hand-lettered heading, ‘By students, for students’.",
    },
  },
  chapters: [
    {
      id: "first-visit",
      title: {
        nl: "De eerste woensdag",
        en: "Your first Wednesday",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "Ichtus is een christelijke studentenvereniging in Leuven. Op de startpagina zie je wie er op woensdag samenkomt en wat er de komende weken te doen is. ‘Moet ik christen zijn om te komen?’ is een van de vragen die de studenten er zelf beantwoorden.",
            en: "Ichtus is a Christian student group in Leuven. The homepage introduces the people who meet on Wednesdays and shows what’s coming up. You can also find out whether you need to be a Christian to join in.",
          },
        },
        {
          kind: "shots",
          shots: [
            {
              image: phoneHome,
              shape: "tall",
              alt: {
                nl: "De startpagina op een gsm met het wapenschild, de titel en een foto van de groep.",
                en: "The crest, heading and group photo on a phone.",
              },
              caption: {
                nl: "Je kan de hele site ook in het Engels lezen.",
                en: "There’s an English version of every page.",
              },
            },
            {
              image: phoneFaq,
              shape: "tall",
              alt: {
                nl: "‘Kan ik alleen komen?’ staat open. Daaronder staan nog drie vragen.",
                en: "The answer to ‘Can I come on my own?’ is visible above three more questions.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "the-calendar",
      title: {
        nl: "Kring of met iedereen?",
        en: "A small group or everyone?",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "Soms komt heel Ichtus samen, soms spreek je af met een kleinere groep, je kring. In de maandkalender hebben de gezamenlijke avonden een lichtblauw vak. Rond een kringavond staat alleen een lijntje.",
            en: "Some Wednesdays the whole group meets. On others you get together with a smaller group called a <em>kring</em>. The monthly calendar shows whole-group evenings in pale blue and small groups in outline.",
          },
        },
        {
          kind: "shot",
          shot: {
            image: calendar,
            shape: "wide",
            alt: {
              nl: "De kalender van oktober 2026 met twee omlijnde kringavonden tussen de gekleurde activiteiten.",
              en: "The October 2026 calendar with two outlined small-group evenings among the coloured events.",
            },
            caption: {
              nl: "In oktober zie je de twee kringavonden zo staan.",
              en: "The two small-group evenings in October.",
            },
          },
        },
      ],
    },
    {
      id: "on-the-way",
      title: {
        nl: "Op weg naar de startavond",
        en: "On your way there",
      },
      blocks: [
        {
          kind: "text",
          text: {
            nl: "Op een gsm is er in zo’n vakje amper plaats voor de naam van een activiteit. Daarom zie je de avonden daar onder elkaar. Tik op de startactiviteit en je krijgt het uur, een kaartje van Leuven en een knop om de afspraak in je agenda te zetten.",
            en: "On a phone, an event name barely fits in a calendar square. I gave each event a line of its own. Tap the opening event for the time, a map of Leuven and a button to add it to your calendar.",
          },
        },
        {
          kind: "shots",
          shots: [
            {
              image: phoneCalendar,
              shape: "tall",
              alt: {
                nl: "De kalender op een gsm met per dag het uur en de volledige naam van de activiteit.",
                en: "A list of dates with space for the time and full name of each event.",
              },
            },
            {
              image: phoneActivity,
              shape: "tall",
              alt: {
                nl: "De startactiviteit met datum, uitleg en een kaart van Leuven.",
                en: "The opening event with the date, a short introduction and a map of Leuven.",
              },
            },
          ],
        },
      ],
    },
  ],
};

export default study;
