import { display, film, image, phone } from "../engine.js";

// Phones on a project's own colour, for the pictures between the paragraphs.
const scenes = {
  "atelier-form": {
    ground: 0xff48b0,
    phones: [
      {
        screen: "p-at-leuven.png",
        bar: "#fafbfb",
        ink: "#1e1a1d",
        at: [-1.32, 0.12, 0.5],
        turn: [-0.1, 0.32, 0.1],
      },
      {
        screen: "f-at-form.png",
        scroll: 1150,
        bar: "#fafbfb",
        ink: "#1e1a1d",
        at: [0, -0.1, 0.95],
        turn: [-0.05, 0.02, -0.03],
      },
      {
        screen: "p-at-home.png",
        bar: "#fafbfb",
        ink: "#1e1a1d",
        at: [1.36, 0.08, 0.45],
        turn: [-0.1, -0.34, -0.1],
      },
    ],
  },
};
const { ground, warm, phones } =
  scenes[new URLSearchParams(location.search).get("scene")];

film({
  seconds: 1,
  look: { shutter: 0, vignette: 0.35, grain: 0.006 },
  lamps: [
    {
      at: [-6, 5, 4],
      size: [3, 6],
      power: 6,
      color: warm ? 0xffd7a0 : 0xffffff,
    },
    { at: [7, 0, 3], size: [1.5, 9], power: 5 },
    { at: [0, 0, 14], size: [30, 30], power: 0.25 },
  ],
  async build({ THREE, scene, view, lamp }) {
    const wall = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 30),
      new THREE.MeshStandardMaterial({
        color: ground,
        roughness: 1,
        envMapIntensity: 0.3,
      }),
    );
    wall.receiveShadow = true;
    scene.add(wall);
    for (const {
      screen,
      clip,
      scroll = 0,
      bar,
      ink,
      at,
      turn,
      scale = 1,
    } of phones) {
      const page = await image(screen);
      const canvas = new OffscreenCanvas(page.width, page.height);
      const pen = canvas.getContext("2d");
      pen.drawImage(page, 0, 0);
      if (clip) {
        pen.beginPath();
        pen.roundRect(51, 726, 1068, 1426, 42);
        pen.clip();
        pen.drawImage(await image(clip), 51, 726, 1068, 1426);
      }
      const surface = display(canvas, { bar, ink });
      surface.show(scroll);
      const device = phone(surface.map, { glare: 0.6 });
      device.position.set(...at);
      device.rotation.set(...turn);
      device.scale.setScalar(scale);
      scene.add(device);
    }
    lamp({
      at: [-4, 6, 7],
      size: 1.1,
      power: warm ? 2.6 : 2.3,
      color: warm ? 0xffd9a8 : 0xfff8ee,
      reach: 4,
    });
    lamp({ at: [2, 2, 9], size: 7, power: 1.1, reach: 4 });
    return {
      update() {
        view.fov = 24;
        view.from.set(0.15, -0.35, 6.75);
        view.to.set(0, 0, 0.5);
        view.focus = 6;
        view.aperture = 0.008;
      },
    };
  },
});
