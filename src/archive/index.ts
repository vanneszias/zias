import type { Text } from "../work/types";

/** One thing on the archive page: a photo or a design, as `<image>.webp` here. */
export interface Piece {
  image: string;
  /** What is in it, for people who can't see it. */
  alt: Text;
  note?: Note;
}

/**
 * Something written next to a photo in white pencil. The photo is 1000 wide,
 * whatever its size on the screen, and drawings may leave it.
 */
export interface Note {
  text: Text;
  /** Where the text starts, on wide screens. On a phone it goes underneath. */
  at: [x: number, y: number];
  /** From the text to the photo, as an SVG path. Only on wide screens. */
  arrow: string;
  /** Drawn on the photo itself, on every screen. */
  mark?: string;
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
      note: {
        text: {
          nl: "één bootje,\nhelemaal alleen",
          en: "one small boat,\nall on its own",
        },
        at: [1095, 165],
        arrow:
          "M1080 235C1035 246 990 288 951 350M957 312C955 325 953 338 950 352C962 345 974 338 987 333",
        mark: "M914 340C884 338 866 362 870 388C874 416 902 430 926 422C952 412 960 384 948 360C938 342 916 334 894 346",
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
      note: {
        text: {
          nl: "en achteraan\neen reuzenrad",
          en: "and a big wheel\nat the back",
        },
        at: [1095, 110],
        arrow:
          "M1075 165C930 100 760 112 628 194M668 150C655 165 642 180 627 195C647 194 668 194 688 198",
        mark: "M470 130C400 124 345 180 350 245C356 315 420 350 485 340C560 330 620 285 608 215C596 150 520 110 425 146",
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
      note: {
        text: { nl: "stevig\nvasthouden", en: "hold on tight" },
        at: [-505, 215],
        arrow:
          "M-190 235C-20 60 370 20 588 116M548 80C562 92 576 105 591 118C572 122 553 126 534 128",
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
      note: {
        text: { nl: "bezet", en: "occupied" },
        at: [400, 735],
        arrow:
          "M375 785C330 782 304 752 298 700M270 729C280 718 289 708 298 697C307 708 316 719 327 728",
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
      note: {
        text: { nl: "mensen, voor de schaal", en: "people, for scale" },
        at: [330, 735],
        arrow:
          "M308 782C190 730 118 520 138 346M112 380C121 368 130 356 139 343C149 354 160 365 172 374",
        mark: "M150 248C90 246 42 262 44 290C46 318 110 326 160 324C220 322 262 312 260 284C258 256 200 244 128 254",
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
      note: {
        text: { nl: "deze hier", en: "this one" },
        at: [10, 735],
        arrow: "M345 792C352 800 358 809 363 818C376 790 392 765 412 742",
        mark: "M-22 -20C300 -28 700 -22 1022 -24C1030 200 1018 450 1024 690C700 698 300 686 -24 694C-16 450 -30 200 -18 -30",
      },
    },
    {
      image: "pony",
      alt: {
        nl: "Een bruin met witte pony steekt zijn neus in de lens.",
        en: "A brown and white pony with its nose in the lens.",
      },
      note: {
        text: { nl: "dag jij", en: "hello you" },
        at: [630, 735],
        arrow:
          "M605 785C560 782 534 752 528 700M500 729C510 718 519 708 528 697C537 708 546 719 557 728",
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
      note: {
        text: { nl: "wasdag", en: "laundry day" },
        at: [570, 695],
        arrow:
          "M552 728C506 708 500 600 493 472M470 503C478 492 486 481 493 469C503 479 513 488 524 496",
      },
    },
  ],
];
