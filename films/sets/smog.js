import {
  display,
  film,
  image,
  mix,
  phone,
  plate,
  sheet,
  span,
} from "../engine.js";

// A wall of signs, each with its own word, and a phone in front of it showing
// one of them. The numbers are the last frame before a clip's end card.
const clips = {
  kat: 146,
  koe: 161,
  olifant: 153,
  konijn: 122,
  vogel: 168,
  vis: 136,
  aap: 133,
  huis: 151,
  boom: 162,
  zon: 130,
  paraplu: 143,
  boek: 159,
  autobus: 153,
  fiets: 157,
  papa: 104,
  vriend: 138,
  knuffel: 160,
  helpen: 138,
  lachen: 153,
  blij: 133,
  goed: 116,
  eten: 122,
  drinken: 176,
  slapen: 103,
  spelen: 143,
  dansen: 150,
  praten: 151,
  luisteren: 145,
};
const columns = [
  ["kat", "huis", "eten", "vriend"],
  ["paraplu", "koe", "lachen", "boek"],
  ["spelen", "vogel", "zon", "helpen"],
  ["aap", "drinken", "papa", "boom"],
  ["praten", "olifant", "autobus", "blij"],
  ["konijn", "knuffel", "slapen", "fiets"],
  ["goed", "luisteren", "vis", "dansen"],
];
const seconds = 14;
const [WIDTH, HEIGHT, GAP] = [1.5, 2, 0.16];
const LOOP = 4 * (HEIGHT + GAP);

film({
  seconds,
  look: { shutter: 0.3, vignette: 0.35, grain: 0.008 },
  lamps: [
    { at: [-7, 6, 5], size: [5, 6], power: 4 },
    { at: [7, 2, 3], size: [1.5, 9], power: 6 },
    { at: [0, 0, 14], size: [30, 30], power: 0.15, color: 0x9fe0cf },
  ],
  async build({ THREE, scene, view, lamp }) {
    const wall = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 40),
      new THREE.MeshStandardMaterial({
        color: 0x05443c,
        roughness: 0.95,
        envMapIntensity: 0.4,
      }),
    );
    wall.position.z = -0.5;
    wall.receiveShadow = true;
    scene.add(wall);

    const cards = [];
    const face = plate(WIDTH, HEIGHT, 0.09);
    for (const [c, names] of columns.entries())
      for (const [r, name] of names.entries()) {
        const surface = sheet(810, 1080);
        const material = new THREE.MeshStandardMaterial({
          map: surface.map,
          roughness: 1,
          envMapIntensity: 0.1,
        });
        const copies = [0, 1].map(() => {
          const card = new THREE.Mesh(face, material);
          card.castShadow = card.receiveShadow = true;
          scene.add(card);
          return card;
        });
        cards.push({
          c,
          r,
          name,
          surface,
          copies,
          start: ((c * 5 + r * 3) % 8) * 0.75,
        });
      }

    const page = await image("sm-vlinder.png");
    const canvas = new OffscreenCanvas(1170, 2382);
    const pen = canvas.getContext("2d");
    const screen = display(canvas, { bar: "#eaf4ec", ink: "#0b5c4c" });
    const device = phone(screen.map, { glare: 0.8 });
    device.traverse((part) => {
      part.castShadow = true;
    });
    device.scale.setScalar(1.5);
    scene.add(device);

    lamp({ at: [-6, 9, 9], size: 2.2, power: 2.6, color: 0xfff4e6, reach: 9 });
    lamp({ at: [1, 2, 10], size: 9, power: 1.2, color: 0xd8fff2, reach: 9 });

    const grab = async (name, frame) => {
      const file = await fetch(
        `/in/signs/${name}/${String(frame).padStart(3, "0")}.jpg`,
      );
      return createImageBitmap(await file.blob());
    };
    // Every clip fits twice in the film. It rests for what is left.
    const frameAt = (t, start, end, every) =>
      Math.min(
        end - 4,
        1 + Math.floor(((((t + start) % every) + every) % every) * 25),
      );

    return {
      async prepare(t) {
        await Promise.all([
          ...cards.map(async ({ name, surface, start }) => {
            const frame = await grab(
              name,
              frameAt(t, start, clips[name], seconds / 2),
            );
            surface.pen.drawImage(frame, 0, 0, 810, 1080);
            surface.map.needsUpdate = true;
          }),
          (async () => {
            const frame = await grab("vlinder", frameAt(t, 9.5, 204, seconds));
            pen.drawImage(page, 0, 0);
            pen.save();
            pen.beginPath();
            pen.roundRect(51, 726, 1068, 1426, 42);
            pen.clip();
            // The strip under the older clips stays out of the picture.
            pen.drawImage(
              frame,
              0,
              0,
              frame.width,
              frame.height * 0.93,
              0,
              726,
              1170,
              1426,
            );
            pen.restore();
            screen.show(0);
          })(),
        ]);
      },
      update(t) {
        for (const { c, r, copies } of cards) {
          const way = c % 2 ? -1 : 1;
          const y =
            (((r * (HEIGHT + GAP) + (way * LOOP * t) / seconds + c * 0.9) %
              LOOP) +
              LOOP) %
            LOOP;
          for (const [n, card] of copies.entries())
            card.position.set(
              (c - 3) * (WIDTH + GAP),
              y - LOOP / 2 - n * LOOP + (y < LOOP / 2 ? LOOP : 0) * n * 2,
              0,
            );
        }
        const swing = Math.sin((t / seconds) * Math.PI * 2);
        const near = span(t, 0, 4.4) - span(t, 7.6, seconds);
        device.position.set(0.1, -0.05 + 0.03 * swing, 1.7);
        device.rotation.set(-0.04, mix(-0.42, 0.28, (swing + 1) / 2), 0.05);
        view.fov = 30;
        view.roll = mix(0.2, 0.13, near);
        view.to.set(mix(0.1, 0.05, near), 0, mix(1.7, 0.6, near));
        view.from.set(
          mix(1.5, -0.7, near),
          mix(-0.3, 0.2, near),
          mix(7, 10.4, near),
        );
        view.focus = view.from.distanceTo(device.position);
        view.aperture = 0.016;
      },
    };
  },
});
