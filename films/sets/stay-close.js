import { display, film, image, mix, phone, picture, span } from "../engine.js";

// One long pull back. It starts at a kitchen table, leaves through the window,
// finds the house at dusk and ends high enough to see every lit house.
const seconds = 14;
const DOOR = { x: -5.18, y: -2.56, width: 2.03, height: 3.33 };

film({
  seconds,
  look: { shutter: 0.3, vignette: 0.35, grain: 0.01 },
  lamps: [
    { at: [-6, 5, 3], size: [3, 6], power: 1.6, color: 0x9fb8ff },
    { at: [5, 1, -5], size: [2, 5], power: 5, color: 0xffb066 },
    { at: [0, 8, 2], size: [8, 2], power: 1.2, color: 0xbcd0e8 },
  ],
  async build({ THREE, scene, view, lamp }) {
    const night = new THREE.Color(0x0b1036);
    const dusk = new THREE.Color(0x0f1416);
    scene.background = dusk.clone();

    const kitchen = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1344 / 2560),
      new THREE.MeshBasicMaterial({ map: await picture("stay/kitchen.png") }),
    );
    kitchen.position.z = -6;
    scene.add(kitchen);

    const house = new THREE.Mesh(
      new THREE.PlaneGeometry(25.6, 14.4),
      new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
          map: { value: await picture("stay/house.png") },
          door: {
            value: new THREE.Vector4(
              (DOOR.x + 12.8) / 25.6,
              (DOOR.y + 7.2) / 14.4,
              DOOR.width / 51.2,
              DOOR.height / 28.8,
            ),
          },
          open: { value: 1 },
          late: { value: 0 },
          alpha: { value: 1 },
        },
        vertexShader:
          "varying vec2 at; void main() { at = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
        fragmentShader: `
          uniform sampler2D map; uniform vec4 door; uniform float open, late, alpha; varying vec2 at;
          void main() {
            vec3 c = texture2D(map, at).rgb;
            // Night falls on the garden. The lamps inside stay on.
            float lit = smoothstep(.03, .16, c.r - c.b);
            vec3 dark = c * vec3(.05, .08, .24);
            c = mix(c, mix(dark, c * 1.5, lit), late);
            vec2 d = abs(at - door.xy) / door.zw;
            float hole = (1. - smoothstep(.96, 1., max(d.x, d.y))) * open;
            vec2 e = smoothstep(0., .3, at) * smoothstep(0., .3, 1. - at);
            gl_FragColor = vec4(c, (1. - hole) * mix(1., e.x * e.y, late) * alpha);
          }`,
      }),
    );
    house.position.set(-DOOR.x, -DOOR.y, 0);
    house.renderOrder = 1;
    scene.add(house);

    const screen = display(await image("f-st-home.png"), {
      bar: "#f7f2ea",
      ink: "#111",
    });
    const device = phone(screen.map, { glare: 0.9 });
    device.scale.setScalar(0.62);
    device.position.set(5.78, 2.52, 20.5);
    device.rotation.set(-0.03, -0.3, -0.05);
    device.traverse((part) => {
      part.renderOrder = 3;
    });
    scene.add(device);
    lamp({
      at: [2, 8, 30],
      to: [6, 1.5, 19],
      size: 2,
      power: 0.6,
      color: 0x9db4ff,
    });

    // The map as Stay Close draws it, with this house as one of the lights.
    const { lights, names } = await (
      await fetch("/in/stay/lights.json")
    ).json();
    const SCALE = 0.62;
    const home = lights.reduce((best, light) => {
      const [, x, y] = names.find(([name]) => name === "Leuven") ?? names[0];
      const far = ([a, b]) => Math.abs(Math.hypot(a - x, b - y) - 60);
      return far(light) < far(best) ? light : best;
    });
    const place = (x, y) => [(x - home[0]) * SCALE, (home[1] - y) * SCALE, 0];
    const glow = new OffscreenCanvas(256, 256);
    const pen = glow.getContext("2d");
    const halo = pen.createRadialGradient(128, 128, 0, 128, 128, 128);
    for (const [stop, alpha] of [
      [0, 1],
      [0.09, 1],
      [0.13, 0.42],
      [0.35, 0.1],
      [1, 0],
    ])
      halo.addColorStop(stop, `rgba(255,255,255,${alpha})`);
    pen.fillStyle = halo;
    pen.fillRect(0, 0, 256, 256);
    const map = new THREE.CanvasTexture(glow);
    const spots = lights.map((light, i) => {
      const spot = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1),
        new THREE.MeshBasicMaterial({
          map,
          color: new THREE.Color(0xffd98a).multiplyScalar(1.7),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          depthTest: false,
        }),
      );
      spot.position.set(...place(light[0], light[1]));
      spot.renderOrder = 2;
      scene.add(spot);
      return {
        spot,
        size: light[2] * SCALE * 7,
        late: light === home ? 0 : 0.15 + ((i * 0.618) % 1) * 0.85,
        home: light === home,
      };
    });
    const font = new FontFace("Gilda", "url(/in/stay/gilda.woff2)");
    document.fonts.add(await font.load());
    const labels = names.map(([name, x, y]) => {
      const canvas = new OffscreenCanvas(1024, 256);
      const ink = canvas.getContext("2d");
      ink.font = "150px Gilda";
      ink.textAlign = "center";
      ink.fillStyle = "#fff6d8";
      ink.fillText(name, 512, 170);
      const label = new THREE.Mesh(
        new THREE.PlaneGeometry(160 * SCALE, 40 * SCALE),
        new THREE.MeshBasicMaterial({
          map: new THREE.CanvasTexture(canvas),
          transparent: true,
          depthWrite: false,
          depthTest: false,
        }),
      );
      label.material.map.colorSpace = THREE.SRGBColorSpace;
      label.position.set(...place(x, y - 6));
      label.renderOrder = 4;
      scene.add(label);
      return label;
    });
    const xs = names.map((n) => n[1]);
    const ys = names.map((n) => n[2]);
    const centre = place(
      (Math.min(...xs) + Math.max(...xs)) / 2,
      (Math.min(...ys) + Math.max(...ys)) / 2 + 6,
    );

    // Distance from the window, as powers so that every step feels the same.
    const height = (t) => {
      const back = span(t, 1.1, 5.4);
      const away = span(t, 8.3, 11.3);
      const home2 = span(t, 12.3, 14);
      const inside = 0.03 * Math.min(1, t / 2);
      return (
        (inside +
          back * 1 +
          0.02 * Math.min(1, Math.max(0, (t - 5) / 4)) +
          away * 1.1) *
        (1 - home2)
      );
    };

    return {
      prepare(t) {
        screen.show(1050 * span(t, 6.3, 7.8));
      },
      update(t) {
        const h = height(t);
        // 0 is the kitchen, 1 the house, 2 the map.
        const z =
          h < 1.05
            ? -6 + 5.4 * (29.6 / 5.4) ** (h / 1.05)
            : 23.6 * (610 / 23.6) ** ((h - 1.05) / 1.1);
        // Inside, the room holds still while the doorway closes in around it.
        const room =
          mix(1.17, 1.06, Math.min(1, Math.max(0, (z + 0.6) / 6.8))) *
          (6 + Math.min(z, 6.2));
        kitchen.scale.set(room, room, 1);
        const [out, up] = [span(h, 0.45, 1), span(h, 1.25, 2.1)];
        const x = mix(mix(0, -DOOR.x, out), centre[0], up);
        const y = mix(mix(0, -DOOR.y, out), centre[1], up);
        view.fov = 30;
        view.from.set(x, y, z);
        view.to.set(x, y, z - 10);
        const close = span(t, 4.9, 5.9) * (1 - span(h, 1.08, 1.25));
        view.focus = mix(
          z + 6 - 5.9 * span(h, 0.5, 0.8),
          z - device.position.z,
          close,
        );
        view.aperture = mix(0.008, 0.01, close) * (1 - up);
        const late = span(t, 5.6, 8.6) * (1 - span(t, 12.9, 13.7));
        house.material.uniforms.late.value = late;
        house.material.uniforms.open.value = 1 - span(h, 0.72, 0.98);
        house.material.uniforms.alpha.value = 1 - span(h, 1.16, 1.5);
        kitchen.visible = h < 1;
        device.visible = t > 3 && t < 9;
        device.position.y = 2.52 - 2.2 * span(t, 7.9, 8.9);
        scene.background
          .copy(dusk)
          .lerp(night, late)
          .multiplyScalar(h < 0.5 ? 0.5 : 1);
        for (const { spot, size, late: when, home: ours } of spots) {
          const on = ours
            ? span(h, 1.14, 1.45)
            : span(h, 1.35 + when * 0.55, 1.55 + when * 0.6);
          spot.visible = on > 0;
          spot.material.opacity = on;
          spot.scale.setScalar(size * (ours ? 1.25 : 1) * mix(0.5, 1, on));
        }
        for (const label of labels) label.material.opacity = span(h, 1.95, 2.2);
      },
    };
  },
});
