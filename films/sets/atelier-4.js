import { ease, film, mix, picture, span } from "../engine.js";

// The mark of Atelier 4 is four squares, and so is its homepage. Here they are
// four blocks. Each quarter turn brings the next city up.
const cities = [
  ["home", 0x1e1a1d],
  ["gent", 0x1e4a3a],
  ["antwerpen", 0xb3321c],
  ["leuven", 0x2236c9],
  ["brussel", 0x5a2346],
  ["mechelen", 0x00675e],
];
const HOLD = 2;
const TURN = 1.05;
const seconds = cities.length * HOLD;

film({
  seconds,
  look: { shutter: 0.3, vignette: 0.12, grain: 0.006 },
  lamps: [
    { at: [-6, 7, 5], size: [6, 4], power: 5 },
    { at: [8, 1, 4], size: [3, 7], power: 1.4 },
    { at: [0, 0, 12], size: [30, 30], power: 0.32 },
  ],
  async build({ THREE, scene, view, lamp, width, height }) {
    const [w, h, gap] = [1.561, 1, 0.07];
    const maps = await Promise.all(
      cities.map(([name]) =>
        Promise.all(
          [0, 1, 2, 3].map((i) => picture(`atelier/${name}-${i}.png`)),
        ),
      ),
    );
    const wall = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 30),
      new THREE.MeshStandardMaterial({
        color: 0xf1f1ee,
        roughness: 0.9,
        envMapIntensity: 0.6,
      }),
    );
    wall.position.z = -0.52;
    wall.receiveShadow = true;
    scene.add(wall);

    const turn = (t, i) => {
      // How many quarter turns block i has made at this moment.
      const late = [0.12, 0, 0.3, 0.18][i];
      let done = 0;
      for (let n = 0; n < cities.length; n++)
        done += ease((t - (n + 1) * HOLD + TURN - late) / (TURN - 0.12));
      return done;
    };
    const blocks = [0, 1, 2, 3].map((i) => {
      const paper = () =>
        new THREE.MeshPhysicalMaterial({
          roughness: 0.85,
          envMapIntensity: 0.35,
          specularIntensity: 0.35,
        });
      // Box sides in order: right, left, top, bottom, front, back.
      const sides = Array.from({ length: 6 }, paper);
      const block = new THREE.Mesh(new THREE.BoxGeometry(w, h, h), sides);
      block.position.set(
        i % 2 ? (w + gap) / 2 : -(w + gap) / 2,
        i < 2 ? (h + gap) / 2 : -(h + gap) / 2,
        0,
      );
      block.castShadow = block.receiveShadow = true;
      scene.add(block);
      return { block, sides, front: [sides[4], sides[2], sides[5], sides[3]] };
    });
    // The back of a box is upside down after half a turn, so its picture is too.
    const flipped = maps.map((set) =>
      set.map((map) => {
        const copy = map.clone();
        copy.center.set(0.5, 0.5);
        copy.rotation = Math.PI;
        return copy;
      }),
    );

    lamp({ at: [-5, 7.5, 9], size: 1.5, power: 2.35, reach: 4 });
    lamp({ at: [2, 3, 9], size: 9, power: 1.15, reach: 4 });

    return {
      update(t) {
        for (const [i, { block, sides, front }] of blocks.entries()) {
          const turns = turn(t, i);
          block.rotation.x = (turns * Math.PI) / 2;
          const near = Math.round(turns);
          for (let n = near - 1; n <= near + 2; n++) {
            const slot = ((n % 4) + 4) % 4;
            const city = ((n % cities.length) + cities.length) % cities.length;
            front[slot].map = (slot === 2 ? flipped : maps)[city][i];
          }
          const from = Math.floor(turns);
          const color = new THREE.Color(cities[from % cities.length][1]).lerp(
            new THREE.Color(cities[(from + 1) % cities.length][1]),
            turns - from,
          );
          sides[0].color.copy(color);
          sides[1].color.copy(color);
        }
        // From close to the 4, back until the whole mark is in view, and home.
        const out = span(t, -0.2, 2) - span(t, seconds - 2.3, seconds + 0.1);
        const sway = Math.sin(((t - 1.2) / seconds) * Math.PI * 2);
        view.fov = 26;
        view.to.set(mix(0.72, 0, out), mix(0.4, -0.02, out), 0.3);
        view.from.set(
          mix(-0.9, 1.15 * sway, out),
          mix(1.35, 0.62 - 0.3 * sway, out),
          // On a phone the camera stands back, so all four blocks fit.
          mix(3.5, width < height ? 10.4 : 5.6, out),
        );
        view.focus = view.from.distanceTo(view.to) - 0.2;
        view.aperture = mix(0.014, 0.006, out);
      },
    };
  },
});
