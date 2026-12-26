import * as THREE from "three";

// Renders one film, frame by frame. Every frame is the average of many
// samples. Each sample has its own moment, point on the lens and position on
// the lamps, which gives motion blur, depth of field and soft shadows.

export const ease = (x) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * t * (t * (t * 6 - 15) + 10);
};
export const mix = (a, b, x) => a + (b - a) * x;
export const span = (t, from, to) => ease((t - from) / (to - from));

const query = new URLSearchParams(location.search);
const number = (key, fallback) => Number(query.get(key) ?? fallback);

const loader = new THREE.TextureLoader();
export async function picture(path) {
  const map = await loader.loadAsync(`/in/${path}`);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 16;
  return map;
}
export async function image(path) {
  const element = new Image();
  element.src = `/in/${path}`;
  await element.decode();
  return element;
}

/** A drawing surface that is also a texture. */
export function sheet(width, height) {
  const canvas = new OffscreenCanvas(width, height);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 16;
  return { canvas, map, pen: canvas.getContext("2d") };
}

export function rounded(width, height, radius) {
  const [x, y] = [-width / 2, -height / 2];
  const shape = new THREE.Shape();
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.absarc(x + width - radius, y + radius, radius, -Math.PI / 2, 0);
  shape.lineTo(x + width, y + height - radius);
  shape.absarc(x + width - radius, y + height - radius, radius, 0, Math.PI / 2);
  shape.lineTo(x + radius, y + height);
  shape.absarc(x + radius, y + height - radius, radius, Math.PI / 2, Math.PI);
  shape.lineTo(x, y + radius);
  shape.absarc(x + radius, y + radius, radius, Math.PI, Math.PI * 1.5);
  return shape;
}

/** A flat rounded shape with its picture stretched from edge to edge. */
export function plate(width, height, radius) {
  const geometry = new THREE.ShapeGeometry(rounded(width, height, radius), 24);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++)
    uv.setXY(
      i,
      position.getX(i) / width + 0.5,
      position.getY(i) / height + 0.5,
    );
  return geometry;
}

/** A phone, one unit wide, lying in the xy plane with its screen towards +z. */
export function phone(map, { glare = 1 } = {}) {
  const group = new THREE.Group();
  const [w, h, d, r] = [1, 2.07, 0.075, 0.165];
  const body = new THREE.Mesh(
    new THREE.ExtrudeGeometry(rounded(w - 0.03, h - 0.03, r - 0.015), {
      depth: d,
      bevelSize: 0.015,
      bevelThickness: 0.015,
      bevelSegments: 6,
      curveSegments: 32,
    }),
    new THREE.MeshPhysicalMaterial({
      color: 0x3a3b3e,
      metalness: 1,
      roughness: 0.32,
    }),
  );
  body.position.z = -d;
  body.castShadow = body.receiveShadow = true;
  const face = new THREE.Mesh(
    plate(w - 0.026, h - 0.026, r - 0.013),
    new THREE.MeshBasicMaterial({ color: 0x030303 }),
  );
  face.position.z = 0.0155;
  const screen = new THREE.Mesh(
    plate(w - 0.07, h - 0.07, r - 0.036),
    new THREE.MeshBasicMaterial({ map }),
  );
  screen.position.z = 0.0165;
  // Only the reflections of the glass, laid over the lit screen.
  const coating = new THREE.MeshPhysicalMaterial({
    color: 0,
    roughness: 0.04,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    envMapIntensity: glare,
  });
  // The lamps would show as hard dots, so only the studio is reflected.
  coating.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <lights_fragment_end>",
      "#include <lights_fragment_end>\nreflectedLight.directSpecular = vec3(0.);",
    );
  };
  const glass = new THREE.Mesh(face.geometry, coating);
  glass.position.z = 0.0175;
  group.add(body, face, screen, glass);
  group.screen = screen;
  return group;
}

const PHONE = { width: 1170, height: 2532, bar: 150 };
/** What is on a phone: the status bar, then a long page at a scroll position. */
export function display(page, { bar = "#fff", ink = "#000" } = {}) {
  const surface = sheet(PHONE.width, PHONE.height);
  const { pen, map } = surface;
  surface.show = (scroll = 0, source = page) => {
    pen.fillStyle = bar;
    pen.fillRect(0, 0, PHONE.width, PHONE.height);
    pen.drawImage(source, 0, PHONE.bar - scroll);
    pen.fillRect(0, 0, PHONE.width, PHONE.bar);
    pen.fillStyle = ink;
    pen.font = "600 51px -apple-system, system-ui";
    pen.textAlign = "center";
    pen.fillText("19:00", 205, 104);
    pen.beginPath();
    pen.roundRect(925, 68, 78, 39, 12);
    pen.fill();
    pen.fillStyle = "#000";
    pen.beginPath();
    pen.roundRect(397, 36, 376, 110, 55);
    pen.fill();
    map.needsUpdate = true;
  };
  surface.show();
  return surface;
}

/** Large soft lamps that only show up as reflections. */
function studio(renderer, lamps) {
  const scene = new THREE.Scene();
  for (const { at, size, power, color = 0xffffff } of lamps) {
    const lamp = new THREE.Mesh(
      new THREE.PlaneGeometry(...size),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(power),
        side: THREE.DoubleSide,
      }),
    );
    lamp.position.set(...at);
    lamp.lookAt(0, 0, 0);
    scene.add(lamp);
  }
  return new THREE.PMREMGenerator(renderer).fromScene(scene, 0.01).texture;
}

// An even spread over the unit square, different for every pair of axes.
const radical = (index, base) => {
  let [result, fraction, i] = [0, 1 / base, index + 1];
  while (i > 0) {
    result += (i % base) * fraction;
    i = Math.floor(i / base);
    fraction /= base;
  }
  return result;
};
const disc = (u, v) => [
  Math.sqrt(u) * Math.cos(v * 2 * Math.PI),
  Math.sqrt(u) * Math.sin(v * 2 * Math.PI),
];

const finish = {
  vertexShader:
    "varying vec2 at; void main() { at = uv; gl_Position = vec4(position.xy, 0., 1.); }",
  fragmentShader: `
    uniform sampler2D sum; uniform float weight, seed, grain, vignette, exposure;
    varying vec2 at;
    float noise(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + seed) * 43758.5453); }
    void main() {
      vec3 c = texture2D(sum, at).rgb * weight * exposure;
      vec2 q = at - .5;
      c *= 1. - vignette * dot(q, q) * 2.;
      // Colours stay true up to 0.8. Only what is brighter rolls off.
      float peak = max(c.r, max(c.g, c.b));
      if (peak > .8) c *= (1. - .04 / (peak - .8 + .2)) / peak;
      c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (noise(gl_FragCoord.xy) + noise(gl_FragCoord.xy + 91.7) - 1.) * grain;
      gl_FragColor = vec4(c, 1.);
    }`,
};

export async function film({ seconds, fps = 30, look = {}, lamps, build }) {
  const [width, height] = [number("w", 1920), number("h", 1080)];
  const samples = number("samples", 32);
  // A still is taken with a fast shutter.
  const { grain = 0.018, vignette = 0.25, exposure = 1 } = look;
  const shutter = query.has("at") ? 0 : (look.shutter ?? 0.5);
  const renderer = new THREE.WebGLRenderer({
    antialias: false,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(width, height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.autoClear = false;
  document.body.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, width / height, 0.05, 4000);
  const view = {
    from: new THREE.Vector3(0, 0, 6),
    to: new THREE.Vector3(),
    focus: null,
    aperture: 0,
    fov: 30,
    roll: 0,
  };
  if (lamps) scene.environment = studio(renderer, lamps);
  const lights = [];
  /** A lamp at `at` shining on `to`. A larger `size` softens the shadows. */
  const lamp = ({
    at,
    to = [0, 0, 0],
    size = 1,
    power = 3,
    color = 0xffffff,
    reach = 6,
    detail = 2048,
    bias = -0.0004,
  }) => {
    const light = new THREE.DirectionalLight(color, power);
    light.castShadow = true;
    light.shadow.mapSize.set(detail, detail);
    light.shadow.bias = bias;
    light.shadow.normalBias = 0.004;
    Object.assign(light.shadow.camera, {
      left: -reach,
      right: reach,
      top: reach,
      bottom: -reach,
      near: 0.1,
      far: 60,
    });
    const entry = {
      light,
      at: new THREE.Vector3(...at),
      to: new THREE.Vector3(...to),
      size,
    };
    lights.push(entry);
    scene.add(light, light.target);
    return entry;
  };
  const set = await build({
    THREE,
    scene,
    camera,
    view,
    lamp,
    renderer,
    width,
    height,
  });

  const options = { type: THREE.FloatType, depthBuffer: false };
  const sum = new THREE.WebGLRenderTarget(width, height, options);
  const one = new THREE.WebGLRenderTarget(width, height, {
    type: THREE.HalfFloatType,
  });
  const flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = (material) => {
    const stage = new THREE.Scene();
    stage.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
    return stage;
  };
  const add = quad(
    new THREE.ShaderMaterial({
      uniforms: { one: { value: one.texture } },
      vertexShader: finish.vertexShader,
      fragmentShader:
        "uniform sampler2D one; varying vec2 at; void main() { gl_FragColor = vec4(min(texture2D(one, at).rgb, 12.), 1.); }",
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneFactor,
      depthTest: false,
      transparent: true,
    }),
  );
  const uniforms = {
    sum: { value: sum.texture },
    weight: { value: 1 / samples },
    seed: { value: 0 },
    grain: { value: grain },
    vignette: { value: vignette },
    exposure: { value: exposure },
  };
  const develop = quad(
    new THREE.ShaderMaterial({ ...finish, uniforms, depthTest: false }),
  );

  const [right, up, off] = [
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
  ];
  const expose = (time, i) => {
    set.update(time);
    camera.position.copy(view.from);
    camera.up.set(Math.sin(view.roll), Math.cos(view.roll), 0);
    if (view.up) camera.up.copy(view.up);
    camera.lookAt(view.to);
    camera.updateMatrixWorld();
    const distance = view.focus ?? view.from.distanceTo(view.to);
    const [lx, ly] = disc(radical(i, 2), radical(i, 3)).map(
      (v) => v * view.aperture,
    );
    right.setFromMatrixColumn(camera.matrixWorld, 0);
    up.setFromMatrixColumn(camera.matrixWorld, 1);
    camera.position.addScaledVector(right, lx).addScaledVector(up, ly);
    camera.updateMatrixWorld();
    const near = camera.near;
    const top = near * Math.tan((view.fov * Math.PI) / 360);
    const side = top * (width / height);
    const sx =
      (-lx * near) / distance + ((radical(i, 5) - 0.5) * 2 * side) / width;
    const sy =
      (-ly * near) / distance + ((radical(i, 7) - 0.5) * 2 * top) / height;
    camera.projectionMatrix.makePerspective(
      -side + sx,
      side + sx,
      top + sy,
      -top + sy,
      near,
      camera.far,
    );
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    lights.forEach(({ light, at, to, size }, n) => {
      const [a, b] = disc(
        radical(i, [3, 11, 17][n % 3]),
        radical(i, [13, 5, 19][n % 3]),
      ).map((v) => v * size);
      off.set(a, 0, b);
      light.position.copy(at).add(off);
      light.target.position.copy(to);
    });
    renderer.setRenderTarget(one);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.setRenderTarget(sum);
    renderer.render(add, flat);
  };

  const total = Math.round(seconds * fps);
  const stills = query.get("at")?.split(",").map(Number);
  const [part, parts] = [number("part", 0), number("parts", 1)];
  const first = Math.floor((total * part) / parts);
  const last = Math.floor((total * (part + 1)) / parts);
  const moments =
    stills ?? Array.from({ length: last - first }, (_, i) => (first + i) / fps);
  const pixels = new Uint8Array(width * height * 4);
  const context = renderer.getContext();
  for (const [n, moment] of moments.entries()) {
    await set.prepare?.(moment);
    renderer.setRenderTarget(sum);
    renderer.setClearColor(0, 1);
    renderer.clear();
    for (let i = 0; i < samples; i++)
      expose(moment + (((i + 0.5) / samples) * shutter) / fps, i);
    uniforms.seed.value = (moment * 60) % 97;
    renderer.setRenderTarget(null);
    renderer.render(develop, flat);
    context.readPixels(
      0,
      0,
      width,
      height,
      context.RGBA,
      context.UNSIGNED_BYTE,
      pixels,
    );
    await fetch(`/frame?n=${n}`, { method: "POST", body: pixels });
  }
  await fetch("/done", { method: "POST" });
}
