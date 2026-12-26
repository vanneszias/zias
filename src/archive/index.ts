import type { Text } from "../work/types";

/** One thing on the archive page: a photo or a design, as `<image>.webp` here. */
export interface Piece {
  image: string;
  /** What is in it, for people who can't see it. */
  alt: Text;
}

/** The page from top to bottom. What shares a row gets the same height. */
export const archive: Piece[][] = [
  [
    {
      image: "porto-haze",
      alt: {
        nl: "Rook en laag zonlicht boven de daken van Porto, met boten langs de oever.",
        en: "Smoke and low sun over the roofs of Porto, with boats along the bank.",
      },
    },
  ],
  [
    {
      image: "porto-quay",
      alt: {
        nl: "De kade van Porto van bovenaf, met lange schaduwen van wandelaars.",
        en: "The quay in Porto from above, with the long shadows of people walking.",
      },
    },
    {
      image: "porto-boats",
      alt: {
        nl: "Drie houten boten op de rivier, gezien over de daken.",
        en: "Three wooden boats on the river, seen over the rooftops.",
      },
    },
  ],
  [
    {
      image: "porto-street",
      alt: {
        nl: "Mensen lopen tussen terrassen naar een brug in de verte.",
        en: "People walking between café terraces towards a bridge in the distance.",
      },
    },
    {
      image: "porto-man",
      alt: {
        nl: "Een man in het zwart wandelt met zijn hand op zijn rug door de rook.",
        en: "A man in black walking through smoke with one hand behind his back.",
      },
    },
  ],
  [
    {
      image: "porto-dusk",
      alt: {
        nl: "Mensen zitten in het gras en kijken uit over de rivier bij zonsondergang.",
        en: "People sitting on the grass, looking out over the river at sunset.",
      },
    },
    {
      image: "selfie",
      alt: {
        nl: "Vrienden nemen een selfie aan het water, dat oranje kleurt van de avondzon.",
        en: "Friends taking a selfie by the water, orange with evening light.",
      },
    },
  ],
  [
    {
      image: "chestnuts",
      alt: {
        nl: "Een kraam vol stoom in de nacht, met een verlicht reuzenrad erachter.",
        en: "A stall full of steam at night, with a lit Ferris wheel behind it.",
      },
    },
  ],
  [
    {
      image: "balloon",
      alt: {
        nl: "Twee vrienden boven de daken van Lissabon, een van hen met een gele ballon.",
        en: "Two friends above the roofs of Lisbon, one of them with a yellow balloon.",
      },
    },
  ],
  [
    {
      image: "table",
      alt: {
        nl: "Een gedekte tafel bij kaarslicht.",
        en: "A table laid by candlelight.",
      },
    },
    {
      image: "candle",
      alt: {
        nl: "Een rode kaars in het donker, met lichtjes erachter.",
        en: "A red candle in the dark, with small lights behind it.",
      },
    },
  ],
  [
    {
      image: "bath-window",
      alt: {
        nl: "Hangplanten voor het raam van een badkamer, met planten in het bad.",
        en: "Hanging plants at a bathroom window, with more plants in the bath.",
      },
    },
    {
      image: "bath",
      alt: {
        nl: "Een bad vol grote planten, half in de zon.",
        en: "A bath full of large plants, half in the sun.",
      },
    },
  ],
  [
    {
      image: "bath-leaves",
      alt: {
        nl: "Grote bladeren tegen witte tegels.",
        en: "Large leaves against white tiles.",
      },
    },
    {
      image: "hanging-plants",
      alt: {
        nl: "Twee hangplanten en hun schaduw op de tegels.",
        en: "Two hanging plants and their shadow on the tiles.",
      },
    },
  ],
  [
    {
      image: "bay",
      alt: {
        nl: "Een kleine baai met helder water tussen rode rotsen.",
        en: "A small bay with clear water between red cliffs.",
      },
    },
  ],
  [
    {
      image: "cape",
      alt: {
        nl: "Een donkere klif in een diepblauwe zee.",
        en: "A dark cliff in a deep blue sea.",
      },
    },
    {
      image: "cliff",
      alt: {
        nl: "Mensen staan klein op de rand van een hoge klif, met een zeilboot in de verte.",
        en: "People standing small on the edge of a high cliff, a sailing boat far away.",
      },
    },
  ],
  [
    {
      image: "windows",
      alt: {
        nl: "Een houten kamer met grote ramen vol herfstbladeren.",
        en: "A wooden room with large windows full of autumn leaves.",
      },
    },
    {
      image: "book",
      alt: {
        nl: "Een man in een rode trui toont een boek aan iemand in een zetel.",
        en: "A man in a red jumper showing a book to someone in an armchair.",
      },
    },
  ],
  [
    {
      image: "cat",
      alt: {
        nl: "Een gestreepte kat ligt in de zon.",
        en: "A tabby cat lying in the sun.",
      },
    },
    {
      image: "pony",
      alt: {
        nl: "Een bruin met witte pony steekt zijn neus in de lens.",
        en: "A brown and white pony with its nose in the lens.",
      },
    },
  ],
  [
    {
      image: "tree",
      alt: {
        nl: "Een grote boom in het avondlicht, naast een beekje.",
        en: "A large tree in evening light, beside a stream.",
      },
    },
    {
      image: "washing",
      alt: {
        nl: "Was aan een lijn tussen twee houten palen, aan de rand van een bos.",
        en: "Washing on a line between two wooden poles, at the edge of a forest.",
      },
    },
  ],
  [
    {
      image: "camp-lights",
      alt: {
        nl: "Lichtslingers voor een donkere bosrand, vlak na zonsondergang.",
        en: "Strings of lights in front of a dark treeline, just after sunset.",
      },
    },
    {
      image: "camp-pallet",
      alt: {
        nl: "Lichtjes rond een pallet en een paal in het donker.",
        en: "Small lights around a pallet and a pole in the dark.",
      },
    },
  ],
];
