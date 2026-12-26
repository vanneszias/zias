import type { Study } from "../types";

const study: Study = {
  slug: "ichtus-leuven",
  name: "Ichtus Leuven",
  url: "https://ichtusleuven.be",
  address: "ichtusleuven.be",
  year: "2026",
  kind: { nl: "website", en: "website" },
  made: {
    nl: "de site van een groep studenten,",
    en: "the website of a group of students,",
  },
  summary: {
    nl: "Website voor een christelijke studentenvereniging, gemaakt voor studenten die er nog niemand kennen.",
    en: "Website for a Christian student association, made for students who don’t know anyone there yet.",
  },
  lead: {
    nl: "Ichtus is een christelijke studentenvereniging in Leuven, die in 1972 begon met een klein groepje. Elke woensdagavond komen studenten er samen om te eten, te praten en de Bijbel te lezen. Ik ontwierp en bouwde hun website.",
    en: "Ichtus is a Christian student association in Leuven that began with a small group in 1972. Every Wednesday evening, students meet to eat, talk and read the Bible. I designed and built their website.",
  },
  facts: {
    client: {
      nl: "Ichtus Leuven, christelijke studentenvereniging",
      en: "Ichtus Leuven, a Christian student association",
    },
    role: { nl: "Ontwerp en ontwikkeling", en: "Design and development" },
  },
  ground: "#b4d6ec",
  film: {
    nl: "Een lange lichtblauwe tafel in de zon, vol foto’s van studenten in de tuin, de keuken en het park. Ertussen liggen twee telefoons met de site.",
    en: "A long pale blue table in the sun, covered in photos of students in the garden, the kitchen and the park. Two phones showing the site lie among them.",
  },
  chapters: [
    {
      id: "first-visit",
      title: {
        nl: "Voor wie er nog niemand kent",
        en: "For students who don’t know anyone yet",
      },
      beside: "try",
      text: [
        {
          nl: "Als je net in Leuven studeert, is het een hele stap om alleen naar een groep te gaan die mekaar al kent. Voor die student heb ik de site gemaakt.",
          en: "If you’ve just started studying in Leuven, it’s a big step to go on your own to a group where everyone already knows each other. I made the site for that student.",
        },
        {
          nl: "Daarom geeft ze antwoord op de vragen die je vooraf hebt. ‘Kan ik alleen komen?’ is de eerste, en het antwoord staat al open: ja, en als je op voorhand een berichtje stuurt, is er iemand die je opvangt. Dit zijn de vragen zoals ze op de site staan.",
          en: "So it answers the questions you’d have beforehand. ‘Can I come on my own?’ is the first, and its answer is already open: yes, and if you send a message in advance, someone will be there to meet you. These are the questions as they appear on the site.",
        },
      ],
    },
    {
      id: "one-table",
      title: {
        nl: "Foto’s van de studenten zelf",
        en: "Photos of the students themselves",
      },
      text: [
        {
          nl: "Op de foto’s zie je de studenten van Ichtus, in de keuken, in de tuin en tijdens een avond met muziek. Zo weet je hoe het eraan toegaat voor je er een eerste keer naartoe gaat.",
          en: "The photos show the students of Ichtus, in the kitchen, in the garden and during an evening of music. That way you know what it’s like before you go for the first time.",
        },
        {
          nl: "De vormgeving past daarbij. De titels zien eruit alsof ze met een dikke stift geschreven zijn, en de foto’s liggen een beetje scheef, zoals afdrukken op een tafel.",
          en: "The design goes with that. The headings look as if they were written with a thick marker, and the photos sit slightly crooked, like prints on a table.",
        },
      ],
      blocks: [
        {
          kind: "shot",
          bleed: true,
          shot: {
            image: "worship",
            alt: {
              nl: "Studenten zingen samen in een donkere zaal, enkelen met hun handen in de lucht.",
              en: "Students singing together in a dark room, some with their hands in the air.",
            },
          },
        },
        {
          kind: "row",
          shots: [
            {
              image: "table",
              alt: {
                nl: "Een tiental studenten eet samen aan een lange tafel in een groene tuin.",
                en: "About ten students eating together at a long table in a green garden.",
              },
            },
            {
              image: "kitchen",
              alt: {
                nl: "Studenten praten bij het raam in de keuken.",
                en: "Students talking by the kitchen window.",
              },
            },
            {
              image: "garden",
              alt: {
                nl: "Vier studenten praten na bij de tuintafel.",
                en: "Four students chatting beside the garden table.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "the-calendar",
      title: {
        nl: "Een kalender die zichzelf bijwerkt",
        en: "A calendar that keeps itself up to date",
      },
      beside: [
        {
          image: "calendar",
          alt: {
            nl: "De kalender van december 2026, met een andere kleur voor een kringavond, een worshipavond en een algemene vergadering.",
            en: "The calendar for December 2026, with a different colour for a small-group evening, a worship night and a general meeting.",
          },
        },
      ],
      text: [
        {
          nl: "Niet elke woensdag is dezelfde. De ene week eet je met een vaste groep bij iemand op kot en lees je samen een stuk uit de Bijbel. Dat heet je kring. De andere week komt iedereen samen, bijvoorbeeld voor een spreker of een avond bowlen.",
          en: "Not every Wednesday is the same. One week you eat with a fixed group in someone’s student room and read a passage from the Bible together. That group is called your <em>kring</em>. The next week everyone meets, for a speaker or a night of bowling, for example.",
        },
        {
          nl: "In de kalender heeft elke soort avond een eigen kleur. De studenten zetten hun activiteiten in Google Agenda, en de site neemt ze automatisch over.",
          en: "In the calendar, each kind of evening has its own colour. The students add their events to Google Calendar, and the site picks them up automatically.",
        },
      ],
    },
  ],
};

export default study;
