"use client";

import { useEffect, useRef, useState } from "react";

type RenderMode = "halftone" | "ascii";

const DENSITY_STEPS = [1, 1.2, 1.45, 1.7, 2];
const DEFAULT_DENSITY_INDEX = 2;

type Seg = {
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  alpha: number;
  sample: number;
  style: number;
  phase: number;
};

type WindowPoint = {
  x: number;
  y: number;
  z: number;
  phase: number;
  alpha: number;
  glyph: number;
};

type Beacon = {
  x: number;
  y: number;
  z: number;
  phase: number;
};

type DustPoint = {
  x: number;
  y: number;
  z: number;
  phase: number;
  alpha: number;
};

type Node = {
  x: number;
  y: number;
  z: number;
};

type Packet = {
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  phase: number;
};

type Scene = {
  city: Seg[];
  bridge: Seg[];
  network: Seg[];
  contours: Seg[];
  windows: WindowPoint[];
  beacons: Beacon[];
  dust: DustPoint[];
  nodes: Node[];
  packets: Packet[];
};

type Building = {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
};

type ViewPoint = {
  x: number;
  y: number;
  z: number;
};

type Camera = {
  cos: number;
  sin: number;
  height: number;
  depth: number;
  fy: number;
  fz: number;
  focal: number;
  cx: number;
  cy: number;
};

const NEAR = 0.4;

const CAMERA_KEYS = [
  { at: 0.0, radius: 33, height: 3.2, lookY: 13, bridge: 0, network: 0, contour: 0.16 },
  { at: 0.12, radius: 31, height: 5.5, lookY: 12, bridge: 0.22, network: 0.04, contour: 0.2 },
  { at: 0.26, radius: 25, height: 11.5, lookY: 4.6, bridge: 1, network: 0.14, contour: 0.34 },
  { at: 0.4, radius: 34, height: 21, lookY: 2.5, bridge: 0.4, network: 0.8, contour: 0.48 },
  { at: 0.55, radius: 33, height: 20, lookY: 3.4, bridge: 0.18, network: 1, contour: 0.56 },
  { at: 0.7, radius: 24, height: 12, lookY: 6, bridge: 0.08, network: 0.48, contour: 0.68 },
  { at: 0.84, radius: 20, height: 8, lookY: 8, bridge: 0.0, network: 0.12, contour: 0.88 },
  { at: 0.93, radius: 29, height: 4.2, lookY: 11, bridge: 0.0, network: 0, contour: 1 },
  { at: 1.0, radius: 38, height: 16, lookY: 4.5, bridge: 0.0, network: 0, contour: 0.9 },
];

const DENSITY_CHARS = [46, 58, 43, 37, 35, 64];
const ORANGE_BUCKETS = ["0.28", "0.42", "0.58", "0.78", "1"];
const GRAY_BUCKETS = ["0.09", "0.16", "0.25", "0.37", "0.54", "0.76"];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, value: number) {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function hash(x: number, y: number, z: number) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function mulberry32(seed: number) {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pushSeg(
  target: Seg[],
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  alpha: number,
  style = 0,
  sample = 0.85,
  phase = 0,
) {
  target.push({ ax, ay, az, bx, by, bz, alpha, style, sample, phase });
}

function addBox(
  target: Seg[],
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  z0: number,
  z1: number,
  alpha: number,
  style = 0,
  sample = 0.85,
) {
  pushSeg(target, x0, y0, z0, x0, y1, z0, alpha, style, sample);
  pushSeg(target, x1, y0, z0, x1, y1, z0, alpha, style, sample);
  pushSeg(target, x0, y0, z1, x0, y1, z1, alpha, style, sample);
  pushSeg(target, x1, y0, z1, x1, y1, z1, alpha, style, sample);

  const roof = alpha * 0.92;
  pushSeg(target, x0, y1, z0, x1, y1, z0, roof, style, sample);
  pushSeg(target, x1, y1, z0, x1, y1, z1, roof, style, sample);
  pushSeg(target, x1, y1, z1, x0, y1, z1, roof, style, sample);
  pushSeg(target, x0, y1, z1, x0, y1, z0, roof, style, sample);

  const base = alpha * 0.4;
  pushSeg(target, x0, y0, z0, x1, y0, z0, base, style, sample);
  pushSeg(target, x1, y0, z0, x1, y0, z1, base, style, sample);
  pushSeg(target, x1, y0, z1, x0, y0, z1, base, style, sample);
  pushSeg(target, x0, y0, z1, x0, y0, z0, base, style, sample);
}

function buildBuilding(
  building: Building,
  scene: Scene,
  rng: () => number,
  near: boolean,
  dense: boolean,
) {
  const x0 = building.x - building.w / 2;
  const x1 = building.x + building.w / 2;
  const z0 = building.z - building.d / 2;
  const z1 = building.z + building.d / 2;
  const height = building.h;
  const levels = clamp(Math.round(height / 4), 3, 16);

  addBox(scene.city, x0, x1, 0, height, z0, z1, near ? 0.96 : 0.6, 0, 0.8);

  for (let level = 1; level < levels; level += 1) {
    const y = (height * level) / levels;
    const alpha = (near ? 0.34 : 0.24) + (1 - level / levels) * 0.08;
    pushSeg(scene.city, x0, y, z0, x1, y, z0, alpha, 0, 1);
    pushSeg(scene.city, x1, y, z0, x1, y, z1, alpha, 0, 1);
    pushSeg(scene.city, x1, y, z1, x0, y, z1, alpha, 0, 1);
    pushSeg(scene.city, x0, y, z1, x0, y, z0, alpha, 0, 1);
  }

  if (near) {
    for (let column = 1; column <= 2; column += 1) {
      const x = x0 + (building.w * column) / 3;
      pushSeg(scene.city, x, 0.4, z1, x, height - 0.4, z1, 0.2, 0, 1.15);
    }
    const zMid = z0 + building.d / 2;
    pushSeg(scene.city, x1, 0.4, zMid, x1, height - 0.4, zMid, 0.16, 0, 1.15);

    const windowCount = Math.round(5 + height * 0.12);
    for (let index = 0; index < windowCount; index += 1) {
      const face = Math.floor(rng() * 4);
      const level = 1 + Math.floor(rng() * (levels - 1));
      const y = (height * level) / levels;
      let x = x0 + 0.8 + rng() * Math.max(0.5, building.w - 1.6);
      let z = z0 + 0.8 + rng() * Math.max(0.5, building.d - 1.6);

      if (face === 0) z = z1 + 0.02;
      if (face === 1) z = z0 - 0.02;
      if (face === 2) x = x1 + 0.02;
      if (face === 3) x = x0 - 0.02;

      scene.windows.push({
        x,
        y,
        z,
        phase: rng() * 12,
        alpha: 0.2 + rng() * 0.34,
        glyph: rng() > 0.36 ? 43 : 46,
      });
    }
  }

  if (height > 27) {
    const antenna = 3 + rng() * 7;
    pushSeg(
      scene.city,
      building.x,
      height,
      building.z,
      building.x,
      height + antenna,
      building.z,
      0.6,
      0,
      1,
    );
    if (height > 33 || rng() > 0.45) {
      scene.beacons.push({
        x: building.x,
        y: height + antenna,
        z: building.z,
        phase: rng() * 10,
      });
    }
  }

  if (dense && near) {
    pushSeg(scene.city, x0, 0.2, z1, x0, 0.2, z1, 0, 0, 1);
  }
}

function addMonument(scene: Scene) {
  const z = -48;
  const crossbarY0 = 27;
  const crossbarY1 = 33;

  for (const side of [-1, 1]) {
    const x = side * 12;
    addBox(scene.city, x - 2.2, x + 2.2, 0, 35, z - 2.8, z + 2.8, 0.82, 0, 0.72);
    for (let level = 1; level < 9; level += 1) {
      const y = (35 * level) / 9;
      pushSeg(scene.city, x - 2.2, y, z + 2.8, x + 2.2, y, z + 2.8, 0.36, 0, 1);
      pushSeg(scene.city, x + 2.2, y, z + 2.8, x + 2.2, y, z - 2.8, 0.28, 0, 1);
    }
  }

  addBox(scene.city, -14.2, 14.2, crossbarY0, crossbarY1, z - 2.2, z + 2.2, 0.8, 0, 0.72);
  for (let column = -4; column <= 4; column += 1) {
    const x = column * 3.2;
    pushSeg(scene.city, x, crossbarY0, z + 2.2, x, crossbarY1, z + 2.2, 0.34, 0, 1);
  }

  scene.beacons.push({ x: 0, y: crossbarY1, z, phase: 2.4 });
}

function addBridge(scene: Scene) {
  const z = -8;
  const deck = 6.2;
  const span = 23;
  const railOffset = 1.7;

  pushSeg(scene.bridge, -span, deck, z - railOffset, span, deck, z - railOffset, 0.7, 0, 0.8);
  pushSeg(scene.bridge, -span, deck, z + railOffset, span, deck, z + railOffset, 0.7, 0, 0.8);
  pushSeg(scene.bridge, -span, deck - 0.7, z - railOffset, -span, deck - 0.7, z + railOffset, 0.5, 0, 1);
  pushSeg(scene.bridge, span, deck - 0.7, z - railOffset, span, deck - 0.7, z + railOffset, 0.5, 0, 1);

  for (let x = -span; x <= span; x += 3.4) {
    pushSeg(scene.bridge, x, deck, z - railOffset, x, deck, z + railOffset, 0.28, 0, 1.1);
    pushSeg(scene.bridge, x, deck, z - railOffset, x, deck + 2.4, z - railOffset, 0.26, 0, 1.1);
    pushSeg(scene.bridge, x, deck, z + railOffset, x, deck + 2.4, z + railOffset, 0.26, 0, 1.1);
    const next = Math.min(span, x + 3.4);
    if (next > x) {
      pushSeg(scene.bridge, x, deck + 2.4, z + railOffset, next, deck, z + railOffset, 0.24, 0, 1.1);
      pushSeg(scene.bridge, x, deck, z - railOffset, next, deck + 2.4, z - railOffset, 0.24, 0, 1.1);
    }
  }

  for (const pylonX of [-14, 14]) {
    addBox(scene.bridge, pylonX - 1.5, pylonX + 1.5, 0, 20, z - 2.2, z + 2.2, 0.9, 0, 0.78);
    pushSeg(scene.bridge, pylonX - 2.2, 20, z, pylonX + 2.2, 20, z, 0.7, 0, 0.9);
  }

  const cableY = (x: number) => {
    if (x < -14) return lerp(9.3, 21, (x + span) / 9);
    if (x > 14) return lerp(21, 9.3, (x - 14) / 9);
    const normalized = Math.abs(x) / 14;
    return 21 - Math.pow(1 - normalized, 1.65) * 12.7;
  };

  const cablePoints: { x: number; y: number }[] = [];
  for (let x = -span; x <= span; x += 2.2) {
    cablePoints.push({ x, y: cableY(x) });
  }
  for (let index = 0; index < cablePoints.length - 1; index += 1) {
    const a = cablePoints[index];
    const b = cablePoints[index + 1];
    pushSeg(scene.bridge, a.x, a.y, z - 2.2, b.x, b.y, z - 2.2, 0.45, 0, 1.4);
    pushSeg(scene.bridge, a.x, a.y, z + 2.2, b.x, b.y, z + 2.2, 0.45, 0, 1.4);
  }
  for (let x = -span + 2; x <= span - 2; x += 3.2) {
    const top = cableY(x);
    pushSeg(scene.bridge, x, deck + 0.2, z, x, top, z, 0.22, 0, 1.4);
  }
}

function addContours(scene: Scene) {
  const rings = 17;
  const segments = 54;
  for (let ring = 0; ring < rings; ring += 1) {
    const radius = 5.2 + ring * 2.55;
    let previousX = 0;
    let previousZ = 0;
    for (let point = 0; point <= segments; point += 1) {
      const angle = (point / segments) * Math.PI * 2;
      const wobble =
        Math.sin(angle * 3 + ring * 0.72) * 0.75 +
        Math.sin(angle * 7 - ring * 0.34) * 0.26 +
        Math.cos(angle * 2.3 + ring) * 0.5;
      const currentRadius = radius + wobble * 1.9;
      const x = Math.cos(angle) * currentRadius * 1.15;
      const z = Math.sin(angle) * currentRadius;
      if (point > 0) {
        pushSeg(
          scene.contours,
          previousX,
          0.1 + Math.sin(angle * 2 + ring) * 0.1,
          previousZ,
          x,
          0.1 + Math.sin(angle * 2 + ring) * 0.1,
          z,
          0.14 + (1 - ring / rings) * 0.12,
          3,
          1.7,
          ring * 0.62 + angle,
        );
      }
      previousX = x;
      previousZ = z;
    }
  }
}

function createScene(): Scene {
  const scene: Scene = {
    city: [],
    bridge: [],
    network: [],
    contours: [],
    windows: [],
    beacons: [],
    dust: [],
    nodes: [],
    packets: [],
  };
  const rng = mulberry32(202603);
  const buildings: Building[] = [];

  for (const side of [-1, 1]) {
    for (let row = 0; row < 8; row += 1) {
      const z = 15 - row * 12.5 + rng() * 4;
      for (let column = 0; column < 2; column += 1) {
        if (column === 1 && rng() > 0.56) continue;
        const x = side * (6.8 + column * 8.8 + rng() * 3.2);
        const w = 3.6 + rng() * 4.2;
        const d = 4 + rng() * 5.4;
        let h = 10 + Math.pow(rng(), 1.8) * 30;
        if (rng() > 0.88) h += 16 + rng() * 12;
        buildings.push({ x, z, w, d, h });
      }
    }
  }

  for (let index = 0; index < 15; index += 1) {
    buildings.push({
      x: (rng() - 0.5) * 82,
      z: -102 - rng() * 58,
      w: 3 + rng() * 5,
      d: 3 + rng() * 5,
      h: 14 + rng() * 44,
    });
  }

  for (const building of buildings) {
    const near = building.z > -70 && Math.abs(building.x) < 24;
    buildBuilding(building, scene, rng, near, building.z > -96);
  }

  addMonument(scene);
  addBridge(scene);
  addContours(scene);

  const networkBuildings = buildings
    .filter((building) => building.h > 18 && building.z > -82)
    .sort((a, b) => a.z - b.z)
    .filter((_, index) => index % 3 === 0)
    .slice(0, 15);

  networkBuildings.forEach((building) => {
    scene.nodes.push({ x: building.x, y: building.h + 2.1, z: building.z });
  });

  networkBuildings.forEach((_, index) => {
    if (index === 0) return;
    const node = scene.nodes[index];
    const previousNode = scene.nodes[index - 1];
    pushSeg(
      scene.network,
      previousNode.x,
      previousNode.y,
      previousNode.z,
      node.x,
      node.y,
      node.z,
      0.42,
      2,
      0.7,
      index * 0.73,
    );
    scene.packets.push({
      ax: previousNode.x,
      ay: previousNode.y,
      az: previousNode.z,
      bx: node.x,
      by: node.y,
      bz: node.z,
      phase: index * 0.37,
    });
    if (index % 3 === 0) {
      const crossIndex = Math.min(networkBuildings.length - 1, index + 2);
      const cross = scene.nodes[crossIndex];
      pushSeg(scene.network, node.x, node.y, node.z, cross.x, cross.y, cross.z, 0.25, 2, 0.85, index);
    }
  });

  for (let index = 0; index < 76; index += 1) {
    scene.dust.push({
      x: (rng() - 0.5) * 70,
      y: rng() * 42 + 1,
      z: 18 - rng() * 115,
      phase: rng() * 12,
      alpha: 0.08 + rng() * 0.18,
    });
  }

  return scene;
}

function sampleCamera(progress: number) {
  let index = 0;
  for (let i = 0; i < CAMERA_KEYS.length - 1; i += 1) {
    if (progress >= CAMERA_KEYS[i].at && progress <= CAMERA_KEYS[i + 1].at) {
      index = i;
      break;
    }
    if (progress > CAMERA_KEYS[CAMERA_KEYS.length - 1].at) {
      index = CAMERA_KEYS.length - 2;
    }
  }
  const current = CAMERA_KEYS[index];
  const next = CAMERA_KEYS[index + 1] ?? current;
  const range = Math.max(0.0001, next.at - current.at);
  const t = smoothstep(0, 1, clamp((progress - current.at) / range, 0, 1));
  return {
    radius: lerp(current.radius, next.radius, t),
    height: lerp(current.height, next.height, t),
    lookY: lerp(current.lookY, next.lookY, t),
    bridge: lerp(current.bridge, next.bridge, t),
    network: lerp(current.network, next.network, t),
    contour: lerp(current.contour, next.contour, t),
  };
}

function slopeGlyph(dx: number, dy: number) {
  const absX = Math.abs(dx);
  const absY = Math.abs(dy);
  if (absX > absY * 1.8) return 45;
  if (absY > absX * 1.8) return 124;
  return dx * dy < 0 ? 47 : 92;
}

export default function AsciiCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<RenderMode>("halftone");
  const [densityIndex, setDensityIndex] = useState(DEFAULT_DENSITY_INDEX);
  const modeRef = useRef<RenderMode>(mode);
  const densityRef = useRef<number>(DENSITY_STEPS[densityIndex]);
  const resizeRef = useRef<() => void>(() => {});
  const redrawRef = useRef<() => void>(() => {});

  const changeMode = (next: RenderMode) => {
    setMode(next);
    modeRef.current = next;
    redrawRef.current();
  };

  const changeDensity = (delta: number) => {
    const next = Math.min(
      DENSITY_STEPS.length - 1,
      Math.max(0, densityIndex + delta),
    );
    if (next === densityIndex) return;
    setDensityIndex(next);
    densityRef.current = DENSITY_STEPS[next];
    resizeRef.current();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const mainCtx = canvas.getContext("2d", { alpha: false });
    if (!mainCtx) return;
    const canvasEl: HTMLCanvasElement = canvas;
    const buffer = document.createElement("canvas");
    const ctx = buffer.getContext("2d");
    if (!ctx) return;
    const drawCtx: CanvasRenderingContext2D = ctx;
    const compositeCtx: CanvasRenderingContext2D = mainCtx;

    const scene = createScene();
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedQuery.matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let cellWidth = 8;
    let cellHeight = 10;
    let fontPx = 11;
    let code = new Uint8Array(0);
    let depth = new Float32Array(0);
    let alpha = new Float32Array(0);
    let signal = new Uint8Array(0);
    let frame = 0;
    let fontFamily = "monospace";
    let targetProgress = 0;
    let progress = 0;
    let scrollRange = 1;
    let resizeFrame = 0;
    let visible = true;
    let start = performance.now();
    let lastTime = start;

    const pointer = {
      active: false,
      x: 0,
      y: 0,
      smoothX: 0,
      smoothY: 0,
    };

    const grayBuckets: number[][] = GRAY_BUCKETS.map(() => []);
    const orangeBuckets: number[][] = ORANGE_BUCKETS.map(() => []);

    const cam: Camera = {
      cos: 1,
      sin: 0,
      height: 0,
      depth: 0,
      fy: 0,
      fz: -1,
      focal: 1,
      cx: 0,
      cy: 0,
    };

    const viewA: ViewPoint = { x: 0, y: 0, z: 0 };
    const viewB: ViewPoint = { x: 0, y: 0, z: 0 };
    const viewP: ViewPoint = { x: 0, y: 0, z: 0 };

    function getFontFamily() {
      const stack = getComputedStyle(document.documentElement)
        .getPropertyValue("--font-jetbrains")
        .trim();
      return stack ? `${stack}, ui-monospace, monospace` : "ui-monospace, monospace";
    }

    function sizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = Math.max(1, Math.round(width * dpr));
      canvasEl.height = Math.max(1, Math.round(height * dpr));
      canvasEl.style.width = `${width}px`;
      canvasEl.style.height = `${height}px`;
      buffer.width = canvasEl.width;
      buffer.height = canvasEl.height;
      drawCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const density = densityRef.current || 1;
      fontPx =
        (width < 640
          ? clamp(width / 74, 6, 8)
          : clamp(width / 218, 7.5, 11)) / density;
      fontPx = clamp(fontPx, 3.2, 16);
      fontFamily = getFontFamily();
      drawCtx.font = `${fontPx}px ${fontFamily}`;
      cellWidth = Math.max(fontPx * 0.54, drawCtx.measureText("MMMMMMMMMM").width / 10);
      cellHeight = fontPx * 1.07;
      cols = Math.ceil(width / cellWidth);
      rows = Math.ceil(height / cellHeight);

      const count = cols * rows;
      code = new Uint8Array(count);
      depth = new Float32Array(count);
      alpha = new Float32Array(count);
      signal = new Uint8Array(count);

      scrollRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetProgress = clamp(window.scrollY / scrollRange, 0, 1);
      progress = targetProgress;
      pointer.smoothX = pointer.x || width * 0.5;
      pointer.smoothY = pointer.y || height * 0.5;
    }

    function updateScroll() {
      scrollRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetProgress = clamp(window.scrollY / scrollRange, 0, 1);
    }

    function plotPoint(
      screenX: number,
      screenY: number,
      viewZ: number,
      charCode: number,
      cellAlpha: number,
      isSignal = false,
    ) {
      const col = Math.floor(screenX / cellWidth);
      const row = Math.floor(screenY / cellHeight);
      if (col < 0 || row < 0 || col >= cols || row >= rows) return;
      const index = row * cols + col;
      if (viewZ >= depth[index]) return;
      depth[index] = viewZ;
      code[index] = charCode;
      alpha[index] = cellAlpha;
      signal[index] = isSignal ? 1 : 0;
    }

    function toView(x: number, y: number, z: number, output: ViewPoint) {
      const rotatedX = x * cam.cos - z * cam.sin;
      const rotatedZ = x * cam.sin + z * cam.cos;
      const relY = y - cam.height;
      const relZ = rotatedZ - cam.depth;
      output.x = rotatedX;
      output.y = relY * -cam.fz + relZ * cam.fy;
      output.z = relY * cam.fy + relZ * cam.fz;
    }

    function projectPoint(x: number, y: number, z: number, output: ViewPoint) {
      toView(x, y, z, output);
      if (output.z <= NEAR) return false;
      const screenX = cam.cx + (output.x * cam.focal) / output.z;
      const screenY = cam.cy - (output.y * cam.focal) / output.z;
      output.x = screenX;
      output.y = screenY;
      return true;
    }

    function fogAlpha(viewZ: number) {
      return 1 - smoothstep(30, 135, viewZ) * 0.9;
    }

    function drawSegment(segment: Seg, weight: number, elapsed: number) {
      if (weight < 0.004) return;

      toView(segment.ax, segment.ay, segment.az, viewA);
      toView(segment.bx, segment.by, segment.bz, viewB);

      if (viewA.z <= NEAR && viewB.z <= NEAR) return;
      if (viewA.z <= NEAR) {
        const t = (NEAR - viewA.z) / (viewB.z - viewA.z);
        viewA.x = lerp(viewA.x, viewB.x, t);
        viewA.y = lerp(viewA.y, viewB.y, t);
        viewA.z = NEAR;
      } else if (viewB.z <= NEAR) {
        const t = (NEAR - viewB.z) / (viewA.z - viewB.z);
        viewB.x = lerp(viewB.x, viewA.x, t);
        viewB.y = lerp(viewB.y, viewA.y, t);
        viewB.z = NEAR;
      }

      const ax = cam.cx + (viewA.x * cam.focal) / viewA.z;
      const ay = cam.cy - (viewA.y * cam.focal) / viewA.z;
      const bx = cam.cx + (viewB.x * cam.focal) / viewB.z;
      const by = cam.cy - (viewB.y * cam.focal) / viewB.z;
      const dx = bx - ax;
      const dy = by - ay;
      const screenLength = Math.hypot(dx, dy);
      if (screenLength < 0.5) return;

      const averageDepth = (viewA.z + viewB.z) * 0.5;
      const fade = fogAlpha(averageDepth);
      const wave =
        segment.style === 3
          ? 0.64 + 0.36 * Math.sin(elapsed * 0.9 + segment.phase * 1.7)
          : 1;
      const segmentAlpha = segment.alpha * weight * fade * wave;
      if (segmentAlpha < 0.025) return;

      const steps = clamp(
        Math.ceil(screenLength / (Math.min(cellWidth, cellHeight) * segment.sample)),
        1,
        260,
      );
      const baseGlyph =
        segment.style === 3 ? 58 : slopeGlyph(dx, dy);

      for (let step = 0; step <= steps; step += 1) {
        const t = step / steps;
        const x = ax + dx * t;
        const y = ay + dy * t;
        if (x < -cellWidth || x > width + cellWidth || y < -cellHeight || y > height + cellHeight) {
          continue;
        }
        const z = viewA.z + (viewB.z - viewA.z) * t;
        let glyph = baseGlyph;
        if (segment.style === 2) {
          if (step % 7 === 0) glyph = 43;
          else if (step % 5 === 0) glyph = 58;
        } else if (segment.style === 1) {
          glyph = step % 6 === 0 ? 58 : 46;
        } else if (segment.style === 3) {
          glyph = step % 5 === 0 ? 46 : 58;
        }
        plotPoint(x, y, z, glyph, segmentAlpha);
      }
    }

    function drawWindow(point: WindowPoint, cityWeight: number, elapsed: number) {
      const glow = Math.sin(elapsed * 0.45 + point.phase) > -0.42;
      if (!glow) return;
      if (!projectPoint(point.x, point.y, point.z, viewP)) return;
      const depthFade = fogAlpha(viewP.z);
      const cellAlpha = point.alpha * cityWeight * depthFade * (0.68 + 0.32 * Math.sin(elapsed * 0.8 + point.phase));
      plotPoint(viewP.x, viewP.y, viewP.z, point.glyph, cellAlpha);
    }

    function drawBeacon(beacon: Beacon, elapsed: number) {
      const on = Math.sin(elapsed * 1.5 + beacon.phase) > -0.2;
      if (!on) return;
      if (!projectPoint(beacon.x, beacon.y, beacon.z, viewP)) return;
      if (viewP.z > 125) return;
      plotPoint(viewP.x, viewP.y, viewP.z, 43, 0.9, true);
    }

    function drawDust(point: DustPoint, elapsed: number, cityWeight: number) {
      const driftX = point.x + Math.sin(elapsed * 0.12 + point.phase) * 0.7;
      const driftY = point.y + Math.sin(elapsed * 0.18 + point.phase * 1.4) * 0.5;
      if (!projectPoint(driftX, driftY, point.z, viewP)) return;
      if (viewP.z > 130) return;
      plotPoint(viewP.x, viewP.y, viewP.z, 46, point.alpha * cityWeight);
    }

    function drawPacket(packet: Packet, networkWeight: number, elapsed: number) {
      if (networkWeight < 0.06) return;
      const t = (elapsed * 0.09 + packet.phase) % 1;
      const x = lerp(packet.ax, packet.bx, t);
      const y = lerp(packet.ay, packet.by, t);
      const z = lerp(packet.az, packet.bz, t);
      if (!projectPoint(x, y, z, viewP)) return;
      if (viewP.z > 120) return;
      plotPoint(viewP.x, viewP.y, viewP.z, 35, 0.8 * networkWeight, true);
    }

    function drawCursorHeat(elapsed: number) {
      const pointerX = pointer.smoothX / cellWidth;
      const pointerY = pointer.smoothY / cellHeight;
      const radius = clamp(Math.min(cols, rows) * 0.11, 4.8, 12);
      const radiusSq = radius * radius;
      const pointerActive = pointer.active;

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const index = row * cols + col;
          let glyph = code[index];
          if (glyph === 0) continue;

          const baseAlpha = alpha[index];
          let heat = 0;
          if (pointerActive) {
            const dx = col + 0.5 - pointerX;
            const dy = row + 0.5 - pointerY;
            const distanceSq = dx * dx + dy * dy;
            heat = Math.exp(-distanceSq / (radiusSq * 0.58));
            const ringDistance = Math.abs(Math.sqrt(distanceSq) - (radius * 0.7 + Math.sin(elapsed * 2.3) * 1.6));
            if (ringDistance < 0.9) heat = Math.max(heat, 0.35 * (1 - ringDistance / 0.9));
          }

          const wave = Math.sin(col * 0.17 - elapsed * 1.05 + row * 0.11);
          const scanPosition = ((elapsed * 0.04) % 1.2) * cols;
          const scan = Math.max(0, 1 - Math.abs(col - scanPosition) / 2.8) * 0.22;

          if (heat > 0.22) {
            const flicker = hash(col, row, Math.floor(elapsed * 7));
            if (heat > 0.62 || flicker > 0.76) {
              glyph = DENSITY_CHARS[Math.min(DENSITY_CHARS.length - 1, Math.floor(heat * 4 + flicker * 2))];
            } else if (flicker > 0.42) {
              glyph = 43;
            }
          } else if (wave > 0.965 && baseAlpha < 0.32 && hash(col, row, Math.floor(elapsed * 3)) > 0.55) {
            glyph = 43;
          }

          let luminance = baseAlpha * (0.82 + Math.max(0, wave) * 0.23 + scan) + heat * 0.95;
          if (signal[index]) luminance = Math.max(luminance, 0.74);
          const isOrange = signal[index] === 1 || heat > 0.19;

          if (isOrange) {
            const bucket = clamp(Math.floor(luminance * ORANGE_BUCKETS.length), 0, ORANGE_BUCKETS.length - 1);
            const target = orangeBuckets[bucket];
            target.push(
              (col + 0.5) * cellWidth,
              (row + 0.5) * cellHeight,
              glyph,
            );
          } else {
            const bucket = clamp(Math.floor(luminance * GRAY_BUCKETS.length), 0, GRAY_BUCKETS.length - 1);
            const target = grayBuckets[bucket];
            target.push(
              (col + 0.5) * cellWidth,
              (row + 0.5) * cellHeight,
              glyph,
            );
          }
        }
      }
    }

    function render(elapsed: number) {
      if (reduced) {
        progress = targetProgress;
      } else {
        progress = lerp(progress, targetProgress, 0.075);
      }

      pointer.smoothX = lerp(pointer.smoothX, pointer.x || width * 0.5, 0.18);
      pointer.smoothY = lerp(pointer.smoothY, pointer.y || height * 0.5, 0.18);

      const path = sampleCamera(progress);
      const orbit = -0.34 + Math.sin(elapsed * 0.055) * 0.1 + progress * 1.62 + (pointer.active ? (pointer.smoothX / width - 0.5) * 0.04 : 0);
      const cameraHeight = path.height + Math.sin(elapsed * 0.19) * 0.24;
      const cameraRadius = path.radius + Math.sin(elapsed * 0.13 + 1.4) * 0.45;
      const lookY = path.lookY + Math.sin(elapsed * 0.17 + 0.5) * 0.2;
      const forwardY = lookY - cameraHeight;
      const forwardZ = -cameraRadius;
      const forwardLength = Math.hypot(forwardY, forwardZ);

      cam.cos = Math.cos(orbit);
      cam.sin = Math.sin(orbit);
      cam.height = cameraHeight;
      cam.depth = cameraRadius;
      cam.fy = forwardY / forwardLength;
      cam.fz = forwardZ / forwardLength;
      const aspect = width / height;
      const focalFactor = clamp(aspect / 1.25, 0.55, 1.03);
      cam.focal = ((height * 0.5) / Math.tan((56 * Math.PI) / 360)) * focalFactor;
      cam.cx = width * 0.5;
      cam.cy = height * 0.5;

      depth.fill(10000);
      code.fill(0);
      alpha.fill(0);
      signal.fill(0);

      const cityWeight = 1 - path.network * 0.14 - path.contour * 0.06;

      for (let index = 0; index < scene.city.length; index += 1) {
        drawSegment(scene.city[index], cityWeight, elapsed);
      }

      if (path.bridge > 0.005) {
        for (let index = 0; index < scene.bridge.length; index += 1) {
          drawSegment(scene.bridge[index], path.bridge, elapsed);
        }
      }

      if (path.network > 0.005) {
        for (let index = 0; index < scene.network.length; index += 1) {
          drawSegment(scene.network[index], path.network, elapsed);
        }
        for (let index = 0; index < scene.nodes.length; index += 1) {
          const node = scene.nodes[index];
          if (projectPoint(node.x, node.y, node.z, viewP) && viewP.z < 120) {
            plotPoint(viewP.x, viewP.y, viewP.z, 43, 0.7 * path.network);
            plotPoint(viewP.x + cellWidth, viewP.y, viewP.z, 45, 0.26 * path.network);
            plotPoint(viewP.x - cellWidth, viewP.y, viewP.z, 45, 0.26 * path.network);
          }
        }
        for (let index = 0; index < scene.packets.length; index += 1) {
          drawPacket(scene.packets[index], path.network, elapsed);
        }
      }

      if (path.contour > 0.005) {
        for (let index = 0; index < scene.contours.length; index += 1) {
          drawSegment(scene.contours[index], path.contour, elapsed);
        }
      }

      for (let index = 0; index < scene.windows.length; index += 1) {
        drawWindow(scene.windows[index], cityWeight, elapsed);
      }

      for (let index = 0; index < scene.dust.length; index += 1) {
        drawDust(scene.dust[index], elapsed, 0.6 + 0.4 * cityWeight);
      }

      for (let index = 0; index < scene.beacons.length; index += 1) {
        drawBeacon(scene.beacons[index], elapsed);
      }

      for (let index = 0; index < grayBuckets.length; index += 1) {
        grayBuckets[index].length = 0;
      }
      for (let index = 0; index < orangeBuckets.length; index += 1) {
        orangeBuckets[index].length = 0;
      }

      drawCursorHeat(elapsed);

      drawCtx.clearRect(0, 0, width, height);
      drawCtx.font = `${fontPx}px ${fontFamily}`;
      drawCtx.textAlign = "center";
      drawCtx.textBaseline = "middle";

      const minCell = Math.min(cellWidth, cellHeight);
      const maxRadius = minCell * 0.52;

      const paintDots = (
        buckets: number[][],
        alphas: string[],
        color: string,
      ) => {
        for (let bucket = 0; bucket < buckets.length; bucket += 1) {
          const data = buckets[bucket];
          if (data.length === 0) continue;
          const coverage = (bucket + 1) / buckets.length;
          const radius = maxRadius * Math.sqrt(coverage);
          drawCtx.fillStyle = `rgba(${color},${alphas[bucket]})`;
          drawCtx.beginPath();
          for (let index = 0; index < data.length; index += 3) {
            const x = data[index];
            const y = data[index + 1];
            drawCtx.moveTo(x + radius, y);
            drawCtx.arc(x, y, radius, 0, Math.PI * 2);
          }
          drawCtx.fill();
        }
      };

      const paintGlyphs = (
        buckets: number[][],
        alphas: string[],
        color: string,
      ) => {
        for (let bucket = 0; bucket < buckets.length; bucket += 1) {
          const data = buckets[bucket];
          if (data.length === 0) continue;
          drawCtx.fillStyle = `rgba(${color},${alphas[bucket]})`;
          for (let index = 0; index < data.length; index += 3) {
            drawCtx.fillText(
              String.fromCharCode(data[index + 2]),
              data[index],
              data[index + 1],
            );
          }
        }
      };

      const painter = modeRef.current === "ascii" ? paintGlyphs : paintDots;
      painter(grayBuckets, GRAY_BUCKETS, "244,244,244");
      painter(orangeBuckets, ORANGE_BUCKETS, "255,69,0");

      compositeCtx.setTransform(1, 0, 0, 1, 0, 0);
      compositeCtx.fillStyle = "#0A0A0A";
      compositeCtx.fillRect(0, 0, canvasEl.width, canvasEl.height);
      compositeCtx.drawImage(buffer, 0, 0);
    }

    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      if (!visible) {
        lastTime = now;
        return;
      }
      if (now - lastTime < 13) return;
      lastTime = now;
      render((now - start) / 1000);
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      pointer.active = true;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    function onScroll() {
      updateScroll();
      if (reduced) {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(() => {
          updateScroll();
          render(0);
        });
      }
    }

    function onResize() {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        sizeCanvas();
        updateScroll();
        if (reduced) render(0);
      });
    }

    function onVisibilityChange() {
      visible = !document.hidden;
      if (visible && !reduced) {
        lastTime = performance.now();
      }
    }

    function onReducedChange(event: MediaQueryListEvent) {
      reduced = event.matches;
      if (reduced) {
        cancelAnimationFrame(frame);
        frame = 0;
        render(0);
      } else {
        start = performance.now();
        lastTime = start;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(loop);
      }
    }

    resizeRef.current = () => {
      sizeCanvas();
      if (reduced) render(0);
    };
    redrawRef.current = () => {
      if (reduced) render(0);
    };

    sizeCanvas();
    updateScroll();
    render(0);

    if (!reduced) {
      frame = requestAnimationFrame(loop);
    }

    document.fonts?.ready.then(() => {
      fontFamily = getFontFamily();
      sizeCanvas();
      if (reduced) render(0);
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedQuery.addEventListener("change", onReducedChange);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      resizeRef.current = () => {};
      redrawRef.current = () => {};
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedQuery.removeEventListener("change", onReducedChange);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="ascii-canvas" aria-hidden="true" />

      <div className="fixed bottom-20 right-3 z-40 select-none border border-bone/20 bg-ink/85 px-2.5 py-2 font-mono backdrop-blur-[6px] md:bottom-5 md:right-5">
        <div className="flex items-center gap-2">
          <span className="text-[8px] tracking-[0.14em] text-bone/40">MODO</span>
          <span className="h-2.5 w-px bg-bone/15" aria-hidden="true" />
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => changeMode("ascii")}
              aria-pressed={mode === "ascii"}
              className={`px-2 py-1 text-[8px] tracking-[0.12em] transition-colors ${
                mode === "ascii"
                  ? "bg-signal text-ink"
                  : "text-bone/50 hover:text-bone"
              }`}
            >
              ASCII
            </button>
            <button
              type="button"
              onClick={() => changeMode("halftone")}
              aria-pressed={mode === "halftone"}
              className={`px-2 py-1 text-[8px] tracking-[0.12em] transition-colors ${
                mode === "halftone"
                  ? "bg-signal text-ink"
                  : "text-bone/50 hover:text-bone"
              }`}
            >
              HALFTONE
            </button>
          </div>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-2">
          <span className="text-[8px] tracking-[0.14em] text-bone/40">
            DENSIDADE
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => changeDensity(-1)}
              disabled={densityIndex === 0}
              aria-label="Diminuir densidade"
              className="flex h-5 w-5 items-center justify-center border border-bone/20 text-[11px] leading-none text-bone/70 transition-colors hover:border-signal hover:text-signal disabled:cursor-not-allowed disabled:opacity-30"
            >
              −
            </button>
            <span className="w-8 text-center text-[9px] tabular-nums text-bone/70">
              {DENSITY_STEPS[densityIndex]}x
            </span>
            <button
              type="button"
              onClick={() => changeDensity(1)}
              disabled={densityIndex === DENSITY_STEPS.length - 1}
              aria-label="Aumentar densidade"
              className="flex h-5 w-5 items-center justify-center border border-bone/20 text-[11px] leading-none text-bone/70 transition-colors hover:border-signal hover:text-signal disabled:cursor-not-allowed disabled:opacity-30"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
