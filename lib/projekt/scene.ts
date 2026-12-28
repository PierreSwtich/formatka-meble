import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { DECORS, layout, type DecorId, type Design } from "./model";
import { buildParts, type Compartment, type Part } from "./parts";

const MM = 0.001;
const ANIM_MS = 520;

export interface SceneOptions {
  /** false = nieruchoma kamera (pierwszy ekran strony). */
  orbit?: boolean;
  wall: string;
  floor: string;
  selection: string;
  /** Książki i wazony na otwartych półkach. */
  props?: boolean;
  onPick?: (moduleId: string | null) => void;
  onRender?: () => void;
}

/** Ustawienie kadru: gdzie na ekranie ma stać mebel (ułamki szerokości i wysokości). */
export interface Frame { left: number; right: number; bottom: number; top: number }

type Opening = { node: THREE.Object3D; kind: "left" | "right" | "drawer"; depth: number; moduleId: string };

export class FurnitureScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(32, 1, 0.05, 60);
  private controls?: OrbitControls;
  private furniture = new THREE.Group();
  private room = new THREE.Group();
  private outline?: THREE.LineSegments;
  private materials = new Map<string, THREE.MeshStandardMaterial>();
  private openings: Opening[] = [];
  private openAmount = 0;
  private openTarget = 0;
  private openOnly: string | null = null;
  private raf = 0;
  private last = 0;
  private design?: Design;
  private wallMat: THREE.MeshStandardMaterial;
  private sideMat: THREE.MeshBasicMaterial;
  private floorMat: THREE.MeshStandardMaterial;
  private sun: THREE.DirectionalLight;
  private size = { w: 1, h: 1 };
  private disposed = false;
  private reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  private env: THREE.Texture;

  constructor(private canvas: HTMLCanvasElement, private opts: SceneOptions) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: false });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    this.scene.environment = this.env;
    this.scene.environmentIntensity = 0.34;

    this.wallMat = new THREE.MeshStandardMaterial({ color: opts.wall, roughness: 1 });
    // Boczna ściana stoi tyłem do światła, więc dostaje stały, lekko ciemniejszy odcień.
    this.sideMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(opts.wall).multiplyScalar(0.8), toneMapped: false });
    this.floorMat = new THREE.MeshStandardMaterial({ color: opts.floor, roughness: 0.85 });
    this.scene.background = new THREE.Color(opts.wall);
    this.scene.add(this.room, this.furniture, new THREE.HemisphereLight("#ffffff", "#cfc6b8", 0.55));
    this.sun = new THREE.DirectionalLight("#fff6ea", 2.35);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.012;
    this.sun.shadow.radius = 5;
    this.scene.add(this.sun, this.sun.target);

    if (opts.orbit) {
      this.controls = new OrbitControls(this.camera, canvas);
      this.controls.enablePan = false;
      this.controls.enableDamping = !this.reduced;
      this.controls.dampingFactor = 0.12;
      this.controls.minPolarAngle = Math.PI * 0.2;
      this.controls.maxPolarAngle = Math.PI * 0.53;
      this.controls.minAzimuthAngle = -Math.PI * 0.42;
      this.controls.maxAzimuthAngle = Math.PI * 0.42;
      this.controls.addEventListener("change", () => this.invalidate());
      let down: { x: number; y: number } | null = null;
      canvas.addEventListener("pointerdown", (e) => (down = { x: e.clientX, y: e.clientY }));
      canvas.addEventListener("pointerup", (e) => {
        if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6) this.pick(e);
        down = null;
      });
    }
  }

  /** W edytorze środek ściany, na pierwszym ekranie lewa krawędź mebla (rośnie w prawo). */
  private originX(design?: Design) { return this.opts.orbit ? (design?.room.w ?? 0) / 2 : 0; }

  private material(decor: DecorId): THREE.MeshStandardMaterial {
    let m = this.materials.get(decor);
    if (!m) {
      const d = DECORS[decor];
      m = new THREE.MeshStandardMaterial({ color: d.wood ? "#ffffff" : d.hex, map: d.wood ? woodTexture(d.hex) : null, roughness: d.wood ? 0.62 : 0.55 });
      this.materials.set(decor, m);
    }
    return m;
  }

  private plain(key: string, color: string, roughness: number, metalness = 0) {
    let m = this.materials.get(key);
    if (!m) this.materials.set(key, (m = new THREE.MeshStandardMaterial({ color, roughness, metalness })));
    return m;
  }

  setDesign(design: Design, selected: string | null = null) {
    this.design = design;
    clear(this.furniture);
    this.openings = [];
    const cx = this.originX(design);
    const { parts, open } = buildParts(design);
    const groups = new Map<string, THREE.Group>();

    for (const p of parts) {
      const mesh = this.partMesh(p);
      const px = (p.x + p.w / 2 - cx) * MM, py = (p.y + p.h / 2) * MM, pz = (p.z + p.d / 2) * MM;
      mesh.userData.moduleId = p.moduleId;
      if (!p.group) {
        mesh.position.set(px, py, pz);
        this.furniture.add(mesh);
        continue;
      }
      let g = groups.get(p.group);
      if (!g) {
        g = new THREE.Group();
        groups.set(p.group, g);
        this.furniture.add(g);
        if (p.opens === "drawer") this.openings.push({ node: g, kind: "drawer", depth: p.role === "front" ? p.z : 400, moduleId: p.moduleId });
        else {
          // Oś obrotu drzwi leży na krawędzi z zawiasami.
          g.position.set((p.opens === "left" ? p.x : p.x + p.w) * MM - cx * MM, 0, p.z * MM);
          this.openings.push({ node: g, kind: p.opens!, depth: 0, moduleId: p.moduleId });
        }
        g.userData.origin = g.position.clone();
      }
      mesh.position.set(px, py, pz).sub(g.userData.origin as THREE.Vector3);
      g.add(mesh);
      if (p.role === "front") for (const h of this.handles(p, design)) {
        h.position.add(mesh.position);
        h.userData.moduleId = p.moduleId;
        g.add(h);
      }
    }
    if (this.opts.props && ["salon", "dziecko", "biuro", "wlasny"].includes(design.type)) this.addProps(open.filter((c) => !c.closed), cx);
    this.buildRoom(design);
    this.select(selected);
    this.applyOpen();
    this.invalidate();
  }

  private partMesh(p: Part): THREE.Object3D {
    if (p.role === "rod") {
      const g = new THREE.CylinderGeometry(p.h * MM / 2, p.h * MM / 2, p.w * MM, 16);
      g.rotateZ(Math.PI / 2);
      return shadow(new THREE.Mesh(g, this.plain("metal", "#b9bcbf", 0.3, 0.9)));
    }
    if (p.role === "sink") {
      const g = new THREE.Group();
      const rim = new THREE.Mesh(new THREE.BoxGeometry(p.w * MM, (p.h + 2) * MM, p.d * MM), this.plain("sink", "#c9ccce", 0.32, 0.75));
      const bowl = new THREE.Mesh(new THREE.BoxGeometry((p.w - 40) * MM, 4 * MM, (p.d - 40) * MM), this.plain("bowl", "#6f7476", 0.5, 0.5));
      bowl.position.y = (p.h / 2 + 1) * MM;
      const tap = new THREE.Group(), metal = this.plain("metal", "#b9bcbf", 0.3, 0.9);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 0.26, 16), metal);
      stem.position.y = 0.13;
      const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.19, 16), metal);
      spout.rotation.x = Math.PI / 2;
      spout.position.set(0, 0.25, 0.085);
      tap.add(stem, spout);
      tap.position.set(0, p.h / 2 * MM, (-p.d / 2 - 25) * MM);
      g.add(rim, bowl, tap);
      g.traverse(shadow);
      return g;
    }
    if (p.role === "oven") {
      const g = new THREE.Group();
      const glass = new THREE.Mesh(new THREE.BoxGeometry(p.w * MM, p.h * MM, p.d * MM), this.plain("oven", "#1c1e20", 0.18, 0.2));
      const bar = new THREE.Mesh(new THREE.BoxGeometry(p.w * 0.78 * MM, 14 * MM, 24 * MM), this.plain("metal", "#b9bcbf", 0.3, 0.9));
      bar.position.set(0, (p.h / 2 - 115) * MM, (p.d / 2 + 22) * MM);
      g.add(glass, bar);
      g.traverse(shadow);
      return g;
    }
    return shadow(new THREE.Mesh(boardGeometry(p), this.material(p.decor!)));
  }

  private handles(p: Part, design: Design): THREE.Mesh[] {
    const kind = design.finish.handle;
    if (kind === "brak") return [];
    const drawer = p.opens === "drawer";
    const metal = this.plain("handle", "#2d2f31", 0.45, 0.55);
    const front = (p.d / 2) * MM;
    if (kind === "galka") {
      const g = new THREE.CylinderGeometry(0.013, 0.010, 0.022, 20);
      g.rotateX(Math.PI / 2);
      const m = shadow(new THREE.Mesh(g, metal)) as THREE.Mesh;
      const low = p.y + p.h / 2 > 1300;
      m.position.set(drawer ? 0 : (p.w / 2 - 42) * MM * (p.opens === "left" ? 1 : -1), drawer ? 0 : knobY(p, low), front + 0.011);
      return [m];
    }
    const len = drawer ? Math.min(320, p.w * 0.5) : Math.min(260, p.h * 0.4);
    const m = shadow(new THREE.Mesh(new THREE.BoxGeometry(drawer ? len * MM : 0.010, drawer ? 0.010 : len * MM, 0.022), metal)) as THREE.Mesh;
    m.position.set(drawer ? 0 : (p.w / 2 - 38) * MM * (p.opens === "left" ? 1 : -1), drawer ? (p.h / 2 - 42) * MM : knobY(p, p.y + p.h / 2 > 1300, len), front + 0.011);
    return [m];
  }

  private addProps(list: Compartment[], cx: number) {
    const rnd = random(7);
    const palette = ["#e9e4da", "#5d8d8a", "#22418c", "#b8644a", "#3b3e42", "#d6b27c"];
    list.forEach((c, i) => {
      if (c.h < 170 || c.w < 220) return;
      if (i % 3 === 2) {
        const r = Math.min(75, c.h * 0.2), h = Math.min(c.h * 0.62, 280);
        const pts = [[0, 0], [r * 0.7, 0], [r, h * 0.35], [r * 0.45, h * 0.78], [r * 0.55, h]].map(([x, y]) => new THREE.Vector2(x * MM, y * MM));
        const v = shadow(new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(pts).getPoints(24), 32), this.plain("vase", "#e4ddd0", 0.7)));
        (v as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>).material.side = THREE.DoubleSide;
        v.position.set((c.x + c.w * 0.62 - cx) * MM, c.y * MM, c.d * 0.55 * MM);
        v.userData.moduleId = c.moduleId;
        this.furniture.add(v);
        return;
      }
      let x = c.x + 14;
      const end = c.x + c.w * (0.45 + rnd() * 0.3);
      while (x < end) {
        const w = 18 + rnd() * 24, h = Math.min(c.h - 40, 190 + rnd() * 90), d = 150 + rnd() * 40;
        const k = palette[Math.floor(rnd() * palette.length)];
        const b = shadow(new THREE.Mesh(new THREE.BoxGeometry((w - 1.5) * MM, h * MM, d * MM), this.plain("book" + k, k, 0.8)));
        b.position.set((x + w / 2 - cx) * MM, (c.y + h / 2) * MM, (c.d - 70 - d / 2) * MM);
        b.userData.moduleId = c.moduleId;
        this.furniture.add(b);
        x += w;
      }
    });
  }

  private buildRoom(design: Design) {
    clear(this.room);
    const W = design.room.w * MM, H = design.room.h * MM, D = design.room.d * MM;
    if (this.opts.orbit) {
      // Pokój z prawdziwymi wymiarami: ściana, podłoga i lewy bok.
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(W, H), this.wallMat);
      wall.position.set(0, H / 2, -0.001);
      const side = new THREE.Mesh(new THREE.PlaneGeometry(D, H), this.sideMat);
      side.rotation.y = Math.PI / 2;
      side.position.set(-W / 2 - 0.001, H / 2, D / 2);
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), this.floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, -0.001, D / 2);
      [wall, side, floor].forEach((m) => (m.receiveShadow = true));
      this.room.add(wall, side, floor);
    } else {
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), this.wallMat);
      wall.position.set(0, 10, -0.001);
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), this.floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, -0.001, 10);
      const skirting = new THREE.Mesh(new THREE.BoxGeometry(40, 0.07, 0.014), this.plain("skirting", "#f1f0ec", 0.7));
      skirting.position.set(0, 0.035, 0.007);
      [wall, floor, skirting].forEach((m) => (m.receiveShadow = true));
      this.room.add(wall, floor, skirting);
    }
    const s = Math.max(W, H, 2.5);
    const mid = this.opts.orbit ? 0 : W / 2;
    this.sun.position.set(mid - s * 0.8, H + 1.5, D * 0.3 + 1.7);
    this.sun.target.position.set(mid, H * 0.3, 0.2);
    const c = this.sun.shadow.camera;
    c.left = -s * 0.85; c.right = s * 0.85; c.top = s * 0.8; c.bottom = -s * 0.8; c.near = 0.1; c.far = 20;
    c.updateProjectionMatrix();
  }

  /** Kadr całej ściany (edytor). */
  frameRoom(view: "bok" | "przod" = "bok") {
    if (!this.design || !this.controls) return;
    const W = this.design.room.w * MM, H = this.design.room.h * MM;
    const target = new THREE.Vector3(0, H * 0.46, 0.25);
    const fov = THREE.MathUtils.degToRad(this.camera.fov);
    const fit = Math.max((H * 1.22) / (2 * Math.tan(fov / 2)), (W * 1.16) / (2 * Math.tan(fov / 2) * this.camera.aspect));
    const dir = view === "przod" ? new THREE.Vector3(0, 0.02, 1) : new THREE.Vector3(0.48, 0.2, 1);
    const dist = fit + (view === "przod" ? 0.45 : 0.9);
    this.controls.minDistance = 0.8;
    this.controls.maxDistance = dist * 1.7;
    this.controls.target.copy(target);
    this.camera.position.copy(target).addScaledVector(dir.normalize(), dist);
    this.controls.update();
    this.invalidate();
  }

  /** Nieruchomy kadr od frontu: stały odcinek ściany (mm) wpisany w podany prostokąt ekranu. */
  frameFixed(span: number, height: number, f: Frame) {
    const { w, h } = this.size;
    const boxW = (f.right - f.left) * w, boxH = (f.bottom - f.top) * h;
    const mmPerPx = Math.max(span / boxW, height / boxH);
    const viewH = mmPerPx * h * MM;
    const z = viewH / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov) / 2)) + 0.42;
    // Kamera na wysokości wzroku; przesunięcie kadru zamiast obrotu, więc piony zostają pionowe.
    const eye = 1.25;
    this.camera.position.set((span / 2) * MM, eye, z);
    this.camera.rotation.set(0, 0, 0);
    const midX = ((f.left + f.right) / 2 - 0.5) * w;
    const floorPx = h / 2 + (eye * h) / viewH;
    this.camera.setViewOffset(w, h, -midX, floorPx - f.bottom * h, w, h);
    this.camera.updateProjectionMatrix();
    this.invalidate();
  }

  resize(w: number, h: number) {
    if (!w || !h) return;
    this.size = { w, h };
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.invalidate();
  }

  /** Punkt w mm (x od lewej krawędzi ściany) na piksele płótna. */
  project(x: number, y: number, z: number) {
    const v = new THREE.Vector3((x - this.originX(this.design)) * MM, y * MM, z * MM).project(this.camera);
    return { x: ((v.x + 1) / 2) * this.size.w, y: ((1 - v.y) / 2) * this.size.h };
  }

  setOpen(open: boolean, only: string | null = null) {
    this.openTarget = open ? 1 : 0;
    if (open) this.openOnly = only;
    if (this.reduced) this.openAmount = this.openTarget;
    this.applyOpen();
    this.invalidate();
  }

  private applyOpen() {
    const e = this.openAmount;
    const t = e * e * (3 - 2 * e);
    for (const o of this.openings) {
      const k = this.openOnly && this.openOnly !== o.moduleId ? 0 : t;
      if (o.kind === "drawer") o.node.position.z = k * o.depth * 0.55 * MM;
      else o.node.rotation.y = (o.kind === "left" ? -1 : 1) * k * 1.75;
    }
  }

  select(id: string | null) {
    if (this.outline) { this.scene.remove(this.outline); this.outline.geometry.dispose(); (this.outline.material as THREE.Material).dispose(); this.outline = undefined; }
    const m = id && this.design ? layout(this.design).find((p) => p.id === id) : null;
    if (m && this.design) {
      const g = new THREE.EdgesGeometry(new THREE.BoxGeometry((m.w + 6) * MM, (m.h + 6) * MM, (m.d + 32) * MM));
      this.outline = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: this.opts.selection, depthTest: false, transparent: true }));
      this.outline.position.set((m.x + m.w / 2 - this.originX(this.design)) * MM, (m.y + m.h / 2) * MM, (m.d / 2 + 10) * MM);
      this.outline.renderOrder = 10;
      this.scene.add(this.outline);
    }
    this.invalidate();
  }

  private pick(e: PointerEvent) {
    const r = this.canvas.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), this.camera);
    let o: THREE.Object3D | null = ray.intersectObjects(this.furniture.children, true)[0]?.object ?? null;
    while (o && !o.userData.moduleId) o = o.parent;
    this.opts.onPick?.((o?.userData.moduleId as string) ?? null);
  }

  /** Obraz projektu do wyceny. */
  async snapshot(): Promise<Blob | null> {
    const had = this.outline?.visible;
    if (this.outline) this.outline.visible = false;
    this.renderer.render(this.scene, this.camera);
    const blob = new Promise<Blob | null>((r) => this.canvas.toBlob(r, "image/jpeg", 0.9));
    if (this.outline) this.outline.visible = had ?? true;
    this.invalidate();
    return blob;
  }

  invalidate() {
    if (!this.raf && !this.disposed) this.raf = requestAnimationFrame(this.frame);
  }

  private frame = (now: number) => {
    this.raf = 0;
    const dt = this.last ? Math.min(220, now - this.last) : 16;
    this.last = now;
    if (this.openAmount !== this.openTarget) {
      const step = dt / ANIM_MS;
      this.openAmount = this.openTarget > this.openAmount ? Math.min(1, this.openAmount + step) : Math.max(0, this.openAmount - step);
      this.applyOpen();
      this.invalidate();
    } else this.last = 0;
    this.controls?.update();
    this.renderer.render(this.scene, this.camera);
    this.opts.onRender?.();
  };

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.controls?.dispose();
    this.select(null);
    clear(this.furniture);
    clear(this.room);
    this.materials.forEach((m) => { m.map?.dispose(); m.dispose(); });
    this.wallMat.dispose();
    this.sideMat.dispose();
    this.floorMat.dispose();
    this.env.dispose();
    this.renderer.dispose();
  }
}

function knobY(p: Part, low: boolean, len = 0) {
  // W wysokich drzwiach uchwyt na wysokości dłoni, w wiszących na dole, w niskich u góry.
  if (p.h > 1300) return Math.max(-p.h / 2 + 120, Math.min(p.h / 2 - 120, 1050 - (p.y + p.h / 2))) * MM;
  const off = p.h / 2 - 42 - len / 2;
  return (low ? -off : off) * MM;
}

function shadow<T extends THREE.Object3D>(o: T): T {
  o.castShadow = true;
  o.receiveShadow = true;
  return o;
}

function clear(g: THREE.Group) {
  g.traverse((o) => { if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).geometry.dispose(); });
  g.clear();
}

function random(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
}

/** Płyta z usłojeniem wzdłuż dłuższego boku i innym wycinkiem drewna na każdym elemencie. */
function boardGeometry(p: Part) {
  const g = new THREE.BoxGeometry(p.w * MM, p.h * MM, p.d * MM);
  const uv = g.attributes.uv, pos = g.attributes.position, nor = g.attributes.normal;
  const vertical = p.role === "front" ? p.h >= p.w * 0.8 : p.h > Math.max(p.w, p.d) || (p.h > p.w && p.w < 40);
  const off = ((p.x * 13 + p.y * 7 + p.z * 3) % 997) / 997;
  for (let i = 0; i < uv.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const nx = Math.abs(nor.getX(i)) > 0.5, ny = Math.abs(nor.getY(i)) > 0.5;
    // a: wzdłuż słojów, b: w poprzek
    let a: number, b: number;
    if (vertical) { a = ny ? z : y; b = nx ? z : x; } else { a = nx ? z : x; b = ny ? z : y; }
    uv.setXY(i, b / 0.6 + off, a / 2.4 + off * 3);
  }
  return g;
}

/** Słoje rysowane na płótnie, bez zewnętrznych tekstur. */
function woodTexture(hex: string): THREE.Texture {
  const W = 512, H = 1024;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = hex;
  ctx.fillRect(0, 0, W, H);
  const rnd = random(11);
  const dark = new THREE.Color(hex).multiplyScalar(0.62).getStyle(), light = new THREE.Color(hex).lerp(new THREE.Color("#fff"), 0.35).getStyle();
  const line = (x: number, amp: number, k: number, ph: number) => {
    ctx.beginPath();
    // Okres równy wysokości płótna, więc wzór się nie urywa.
    for (let y = 0; y <= H; y += 16) ctx.lineTo(x + Math.sin((y / H) * Math.PI * 2 * k + ph) * amp, y);
    ctx.stroke();
  };
  for (let i = 0; i < 210; i++) {
    ctx.strokeStyle = rnd() > 0.4 ? dark : light;
    ctx.globalAlpha = 0.07 + rnd() * 0.2;
    ctx.lineWidth = 0.6 + rnd() * 3.2;
    line(rnd() * W, 2 + rnd() * 7, 1 + Math.floor(rnd() * 2), rnd() * 6);
  }
  ctx.globalAlpha = 0.24;
  ctx.fillStyle = dark;
  for (let i = 0; i < 900; i++) ctx.fillRect(rnd() * W, rnd() * H, 1, 6 + rnd() * 18);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
