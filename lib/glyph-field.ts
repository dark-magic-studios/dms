/**
 * The glyph field: one set of monospace characters that takes the shape of each
 * logo on the page in turn. Every logo is sampled onto a character grid, and a
 * vertex shader moves the characters from one shape to the next as you scroll.
 *
 * A "station" is one logo slot in the document. The field reads its live
 * position every frame, so the characters always sit exactly on the slot.
 */

export type Station = {
  /** Image to sample. */
  src: string;
  /** Element the logo occupies. Gets `--solid` (0 to 1): how much is the real image. */
  slot: HTMLElement;
  /** Scroll container that decides when this logo is centred. */
  scene: HTMLElement;
  /** Final solidity. Unfinished products stop halfway. */
  solidity: number;
  /** Skip pixels darker than this (0 to 1), for logos on an opaque tile. */
  threshold: number;
};

type Form = {
  position: WebGLBuffer;
  color: WebGLBuffer;
  /** Character size relative to the slot. */
  cell: number;
};

type Marks = { center: number; leave: number; arrive: number };

const CHARSET = "{}[]()<>/\\|;:=+-*#%&$@!?01~^_.,'\"λψφΩ§†‡¬∞xvnmtfgik7382";
const ATLAS_GRID = 8;
const ATLAS_CELL = 64;
const DUST_COUNT = 420;

const VERTEX = `
attribute vec2 aFrom;
attribute vec2 aTo;
attribute vec4 aFromColor;
attribute vec4 aToColor;
attribute vec4 aSeed;

uniform vec2 uView;
uniform vec4 uFromRect;   // centre x, centre y, size, cell
uniform vec4 uToRect;
uniform vec2 uSolid;      // from, to
uniform vec2 uPointer;
uniform float uMix;
uniform float uFall;      // 0 resting, 1 through the eye
uniform float uTime;
uniform float uDpr;
uniform float uSpin;      // rotation of the "from" shape
uniform float uDust;

varying vec4 vColor;
varying float vGlyph;

const float TAU = 6.2831853;

mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, s, -s, c); }

void main() {
  float depth = aSeed.z;

  // The shape being left. While falling, near characters pass the camera first.
  float radius = length(aFrom);
  float room = 1.0 - uFall * (1.0 + 0.5 * depth);
  float zoom = 1.0 / max(room, 0.02);
  float twist = uSpin + uFall * 1.5 / (radius + 0.28);
  vec2 fromLocal = rot(twist) * aFrom * uFromRect.z;
  float reach = length(uView);
  float len = length(fromLocal) * zoom;
  vec2 dir = normalize(fromLocal + vec2(0.0001));
  vec2 from = uFromRect.xy + dir * min(len, reach);
  from += uPointer * (depth - 0.35) * 26.0 * min(zoom, 3.0);
  float passed = room < 0.05 ? 0.0 : 1.0 - smoothstep(5.0, 13.0, zoom);

  // The shape being joined.
  vec2 to = uToRect.xy + aTo * uToRect.z;

  // Each character leaves at its own moment and takes a curved path.
  float t = clamp(uMix * 1.55 - aSeed.x * 0.55, 0.0, 1.0);
  t = t * t * (3.0 - 2.0 * t);
  float air = sin(t * 3.14159265);
  float heading = aSeed.y * TAU;
  vec2 position = mix(from, to, t);
  position += vec2(cos(heading), sin(heading)) * air * uView.y * (0.05 + 0.16 * depth);

  // Characters give way to the real logo from the top down.
  float fromSolid = smoothstep(uSolid.x * 1.16 - 0.1, uSolid.x * 1.16 - 0.02, aFrom.y + 0.5);
  float toSolid = smoothstep(uSolid.y * 1.16 - 0.1, uSolid.y * 1.16 - 0.02, aTo.y + 0.5);
  vec4 fromColor = aFromColor;
  fromColor.a *= 1.0 - uDust * smoothstep(0.55, 0.78, uFall);
  fromColor.a *= passed * mix(fromSolid, 1.0, step(uSolid.x, 0.001));
  vec4 toColor = aToColor;
  toColor.a *= mix(toSolid, 1.0, step(uSolid.y, 0.001));
  vColor = mix(fromColor, toColor, t);
  vColor.a *= 1.0 - 0.45 * air;

  float flicker = floor(uTime * (0.15 + aSeed.w * 0.9) + aSeed.w * 61.0);
  vGlyph = mod(floor(aSeed.x * 64.0) + flicker * 7.0, 64.0);

  float size = mix(uFromRect.w * min(zoom, 9.0), uToRect.w, t);
  size = mix(size, (7.0 + 9.0 * depth) * min(zoom, 5.0), uDust);

  vec2 clip = position / uView * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  gl_PointSize = vColor.a < 0.01 ? 0.0 : size * uDpr;
}`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D uAtlas;
varying vec4 vColor;
varying float vGlyph;
void main() {
  float index = floor(vGlyph + 0.5);
  vec2 cell = vec2(mod(index, 8.0), floor(index / 8.0));
  float ink = texture2D(uAtlas, (cell + gl_PointCoord) / 8.0).a;
  float alpha = ink * vColor.a;
  vec3 color = min(vColor.rgb * 1.3 + 0.03, 1.0);
  gl_FragColor = vec4(color * alpha, alpha);
}`;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

const ramp = (value: number, start: number, end: number) =>
  clamp((value - start) / Math.max(1, end - start));

/** Small seeded generator, so the field looks the same on every visit. */
const createRandom = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const loadImage = async (src: string) => {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
};

/** Reads a logo onto a square character grid with at most `count` filled cells. */
const sampleLogo = (image: HTMLImageElement, count: number, threshold: number) => {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("2D canvas is unavailable");

  const read = (grid: number) => {
    canvas.width = grid;
    canvas.height = grid;
    const scale = Math.min(grid / image.naturalWidth, grid / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    context.imageSmoothingQuality = "high";
    context.drawImage(image, (grid - width) / 2, (grid - height) / 2, width, height);
    const { data } = context.getImageData(0, 0, grid, grid);
    const cells: number[] = [];
    for (let i = 0; i < grid * grid; i += 1) {
      const light = Math.max(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) / 255;
      if (data[i * 4 + 3] > 110 && light > threshold) cells.push(i);
    }
    return { data, cells };
  };

  let low = 24;
  let high = 150;
  while (high - low > 1) {
    const middle = (low + high) >> 1;
    if (read(middle).cells.length <= count) low = middle;
    else high = middle;
  }
  const { data, cells } = read(low);
  return { grid: low, cells, data };
};

const createAtlas = (fontFamily: string) => {
  const canvas = document.createElement("canvas");
  canvas.width = ATLAS_GRID * ATLAS_CELL;
  canvas.height = ATLAS_GRID * ATLAS_CELL;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("2D canvas is unavailable");
  context.fillStyle = "white";
  context.font = `700 ${ATLAS_CELL * 0.82}px ${fontFamily}`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  for (let i = 0; i < ATLAS_GRID * ATLAS_GRID; i += 1) {
    const x = (i % ATLAS_GRID) * ATLAS_CELL + ATLAS_CELL / 2;
    const y = Math.floor(i / ATLAS_GRID) * ATLAS_CELL + ATLAS_CELL / 2;
    context.fillText(CHARSET[i % CHARSET.length], x, y);
  }
  return canvas;
};

const createProgram = (gl: WebGLRenderingContext) => {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Could not create shader");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) ?? "Shader failed to compile");
    }
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? "Program failed to link");
  }
  return program;
};

/** Starts the field. Resolves to a cleanup function. */
export const startGlyphField = async (
  canvas: HTMLCanvasElement,
  stations: Station[],
  onReady: () => void,
  signal: AbortSignal,
) => {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
  if (!gl) throw new Error("WebGL is unavailable");

  const count = window.innerWidth < 760 ? 1900 : 3400;
  const fontFamily = getComputedStyle(document.body).fontFamily;
  const [images] = await Promise.all([
    Promise.all(stations.map((station) => loadImage(station.src))),
    document.fonts.load(`700 48px ${fontFamily}`),
  ]);
  if (signal.aborted) return () => undefined;

  const program = createProgram(gl);
  const random = createRandom(13);

  const createBuffer = (data: Float32Array | Uint8Array) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    return buffer;
  };

  const forms: Form[] = images.map((image, index) => {
    const { grid, cells, data } = sampleLogo(image, count, stations[index].threshold);
    for (let i = cells.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [cells[i], cells[j]] = [cells[j], cells[i]];
    }
    const position = new Float32Array(count * 2);
    const color = new Uint8Array(count * 4);
    for (let i = 0; i < count; i += 1) {
      const cell = cells[i % cells.length];
      position[i * 2] = ((cell % grid) + 0.5) / grid - 0.5;
      position[i * 2 + 1] = (Math.floor(cell / grid) + 0.5) / grid - 0.5;
      color.set(data.subarray(cell * 4, cell * 4 + 3), i * 4);
      // Spare characters travel with the rest but stay invisible at rest.
      color[i * 4 + 3] = i < cells.length ? 255 : 0;
    }
    return {
      position: createBuffer(position),
      color: createBuffer(color),
      cell: 1.6 / grid,
    };
  });

  const seeds = createBuffer(Float32Array.from({ length: count * 4 }, random));

  const dustColor = new Uint8Array(DUST_COUNT * 4);
  const [red, green, blue] = [122, 160, 132];
  for (let i = 0; i < DUST_COUNT; i += 1) {
    dustColor.set([red, green, blue, 24 + random() * 60], i * 4);
  }
  const dust: Form = {
    position: createBuffer(Float32Array.from({ length: DUST_COUNT * 2 }, () => random() - 0.5)),
    color: createBuffer(dustColor),
    cell: 0.01,
  };

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, createAtlas(fontFamily));
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const attributes = {
    from: gl.getAttribLocation(program, "aFrom"),
    to: gl.getAttribLocation(program, "aTo"),
    fromColor: gl.getAttribLocation(program, "aFromColor"),
    toColor: gl.getAttribLocation(program, "aToColor"),
    seed: gl.getAttribLocation(program, "aSeed"),
  };
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    view: uniform("uView"),
    fromRect: uniform("uFromRect"),
    toRect: uniform("uToRect"),
    solid: uniform("uSolid"),
    pointer: uniform("uPointer"),
    mix: uniform("uMix"),
    fall: uniform("uFall"),
    time: uniform("uTime"),
    dpr: uniform("uDpr"),
    spin: uniform("uSpin"),
    dust: uniform("uDust"),
  };

  const bind = (
    location: number,
    buffer: WebGLBuffer,
    size: number,
    type: number,
    normalized: boolean,
  ) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, type, normalized, 0, 0);
  };

  const bindForms = (from: Form, to: Form) => {
    bind(attributes.from, from.position, 2, gl.FLOAT, false);
    bind(attributes.to, to.position, 2, gl.FLOAT, false);
    bind(attributes.fromColor, from.color, 4, gl.UNSIGNED_BYTE, true);
    bind(attributes.toColor, to.color, 4, gl.UNSIGNED_BYTE, true);
    bind(attributes.seed, seeds, 4, gl.FLOAT, false);
  };

  let width = 0;
  let height = 0;
  let dpr = 1;
  let heroEnd = 1;
  let marks: Marks[] = [];

  const measure = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);

    const bottom = document.documentElement.scrollHeight - window.innerHeight;
    const centers = stations.map(({ scene }) => {
      const box = scene.getBoundingClientRect();
      const top = box.top + window.scrollY;
      return Math.min(bottom, top + (box.height - window.innerHeight) / 2);
    });
    const hero = stations[0].scene.getBoundingClientRect();
    heroEnd = hero.top + window.scrollY + hero.height - window.innerHeight;
    centers[0] = 0;

    marks = centers.map((center, index) => {
      const previous = centers[index - 1] ?? center;
      const next = centers[index + 1] ?? center;
      return {
        center,
        leave: index === 0 ? heroEnd : center + (next - center) * 0.3,
        arrive: index === 1 ? center - (center - heroEnd) * 0.22 : center - (center - previous) * 0.2,
      };
    });
  };

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    pointer.targetX = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.targetY = (event.clientY / window.innerHeight) * 2 - 1;
  };

  const solidAt = (index: number, y: number, elapsed: number) => {
    const { center, leave, arrive } = marks[index];
    const { solidity } = stations[index];
    // The studio mark starts as the real logo and turns to code on arrival.
    if (index === 0) return 1 - clamp((elapsed - 0.5) / 1.3);
    const settled = ramp(y, arrive, center - (center - arrive) * 0.15);
    const last = index === stations.length - 1;
    const leaving = last ? 0 : ramp(y, center + (leave - center) * 0.55, leave);
    return solidity * Math.min(settled, 1 - leaving);
  };

  const rectOf = (index: number, cell: number) => {
    const box = stations[index].slot.getBoundingClientRect();
    const size = Math.max(box.width, box.height);
    return [box.left + box.width / 2, box.top + box.height / 2, size, size * cell] as const;
  };

  let frame = 0;
  let easedScroll = window.scrollY;
  const started = performance.now();

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    const elapsed = (now - started) / 1000;
    const y = window.scrollY;
    // Jumping through the index should not replay every shape in between.
    easedScroll = Math.abs(y - easedScroll) > height * 1.5 ? y : easedScroll + (y - easedScroll) * 0.16;
    pointer.x += (pointer.targetX - pointer.x) * 0.06;
    pointer.y += (pointer.targetY - pointer.y) * 0.06;

    let current = 0;
    while (current < marks.length - 2 && easedScroll >= marks[current + 1].center) current += 1;
    const next = current + 1;
    const mix = ramp(easedScroll, marks[current].leave, marks[next].arrive);
    const fall = clamp(ramp(easedScroll, heroEnd * 0.14, heroEnd * 0.8));
    const easedFall = fall * fall * (3 - 2 * fall);

    stations.forEach((station, index) => {
      const solid = solidAt(index, easedScroll, elapsed);
      station.slot.style.setProperty("--solid", solid.toFixed(3));
    });

    stations[0].scene.style.setProperty("--travel", clamp(easedScroll / heroEnd).toFixed(3));

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uniforms.view, width, height);
    gl.uniform2f(uniforms.pointer, pointer.x, pointer.y);
    gl.uniform1f(uniforms.time, elapsed);
    gl.uniform1f(uniforms.dpr, dpr);

    // Dust belongs to the studio's own room only.
    if (current === 0 && mix < 1) {
      bindForms(dust, dust);
      const reach = Math.max(width, height) * 1.25;
      gl.uniform4f(uniforms.fromRect, width / 2, height / 2, reach, 1);
      gl.uniform4f(uniforms.toRect, width / 2, height / 2, reach, 1);
      gl.uniform2f(uniforms.solid, 0, 0);
      gl.uniform1f(uniforms.mix, 0);
      gl.uniform1f(uniforms.fall, easedFall * 0.8);
      gl.uniform1f(uniforms.spin, elapsed * 0.006);
      gl.uniform1f(uniforms.dust, 1);
      gl.drawArrays(gl.POINTS, 0, DUST_COUNT);
    }

    bindForms(forms[current], forms[next]);
    gl.uniform4f(uniforms.fromRect, ...rectOf(current, forms[current].cell));
    gl.uniform4f(uniforms.toRect, ...rectOf(next, forms[next].cell));
    gl.uniform2f(
      uniforms.solid,
      solidAt(current, easedScroll, elapsed),
      solidAt(next, easedScroll, elapsed),
    );
    gl.uniform1f(uniforms.mix, mix);
    gl.uniform1f(uniforms.fall, current === 0 ? easedFall : 0);
    // Hold still until the real mark has finished turning into characters.
    gl.uniform1f(uniforms.spin, current === 0 ? Math.max(0, elapsed - 1.8) * -0.035 : 0);
    gl.uniform1f(uniforms.dust, 0);
    gl.drawArrays(gl.POINTS, 0, count);
  };

  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(document.body);
  window.addEventListener("resize", measure);
  window.addEventListener("pointermove", onPointer, { passive: true });
  onReady();
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("resize", measure);
    window.removeEventListener("pointermove", onPointer);
    for (const { slot } of stations) slot.style.removeProperty("--solid");
    stations[0].scene.style.removeProperty("--travel");
  };
};
