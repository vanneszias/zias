import {
  ease,
  film,
  image,
  mix,
  phone,
  picture,
  plate,
  rounded,
  sheet,
} from "../engine.js";

// The homepage film: the four sites, taken apart and put back together. They
// lie on the two sides of one slab. Each half turn lifts the parts of a site
// off the page and lays the parts of the next one down.
const TURN = 3.6; // seconds from one site to the next
const REST = 1.5; // of which it lies still, put together
const W = 3.2; // width of a desktop page
const order = ["atelier", "ichtus", "smog", "stay"];
const ground = {
  atelier: 0xfafbfb,
  ichtus: 0xffffff,
  smog: 0xe9f3ea,
  stay: 0xf7f2ea,
};
// How far each part comes off the page, and in which direction it drifts.
const lift = {
  header: [0.62, 0, 0.16],
  title: [1.05, -0.12, 0.05],
  mark: [0.72, 0.16, 0.08],
  photo: [0.4, 0.04, -0.04],
  text: [0.78, 0.02, -0.08],
  button: [1.1, 0, -0.06],
  clip: [0.55, 0, -0.03],
};
const seconds = order.length * TURN;

film({
  seconds,
  look: { shutter: 0.2, vignette: 0, grain: 0 },
  lamps: [
    { at: [-6, 6, 5], size: [5, 5], power: 4 },
    { at: [8, 1, 3], size: [2, 8], power: 4 },
    { at: [-8, -2, -4], size: [2, 8], power: 3 },
    { at: [0, 0, 14], size: [30, 30], power: 0.3 },
  ],
  async build({ THREE, scene, view, lamp }) {
    // The black of the site, so the film has no edges on the page.
    scene.background = new THREE.Color(0x0a0a0a);
    const layout = await (await fetch("/in/parts/layout.json")).json();
    const clip = sheet(1068, 1426);
    const frames = await Promise.all(
      Array.from({ length: 100 }, (_, i) =>
        image(`signs/vlinder/${String(i * 2 + 20).padStart(3, "0")}.jpg`),
      ),
    );

    const sites = await Promise.all(
      order.map(async (name) => {
        const { page, parts, clip: hole } = layout[name];
        const mobile = name === "smog";
        const scale = mobile ? 1.13 / 390 : W / page[0];
        const [w, h] = [page[0] * scale, page[1] * scale];
        const side = new THREE.Group();
        const base = new THREE.Group();
        side.add(base);
        if (mobile) {
          const blank = sheet(1170, 2532);
          blank.pen.fillStyle = "#e9f3ea";
          blank.pen.fillRect(0, 0, 1170, 2532);
          blank.pen.fillStyle = "#0b5c4c";
          blank.pen.font = "600 51px -apple-system, system-ui";
          blank.pen.textAlign = "center";
          blank.pen.fillText("19:00", 205, 104);
          blank.pen.beginPath();
          blank.pen.roundRect(925, 68, 78, 39, 12);
          blank.pen.fill();
          blank.pen.fillStyle = "#000";
          blank.pen.beginPath();
          blank.pen.roundRect(397, 36, 376, 110, 55);
          blank.pen.fill();
          const device = phone(blank.map, { glare: 0.35 });
          device.scale.setScalar(1.215);
          device.screen.material = new THREE.MeshStandardMaterial({
            map: blank.map,
            roughness: 0.6,
            envMapIntensity: 0.4,
          });
          device.screen.receiveShadow = true;
          base.add(device);
        } else {
          const slab = new THREE.Mesh(
            new THREE.ExtrudeGeometry(rounded(w, h, 0.05), {
              depth: 0.03,
              bevelEnabled: false,
              curveSegments: 16,
            }),
            new THREE.MeshStandardMaterial({
              color: ground[name],
              roughness: 0.7,
              envMapIntensity: 0.4,
            }),
          );
          slab.position.z = -0.03;
          slab.castShadow = slab.receiveShadow = true;
          base.add(slab);
        }
        const pieces = await Promise.all(
          [...Object.entries(parts), ...(hole ? [["clip", hole]] : [])].map(
            async ([part, [x, y, pw, ph]], n) => {
              const map =
                part === "clip"
                  ? clip.map
                  : await picture(`parts/${name}-${part}.png`);
              // Colours are stored times their opacity, so edges stay clean.
              map.premultiplyAlpha = true;
              const material = new THREE.MeshPhysicalMaterial({
                map,
                transparent: true,
                blending: THREE.CustomBlending,
                blendSrc: THREE.OneFactor,
                blendDst: THREE.OneMinusSrcAlphaFactor,
                alphaTest: 0.04,
                side: THREE.DoubleSide,
                roughness: 0.85,
                specularIntensity: 0.25,
                envMapIntensity: 0.3,
              });
              const size = [pw * scale, ph * scale];
              const mesh = new THREE.Mesh(
                part === "clip"
                  ? plate(...size, 0.04)
                  : new THREE.PlaneGeometry(...size),
                material,
              );
              mesh.castShadow = mesh.receiveShadow = true;
              const top = mobile ? 50 : 0;
              const tall = mobile ? 844 : page[1];
              const home = [
                (x + pw / 2 - page[0] / 2) * scale,
                (tall / 2 - (y + top) - ph / 2) * scale,
              ];
              side.add(mesh);
              return {
                mesh,
                home,
                off: lift[part],
                flat: (mobile ? 0.022 : 0.004) + n * 0.003,
                n,
              };
            },
          ),
        );
        return { side, base, pieces, w, h, mobile };
      }),
    );
    const body = new THREE.Group();
    scene.add(body);
    for (const { side } of sites) body.add(side);

    lamp({
      at: [-4, 6, 8],
      size: 1.3,
      power: 2.3,
      reach: 3.2,
      color: 0xfff6ea,
    });
    lamp({ at: [3, 1, 9], size: 6, power: 1, reach: 3.2 });
    lamp({ at: [0, 3, -8], size: 3, power: 1.6, reach: 3.2 });

    return {
      update(time) {
        const t = ((time % seconds) + seconds) % seconds;
        const at = Math.floor(t / TURN);
        // 0 while a site lies still, then on to 1 as the slab turns.
        const x = Math.max(0, (t - at * TURN - REST) / (TURN - REST));
        const turn = mix(ease(x), x, 0.12);
        const drift = (t / TURN - at - 0.16) * 0.34;
        const next = (at + 1) % sites.length;
        for (const [
          i,
          { side, base, pieces, w, h, mobile },
        ] of sites.entries()) {
          const leaving = i === at;
          side.visible = leaving || (i === next && x > 0);
          if (!side.visible) continue;
          side.rotation.y = leaving ? 0 : Math.PI;
          side.position.z = leaving ? 0.03 : -0.03;
          // One slab with two faces. It takes the size of the next page while
          // it is on its side. A phone keeps its shape, so the page does it all.
          base.visible = leaving ? turn < 0.5 : turn >= 0.5;
          const other = sites[leaving ? next : at];
          const near = leaving ? turn * 2 : (1 - turn) * 2;
          const share = mobile
            ? 0
            : (other.mobile ? 1 : 0.5) * ease((near - 0.35) / 0.65);
          base.scale.set(
            mix(1, other.w / w, share),
            mix(1, other.h / h, share),
            1,
          );
          for (const { mesh, home, off, flat, n } of pieces) {
            const late = n * 0.03;
            // Up and off the page, and down again. The parts of the next site
            // rise on the far side before it comes round.
            const open = leaving
              ? ease((x - late * 0.5) / 0.4) - ease((x - 0.58) / 0.22)
              : ease((x - 0.18) / 0.26) - ease((x - 0.56 - late) / 0.28);
            mesh.visible = leaving ? x < 0.82 : x > 0.18;
            mesh.position.set(
              home[0] + off[1] * open,
              home[1] + off[2] * open,
              flat + off[0] * open,
            );
          }
        }
        body.rotation.y = turn * Math.PI - 0.36 + drift - turn * 0.34;
        body.rotation.z = Math.sin(turn * Math.PI) * -0.05;
        const back = Math.sin(turn * Math.PI);
        view.fov = 24;
        view.from.set(0, 0.95, mix(6.6, 8.5, back));
        view.to.set(0, 0, 0);
        view.focus = view.from.length() - mix(0.1, 0.5, back);
        view.aperture = mix(0.004, 0.01, back);
        const frame = frames[Math.floor(((t + 3) * 15) % frames.length)];
        if (frame !== clip.last) {
          clip.pen.drawImage(frame, 0, 0, 1068, 1426);
          clip.map.needsUpdate = true;
          clip.last = frame;
        }
      },
    };
  },
});
