import { display, film, image, phone, picture, span } from "../engine.js";

// Ichtus eats together every Wednesday, so its film is one long table outside.
// The table repeats after `LENGTH`, which makes the film loop.
const LENGTH = 15.6;
const seconds = 13;

film({
  seconds,
  look: { shutter: 0.3, vignette: 0.3, grain: 0.008 },
  lamps: [
    { at: [-5, 8, -4], size: [5, 3], power: 5, color: 0xfff1dc },
    { at: [0, 10, 0], size: [30, 30], power: 0.35, color: 0xcfe4ff },
  ],
  async build({ THREE, scene, view, lamp }) {
    const cloth = new OffscreenCanvas(1024, 1024);
    const pen = cloth.getContext("2d");
    pen.fillStyle = "#808080";
    pen.fillRect(0, 0, 1024, 1024);
    let seed = 7;
    const chance = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < 1024; i += 2) {
      const [a, b] = [chance(), chance()];
      pen.fillStyle = `rgba(${a > 0.5 ? "255,255,255" : "0,0,0"},${0.1 + 0.25 * chance()})`;
      pen.fillRect(i, 0, 1, 1024);
      pen.fillStyle = `rgba(${b > 0.5 ? "255,255,255" : "0,0,0"},${0.1 + 0.25 * chance()})`;
      pen.fillRect(0, i, 1024, 1);
    }
    const weave = new THREE.CanvasTexture(cloth);
    weave.wrapS = weave.wrapT = THREE.RepeatWrapping;
    weave.repeat.set(28, 14);
    weave.anisotropy = 16;
    const table = new THREE.Mesh(
      new THREE.PlaneGeometry(LENGTH * 4, LENGTH * 2),
      new THREE.MeshStandardMaterial({
        color: 0xb4d6ec,
        roughness: 0.95,
        bumpMap: weave,
        bumpScale: 1.2,
        envMapIntensity: 0.5,
      }),
    );
    // One weave per repeat of the table, so the loop lines up.
    weave.repeat.set(4 * 16, 32);
    table.rotation.x = -Math.PI / 2;
    table.receiveShadow = true;
    scene.add(table);

    const paper = {
      roughness: 0.95,
      envMapIntensity: 0.2,
      side: THREE.DoubleSide,
    };
    let layer = 0;
    const lay = (object, x, z, turn) => {
      layer += 1;
      for (const n of [-1, 0, 1]) {
        const copy = n ? object.clone() : object;
        copy.position.set(x + n * LENGTH, 0.004 + layer * 0.022, z);
        copy.rotation.set(-Math.PI / 2, 0, turn);
        scene.add(copy);
      }
    };
    // A print bends up a little towards its corners.
    const print = (map, width, border = 0.055, curl = 0.014) => {
      const height = width * (map.image.height / map.image.width);
      const bend = (geometry, w, h, lift) => {
        const { position } = geometry.attributes;
        for (let i = 0; i < position.count; i++) {
          const [u, v] = [
            position.getX(i) / (w / 2),
            position.getY(i) / (h / 2),
          ];
          position.setZ(
            i,
            lift + curl * (u * u * 0.6 + Math.max(0, u * v) ** 2),
          );
        }
        geometry.computeVertexNormals();
        return geometry;
      };
      const [w, h] = [width + border * 2, height + border * 2];
      const group = new THREE.Group();
      const card = new THREE.Mesh(
        bend(new THREE.PlaneGeometry(w, h, 24, 24), w, h, 0),
        new THREE.MeshStandardMaterial({ ...paper, color: 0xfbfbf8 }),
      );
      const photo = new THREE.Mesh(
        bend(new THREE.PlaneGeometry(width, height, 24, 24), w, h, 0.0022),
        new THREE.MeshStandardMaterial({ ...paper, map }),
      );
      card.castShadow = card.receiveShadow = photo.receiveShadow = true;
      group.add(card, photo);
      return group;
    };
    const card = async (name, width, height, scale, paperColor = "#fff") => {
      const source = await image(name);
      const canvas = new OffscreenCanvas(
        1400,
        Math.round((1400 * height) / width),
      );
      const pen2 = canvas.getContext("2d");
      pen2.fillStyle = paperColor;
      pen2.fillRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width * scale;
      const h = w * (source.height / source.width);
      pen2.drawImage(
        source,
        (canvas.width - w) / 2,
        (canvas.height - h) / 2,
        w,
        h,
      );
      const map = new THREE.CanvasTexture(canvas);
      map.colorSpace = THREE.SRGBColorSpace;
      map.anisotropy = 16;
      return print(map, width, 0, 0.01);
    };

    const [dinner, kitchen, park, garden, leuven, game, lunch] =
      await Promise.all(
        [
          "91.jpg",
          "78.jpg",
          "57.jpg",
          "0171.jpg",
          "64.jpg",
          "79.jpg",
          "community-table.webp",
        ].map((name) => picture(`ichtus/${name}`)),
      );
    const calendar = display(await image("f-ic-cal.png"), { ink: "#26346b" });
    const questions = display(await image("f-ic-home.png"), { ink: "#26346b" });
    const device = (screen) => {
      const it = phone(screen.map, { glare: 0.7 });
      const group = new THREE.Group();
      it.position.z = 0.1;
      it.scale.setScalar(1.12);
      group.add(it);
      return group;
    };

    lay(print(dinner, 3.5), 0.1, 0.05, 0.035);
    lay(await card("ich-title.png", 2.5, 1.25, 0.86), 2.75, -1.05, -0.05);
    lay(print(leuven, 1.45), 2.55, 0.95, -0.07);
    lay(device(calendar), 4.35, 0.1, 0.09);
    lay(print(kitchen, 2.7), 6.35, -0.75, -0.045);
    lay(print(game, 2.3), 6.75, 1.1, 0.06);
    lay(print(park, 3.1), 9.35, 0.25, 0.03);
    lay(device(questions), 11.45, 0, -0.08);
    lay(print(lunch, 1.6), 13.05, -0.2, 0.05);
    lay(print(garden, 1.9), LENGTH - 1.3, 1.35, -0.09);

    // Leaves between the sun and the table, out of sight.
    const leaves = new THREE.InstancedMesh(
      new THREE.CircleGeometry(1, 7),
      new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }),
      1500,
    );
    leaves.castShadow = true;
    const spots = Array.from({ length: 500 }, () => {
      // Leaves hang in tufts, so the light falls through in patches.
      const branch = Math.floor(chance() * 11);
      const [away, around] = [
        chance() ** 0.7 * (0.7 + (branch % 3) * 0.25),
        chance() * 6.28,
      ];
      return {
        x:
          ((branch / 11) * LENGTH + away * 1.5 * Math.cos(around) + LENGTH) %
          LENGTH,
        z: [-2.5, -1.7, -2.9, -0.4][branch % 4] + away * Math.sin(around),
        y: 9 + chance() * 1.5,
        size: 0.16 + chance() * 0.2,
        turn: [chance() * 3, chance() * 3, chance() * 6],
        phase: chance() * 6.28,
      };
    });
    scene.add(leaves);
    const dummy = new THREE.Object3D();

    const sun = lamp({
      at: [-5, 15, -7],
      size: 0.34,
      power: 4.1,
      color: 0xffe9c8,
      reach: 9,
      detail: 4096,
    });
    const sky = lamp({
      at: [0, 8.2, 0],
      size: 7,
      power: 1.15,
      color: 0xd6e8ff,
      reach: 9,
    });
    sky.light.shadow.camera.near = 1;

    return {
      prepare(t) {
        calendar.show(560 + 1500 * span(t, 1.8, 6));
        questions.show(12120);
      },
      update(t) {
        const x = 0.35 + (t / seconds) * LENGTH;
        const swing = Math.sin((t / seconds) * Math.PI * 2);
        view.fov = 30;
        view.to.set(x, 0, 0.02);
        view.from.set(x - 0.5, 5.5 + 0.25 * swing, 3.1);
        view.roll = 0;
        view.focus = view.from.distanceTo(view.to) - 0.05;
        view.aperture = 0.011;
        sun.to.set(x, 0, 0);
        sun.at.set(x - 5, 15, -7);
        sky.to.set(x, 0, 0);
        sky.at.set(x, 8.2, 0);
        let i = 0;
        for (const spot of spots) {
          const sway =
            0.07 * Math.sin((t / seconds) * Math.PI * 2 * 3 + spot.phase);
          for (const n of [-1, 0, 1]) {
            dummy.position.set(
              spot.x + n * LENGTH - 3.2 + sway,
              spot.y,
              spot.z - 4.4 + sway * 0.6,
            );
            dummy.rotation.set(spot.turn[0] + sway, spot.turn[1], spot.turn[2]);
            dummy.scale.set(spot.size, spot.size * 0.5, spot.size);
            dummy.updateMatrix();
            leaves.setMatrixAt(i++, dummy.matrix);
          }
        }
        leaves.instanceMatrix.needsUpdate = true;
      },
    };
  },
});
