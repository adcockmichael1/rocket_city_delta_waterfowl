/*
 * Rocket City migration globe.
 * Engine: GetLayers Dot Globe ("Paper" look), files in this folder copied verbatim.
 * Our additions: Delta colours, a fixed North America camera that the page scroll
 * drives, and a flight path from Delta Marsh, Manitoba to Huntsville, Alabama.
 */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createScene } from "./scene";
import { R, REF, flatSegs, generate, gridLines, ll } from "./geo";
import { buildAtlas } from "./shapes";
import type { DotGlobeSettings } from "./types";

const GLOBE: DotGlobeSettings = {
  style: "dots", sunAz: -35, sunEl: 18, clouds: 0.55, cloudSpeed: 0.6, nightLights: true, stars: false,
  landCol: "#e7e3d8", oceanCol: "#2b4c7e", outline: true, outlineCol: "#1d2a44", shade: 0.6, lineW: 1.4,
  landFill: 0.08, scan: 0.7, rim: 0.7,
  shape: "circle", density: 16000, dist: "fib", size: 2.6, variation: 0.5, opacity: 1, back: 0.04, twinkle: 0,
  colorMode: "solid", colA: "#202945", colB: "#006aa7", mix: 0.25,
  grid: true, meridians: true, parallels: true, gridStep: 15, gridOp: 0.14, gridBack: 0.02, gridCol: "#202945",
  fill: true, fillCol: "#ffffff", fillOp: 0.78, glow: 0, glowCol: "#6f86ff", bg: "#f5f3ed",
  autorotate: false, speed: 0.4, transparentExport: true,
};

const MARSH: [number, number] = [-98.38, 50.18]; // Delta Marsh, Manitoba
const HSV: [number, number] = [-86.59, 34.73];   // Huntsville, Alabama
const START = { lon: -97, lat: 46, dist: 410 };
const END = { lon: -90, lat: 40, dist: 345 };

export interface MountOptions {
  labels?: { from?: HTMLElement | null; to?: HTMLElement | null };
}
export interface GlobeHandle { setProgress: (p: number) => void; dispose: () => void; }

function greatCircle(a: [number, number], b: [number, number], n: number): THREE.Vector3[] {
  const va = new THREE.Vector3(...ll(a[0], a[1])), vb = new THREE.Vector3(...ll(b[0], b[1]));
  const omega = va.angleTo(vb), pts: THREE.Vector3[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const v = va.clone().multiplyScalar(Math.sin((1 - t) * omega) / Math.sin(omega))
      .add(vb.clone().multiplyScalar(Math.sin(t * omega) / Math.sin(omega)));
    pts.push(v.normalize().multiplyScalar(R * (1.006 + 0.075 * Math.sin(Math.PI * t))));
  }
  return pts;
}

export function mount(box: HTMLElement, canvas: HTMLCanvasElement, opts: MountOptions = {}): GlobeHandle {
  const s = GLOBE;
  const api = createScene(THREE, OrbitControls, canvas, R, REF);
  // The page scroll drives the camera; no drag or wheel capture.
  api.controls.enabled = false;
  canvas.style.touchAction = "pan-y";
  const pts = generate(s.density, s.dist);
  api.setPoints(pts.pos, pts.scale, pts.rand);
  api.setGrid(flatSegs(gridLines(s.gridStep, s.meridians, s.parallels)));
  api.set(s, true);
  let alive = true;
  void buildAtlas(s.shape).then((a) => { if (alive) { api.setAtlas(a.canvas, a.cols, a.rows, a.n); api.renderOnce(); } });

  // Flight path: a tube along the great circle, drawn by progress.
  const curve = new THREE.CatmullRomCurve3(greatCircle(MARSH, HSV, 64));
  const TUB = 160, RAD = 6;
  const tubeGeo = new THREE.TubeGeometry(curve, TUB, 0.7, RAD, false);
  const tube = new THREE.Mesh(tubeGeo, new THREE.MeshBasicMaterial({ color: "#006aa7" }));
  tube.renderOrder = 5; api.scene.add(tube);
  // Head of the path: a small navy bead that travels with it.
  const head = new THREE.Mesh(new THREE.SphereGeometry(1.5, 16, 12), new THREE.MeshBasicMaterial({ color: "#202945" }));
  head.renderOrder = 6; api.scene.add(head);
  // End points: flat discs on the surface with a white keyline.
  const dot = (lonlat: [number, number], col: string) => {
    const g = new THREE.Group();
    const n = new THREE.Vector3(...ll(lonlat[0], lonlat[1]));
    const ring = new THREE.Mesh(new THREE.CircleGeometry(3.1, 32), new THREE.MeshBasicMaterial({ color: "#ffffff" }));
    const core = new THREE.Mesh(new THREE.CircleGeometry(2.2, 32), new THREE.MeshBasicMaterial({ color: col }));
    core.position.z = 0.05;
    g.add(ring, core);
    g.position.copy(n.clone().multiplyScalar(R * 1.004));
    g.lookAt(n.clone().multiplyScalar(R * 2));
    g.renderOrder = 7; ring.renderOrder = 7; core.renderOrder = 8;
    api.scene.add(g);
    return n.multiplyScalar(R * 1.004);
  };
  const fromPos = dot(MARSH, "#202945");
  const toPos = dot(HSV, "#006aa7");
  const toMarker = api.scene.children[api.scene.children.length - 1];
  toMarker.visible = false;

  const dirOf = (lon: number, lat: number) => new THREE.Vector3(...ll(lon, lat)).normalize();
  const dA = dirOf(START.lon, START.lat), dB = dirOf(END.lon, END.lat);
  const q = new THREE.Quaternion().setFromUnitVectors(dA, dB);
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  let progress = 0;
  const v = new THREE.Vector3();
  function place(el: HTMLElement | null | undefined, p: THREE.Vector3, show: boolean) {
    if (!el) return;
    v.copy(p).project(api.camera);
    const facing = p.clone().normalize().dot(api.camera.position.clone().normalize()) > 0.15;
    el.style.transform = `translate(${((v.x + 1) / 2) * box.clientWidth}px, ${((1 - v.y) / 2) * box.clientHeight}px)`;
    el.classList.toggle("on", show && facing);
  }
  function render() {
    const k = ease(Math.min(1, Math.max(0, progress)));
    const dir = dA.clone().applyQuaternion(new THREE.Quaternion().slerp(q, k));
    const dist = START.dist + (END.dist - START.dist) * k;
    api.camera.position.copy(dir.multiplyScalar(dist));
    api.camera.lookAt(0, 0, 0);
    // Path draws over the middle of the scroll (15% → 85%).
    const d = Math.min(1, Math.max(0, (progress - 0.12) / 0.7));
    const segs = Math.round(d * TUB);
    tubeGeo.setDrawRange(0, segs * RAD * 6);
    head.visible = d > 0.01 && d < 0.999;
    head.position.copy(curve.getPointAt(Math.max(0.001, d)));
    toMarker.visible = d >= 0.999;
    api.frame(0);
    place(opts.labels?.from, fromPos, true);
    place(opts.labels?.to, toPos, d >= 0.999);
  }

  // Dot sprites are sized in pixels, so scale them with the box (tuned at 680px tall).
  const fit = () => {
    api.resize(box.clientWidth, box.clientHeight);
    const k = Math.min(1.15, Math.max(0.4, box.clientHeight / 680));
    api.set({ ...s, size: s.size * k }, true);
    render();
  };
  const ro = new ResizeObserver(fit);
  ro.observe(box);
  fit();

  let queued = 0;
  return {
    setProgress(p: number) {
      progress = p;
      if (!queued) queued = requestAnimationFrame(() => { queued = 0; if (alive) render(); });
    },
    dispose() { alive = false; ro.disconnect(); api.dispose(); },
  };
}

(window as unknown as { RCGlobe: { mount: typeof mount } }).RCGlobe = { mount };
