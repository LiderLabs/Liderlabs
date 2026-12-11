import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useExperience } from "../context/ExperienceContext";
import { PROVEN_SYSTEMS } from "../data/liderData";

// Official 10-cube Lider Technologies Logo targets
const LIDER_SPECS = [
  { grid: [-1, 1, 1], pos: [-1.06, 0.71, 0.26], scale: 0.44, color: 0xe2f5fd, emissive: 0x38bdf8 },
  { grid: [0, 1, 1], pos: [-0.36, 0.88, 0.18], scale: 0.44, color: 0x3ec2f7, emissive: 0x0ea5e9 },
  { grid: [0, 1, 0], pos: [0.28, 0.74, 0.10], scale: 0.44, color: 0x2282a8, emissive: 0x0c4a6e },
  { grid: [1, 1, 0], pos: [0.96, 0.78, 0.02], scale: 0.64, color: 0x165b78, emissive: 0x0a3449 },
  { grid: [-1, 0, 1], pos: [-0.78, 0.06, 0.16], scale: 0.47, color: 0x1f7da1, emissive: 0x0c4a6e },
  { grid: [0, 0, 1], pos: [0.20, 0.03, 0.08], scale: 0.64, color: 0x166487, emissive: 0x093a52 },
  { grid: [1, 0, 0], pos: [0.96, 0.03, -0.02], scale: 0.64, color: 0x124d69, emissive: 0x072b3d },
  { grid: [-1, -1, 0], pos: [-0.55, -0.72, 0.10], scale: 0.64, color: 0x176385, emissive: 0x09374d },
  { grid: [0, -1, 0], pos: [0.20, -0.72, 0.02], scale: 0.64, color: 0x124c6b, emissive: 0x07293b },
  { grid: [1, -1, -1], pos: [0.96, -0.72, -0.06], scale: 0.64, color: 0x0e1520, emissive: 0x060b14 },
];

/* ============================================================================
   SAVED FOR REVERT SAFETY: CLASSIC MULTI-COLOR RUBIK'S FACES
   ============================================================================
const RUBIK_FACES_CLASSIC = [
  { color: 0xef4444, emissive: 0x7f1d1d },
  { color: 0xf97316, emissive: 0x7c2d12 },
  { color: 0xf8fafc, emissive: 0x475569 },
  { color: 0xeab308, emissive: 0x713f12 },
  { color: 0x38bdf8, emissive: 0x0369a1 },
  { color: 0x10b981, emissive: 0x064e3b },
];
============================================================================ */

// 6 Official Lider Logo colors
const RUBIK_FACES = [
  { color: 0xe2f5fd, emissive: 0x7dd3fc },
  { color: 0x38bdf8, emissive: 0x0284c7 },
  { color: 0x1c84ab, emissive: 0x0c4a6e },
  { color: 0x105473, emissive: 0x082f49 },
  { color: 0x0a2f44, emissive: 0x041a29 },
  { color: 0x06090f, emissive: 0x020408 },
];
const RUBIK_INNER = { color: 0x09111c, emissive: 0x020617 };

const RUBIK_SPACING = 0.56;
const RUBIK_CUBIE_SIZE = 0.50;
const CYCLE_DURATION = 11.4;

const RUBIK_MOVES = [
  { start: 0.15, dur: 0.65, axis: "y", layer: 1, angle: Math.PI / 2 },
  { start: 0.95, dur: 0.65, axis: "x", layer: 1, angle: Math.PI / 2 },
  { start: 1.75, dur: 0.65, axis: "z", layer: 1, angle: -Math.PI / 2 },
  { start: 2.55, dur: 0.65, axis: "y", layer: -1, angle: -Math.PI / 2 },
];

const CHAMBER_COLORS = [0x1092bf, 0x38bdf8, 0x2dd4bf, 0x818cf8, 0xf59e0b, 0x06b6d4];
const CLUSTER_RADIUS = 1.65;

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (v) => {
  const c = clamp01(v);
  return c * c * (3 - 2 * c);
};
const easeOutQuint = (v) => 1 - Math.pow(1 - clamp01(v), 5);
const easeInOut = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

const AXIS_VEC = {
  x: new THREE.Vector3(1, 0, 0),
  y: new THREE.Vector3(0, 1, 0),
  z: new THREE.Vector3(0, 0, 1),
};
const FACE_NORMALS = [
  new THREE.Vector3(1, 0, 0),
  new THREE.Vector3(-1, 0, 0),
  new THREE.Vector3(0, 1, 0),
  new THREE.Vector3(0, -1, 0),
  new THREE.Vector3(0, 0, 1),
  new THREE.Vector3(0, 0, -1),
];

function normalToFaceIndex(n) {
  const rx = Math.round(n.x);
  const ry = Math.round(n.y);
  const rz = Math.round(n.z);
  if (rx === 1) return 0;
  if (rx === -1) return 1;
  if (ry === 1) return 2;
  if (ry === -1) return 3;
  if (rz === 1) return 4;
  return 5;
}

function buildScrambledColorMap() {
  const slots = [];
  for (let gx = -1; gx <= 1; gx++) {
    for (let gy = -1; gy <= 1; gy++) {
      for (let gz = -1; gz <= 1; gz++) {
        slots.push({ gx, gy, gz, faces: [0, 1, 2, 3, 4, 5] });
      }
    }
  }

  const scrambleMoves = [
    { axis: "y", layer: 1, angle: Math.PI / 2 },
    { axis: "x", layer: 1, angle: Math.PI / 2 },
    { axis: "z", layer: 1, angle: -Math.PI / 2 },
    { axis: "y", layer: -1, angle: Math.PI / 2 },
    { axis: "x", layer: -1, angle: -Math.PI / 2 },
    { axis: "z", layer: 0, angle: Math.PI / 2 },
    { axis: "y", layer: 0, angle: -Math.PI / 2 },
  ];

  const v = new THREE.Vector3();
  const n = new THREE.Vector3();

  for (const m of scrambleMoves) {
    for (const s of slots) {
      const val = m.axis === "x" ? s.gx : m.axis === "y" ? s.gy : s.gz;
      if (val !== m.layer) continue;

      v.set(s.gx, s.gy, s.gz).applyAxisAngle(AXIS_VEC[m.axis], m.angle);
      s.gx = Math.round(v.x);
      s.gy = Math.round(v.y);
      s.gz = Math.round(v.z);

      const nextFaces = [...s.faces];
      for (let f = 0; f < 6; f++) {
        n.copy(FACE_NORMALS[f]).applyAxisAngle(AXIS_VEC[m.axis], m.angle);
        nextFaces[normalToFaceIndex(n)] = s.faces[f];
      }
      s.faces = nextFaces;
    }
  }

  const map = new Map();
  for (const s of slots) {
    map.set(`${s.gx},${s.gy},${s.gz}`, s.faces);
  }
  return map;
}

const tmpGridVec = new THREE.Vector3();
const tmpSliceQuat = new THREE.Quaternion();

function computeRubikPose(gx0, gy0, gz0, localT, outPos, outQuat) {
  let gx = gx0;
  let gy = gy0;
  let gz = gz0;
  outPos.set(gx * RUBIK_SPACING, gy * RUBIK_SPACING, gz * RUBIK_SPACING);
  outQuat.identity();

  for (let i = 0; i < RUBIK_MOVES.length; i++) {
    const m = RUBIK_MOVES[i];
    if (localT <= m.start) break;

    const u = smoothstep((localT - m.start) / m.dur);
    const matches = (m.axis === "x" ? gx : m.axis === "y" ? gy : gz) === m.layer;

    if (matches) {
      tmpSliceQuat.setFromAxisAngle(AXIS_VEC[m.axis], u * m.angle);
      outPos.applyQuaternion(tmpSliceQuat);
      outQuat.premultiply(tmpSliceQuat);

      if (u >= 1) {
        tmpGridVec.set(gx, gy, gz).applyAxisAngle(AXIS_VEC[m.axis], m.angle);
        gx = Math.round(tmpGridVec.x);
        gy = Math.round(tmpGridVec.y);
        gz = Math.round(tmpGridVec.z);
      }
    }
  }
}

export default function SceneCanvas() {
  const mountRef = useRef(null);
  const {
    pathname,
    scrollProgressRef,
    pointerDragRef,
    transitionTrigger,
    activeWorkIndex,
    setActiveWorkIndex,
    inspectedProject,
    setInspectedProject,
    isMobile,
  } = useExperience();

  const liveStateRef = useRef({
    pathname,
    activeWorkIndex,
    inspectedProject,
    isMobile,
    veilIntensity: 0,
  });

  useEffect(() => {
    liveStateRef.current.pathname = pathname;
    liveStateRef.current.activeWorkIndex = activeWorkIndex;
    liveStateRef.current.inspectedProject = inspectedProject;
    liveStateRef.current.isMobile = isMobile;
  }, [pathname, activeWorkIndex, inspectedProject, isMobile]);

  useEffect(() => {
    if (transitionTrigger > 0) {
      liveStateRef.current.veilIntensity = 1.0;
    }
  }, [transitionTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const mobileMode = window.innerWidth < 768;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const geometries = [];
    const materials = [];
    const textures = [];
    const videos = [];

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !mobileMode,
        powerPreference: "high-performance",
        alpha: false,
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobileMode ? 1.35 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.24;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050811);
    scene.fog = new THREE.FogExp2(0x050811, 0.036);

    const getAdaptiveFov = () => (window.innerWidth / window.innerHeight < 1 ? 62 : 48);
    const camera = new THREE.PerspectiveCamera(
      getAdaptiveFov(),
      window.innerWidth / window.innerHeight,
      0.1,
      160
    );
    camera.position.set(0, 0.2, 7.6);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.88);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.5);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);

    const heroRimLight = new THREE.PointLight(0x7dd3fc, 22, 18);
    heroRimLight.position.set(2.5, 2.2, 5.2);
    scene.add(heroRimLight);

    const cyanLight = new THREE.PointLight(0x1092bf, 24, 34);
    cyanLight.position.set(-5, 1, 4);
    scene.add(cyanLight);

    const indigoLight = new THREE.PointLight(0x818cf8, 22, 34);
    indigoLight.position.set(5, 4, -4);
    scene.add(indigoLight);

    const amberLight = new THREE.PointLight(0xf59e0b, 12, 26);
    amberLight.position.set(-6, -5, -14);
    scene.add(amberLight);

    // 1. INFINITE ARCHITECTURAL GRID FLOOR
    const floorGeo = new THREE.PlaneGeometry(220, 220);
    const floorMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColorA: { value: new THREE.Color(0x1092bf) },
        uColorB: { value: new THREE.Color(0x6366f1) },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        varying vec3 vWorldPos;
        uniform float uTime;
        uniform vec3 uColorA;
        uniform vec3 uColorB;

        void main() {
          vec2 coord = vWorldPos.xz * 0.45;
          vec2 grid = abs(fract(coord - 0.5) - 0.5) / fwidth(coord);
          float line = min(grid.x, grid.y);
          float gridMask = 1.0 - min(line, 1.0);

          float dist = length(vWorldPos.xz - vec2(10.0, -18.0));
          float fade = exp(-dist * 0.028);
          float pulse = 0.65 + 0.35 * sin(uTime * 1.2 - dist * 0.25);

          vec3 col = mix(uColorA, uColorB, clamp((vWorldPos.x + 20.0) / 70.0, 0.0, 1.0));
          float alpha = gridMask * fade * 0.42 * pulse;
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.set(14, -2.6, -18);
    scene.add(floorMesh);
    geometries.push(floorGeo);
    materials.push(floorMat);

    // 2. HERO: SCRAMBLED RUBIK'S CUBE <-> OFFICIAL 10-CUBE LIDER LOGO
    const heroGroup = new THREE.Group();
    const clusterGroup = new THREE.Group();
    heroGroup.add(clusterGroup);
    scene.add(heroGroup);

    const cubieUnitGeo = new THREE.BoxGeometry(1, 1, 1);
    const cubieEdgesGeo = new THREE.EdgesGeometry(cubieUnitGeo);
    geometries.push(cubieUnitGeo, cubieEdgesGeo);

    const staticInnerMat = new THREE.MeshPhysicalMaterial({
      color: RUBIK_INNER.color,
      emissive: RUBIK_INNER.emissive,
      emissiveIntensity: 0.25,
      roughness: 0.35,
      metalness: 0.4,
    });
    materials.push(staticInnerMat);

    const staticFaceMats = RUBIK_FACES.map((f) => {
      const m = new THREE.MeshPhysicalMaterial({
        color: f.color,
        emissive: f.emissive,
        emissiveIntensity: 0.45,
        roughness: 0.16,
        metalness: 0.25,
        clearcoat: mobileMode ? 0.3 : 1.0,
      });
      materials.push(m);
      return m;
    });

    const liderMap = new Map();
    LIDER_SPECS.forEach((spec, idx) => {
      liderMap.set(spec.grid.join(","), { ...spec, idx });
    });

    const scrambledFacesMap = buildScrambledColorMap();
    const cubies = [];
    const morphMaterials = [];

    for (let gx = -1; gx <= 1; gx++) {
      for (let gy = -1; gy <= 1; gy++) {
        for (let gz = -1; gz <= 1; gz++) {
          const heroSpec = liderMap.get(`${gx},${gy},${gz}`) || null;
          const scrambledFaceIndices = scrambledFacesMap.get(`${gx},${gy},${gz}`) || [0, 1, 2, 3, 4, 5];
          const isOuterFace = [gx === 1, gx === -1, gy === 1, gy === -1, gz === 1, gz === -1];

          let faceMaterials;
          if (heroSpec) {
            const liderColor = new THREE.Color(heroSpec.color);
            const liderEmissive = new THREE.Color(heroSpec.emissive);

            const innerMat = new THREE.MeshPhysicalMaterial({
              color: RUBIK_INNER.color,
              emissive: RUBIK_INNER.emissive,
              emissiveIntensity: 0.42,
              roughness: 0.22,
              metalness: 0.38,
              clearcoat: mobileMode ? 0.3 : 0.9,
            });
            materials.push(innerMat);
            morphMaterials.push({
              mat: innerMat,
              rubikColor: new THREE.Color(RUBIK_INNER.color),
              rubikEmissive: new THREE.Color(RUBIK_INNER.emissive),
              liderColor,
              liderEmissive,
            });

            faceMaterials = isOuterFace.map((outer, fIdx) => {
              if (!outer) return innerMat;
              const rf = RUBIK_FACES[scrambledFaceIndices[fIdx]];
              const m = new THREE.MeshPhysicalMaterial({
                color: rf.color,
                emissive: rf.emissive,
                emissiveIntensity: 0.48,
                roughness: 0.16,
                metalness: 0.3,
                clearcoat: mobileMode ? 0.3 : 1.0,
              });
              materials.push(m);
              morphMaterials.push({
                mat: m,
                rubikColor: new THREE.Color(rf.color),
                rubikEmissive: new THREE.Color(rf.emissive),
                liderColor,
                liderEmissive,
              });
              return m;
            });
          } else {
            faceMaterials = isOuterFace.map((outer, fIdx) =>
              outer ? staticFaceMats[scrambledFaceIndices[fIdx]] : staticInnerMat
            );
          }

          const mesh = new THREE.Mesh(cubieUnitGeo, faceMaterials);
          const edgeMat = new THREE.LineBasicMaterial({
            color: heroSpec ? 0x7dd3fc : 0x38bdf8,
            transparent: true,
            opacity: heroSpec ? 0.48 : 0.34,
          });
          materials.push(edgeMat);
          mesh.add(new THREE.LineSegments(cubieEdgesGeo, edgeMat));
          mesh.scale.setScalar(RUBIK_CUBIE_SIZE);
          clusterGroup.add(mesh);

          const dir = new THREE.Vector3(gx, gy, gz);
          if (dir.lengthSq() === 0) dir.set(0.2, 0.35, 1.0);
          dir.normalize();
          const spreadDist = 1.45 + ((Math.abs(gx * 3 + gy * 5 + gz * 7) % 5) * 0.22);
          const spreadPos = dir.clone().multiplyScalar(spreadDist);
          spreadPos.z += heroSpec ? 0.28 : -0.45;

          const spinAxis = new THREE.Vector3(
            Math.sin(gx * 2.1 + gy + 1.1),
            Math.cos(gy * 1.7 + gz + 0.8),
            Math.sin(gz * 2.5 + gx + 0.4)
          ).normalize();

          cubies.push({
            mesh,
            edgeMat,
            gx,
            gy,
            gz,
            heroSpec,
            spreadPos,
            spinAxis,
            spinAmount: (heroSpec ? 1.8 : 2.6) + ((Math.abs(gx + gy * 2 + gz) % 3) * 0.55),
          });
        }
      }
    }

    const createVideoTexture = (src) => {
      const vid = document.createElement("video");
      vid.src = src;
      vid.crossOrigin = "anonymous";
      vid.loop = true;
      vid.muted = true;
      vid.playsInline = true;
      vid.preload = "metadata";
      vid.play().catch(() => {});
      videos.push(vid);

      const tex = new THREE.VideoTexture(vid);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      textures.push(tex);
      return { tex, vid };
    };

    const serverMedia = createVideoTexture("/videos/bento-server.mp4");
    const serverWallGeo = new THREE.PlaneGeometry(1, 1);
    const serverWallMat = new THREE.MeshBasicMaterial({
      map: serverMedia.tex,
      color: 0x88d8f5,
      transparent: true,
      opacity: 0.36,
      fog: false,
      depthWrite: false,
    });
    const serverWall = new THREE.Mesh(serverWallGeo, serverWallMat);
    serverWall.position.set(0, 0, -4.6);
    scene.add(serverWall);
    geometries.push(serverWallGeo);
    materials.push(serverWallMat);

    // 3. HOMEPAGE BACKDROP RINGS (Visible on Homepage ONLY; fade out on scroll)
    const portalGroup = new THREE.Group();
    scene.add(portalGroup);
    const portalMaterials = [];
    for (let i = 0; i < 12; i++) {
      const frameGeo = new THREE.TorusGeometry(4.2 + (i % 3) * 0.45, 0.025, 10, 4);
      const frameMat = new THREE.MeshBasicMaterial({
        color: CHAMBER_COLORS[i % CHAMBER_COLORS.length],
        transparent: true,
        opacity: 0.42,
      });
      const frame = new THREE.Mesh(frameGeo, frameMat);
      frame.position.set(0, 0, -5.5 - i * 1.9);
      frame.rotation.z = Math.PI / 4 + i * 0.06;
      portalGroup.add(frame);
      portalMaterials.push(frameMat);
      geometries.push(frameGeo);
      materials.push(frameMat);
    }

    // 4. INNER ROUTES ONLY (/services, /clients, /about)
    const chamberGroup = new THREE.Group();
    chamberGroup.position.set(16, 0, -26);
    scene.add(chamberGroup);

    const chamberGeoBuilders = [
      () => new THREE.IcosahedronGeometry(1.05, 0),
      () => new THREE.BoxGeometry(1.4, 1.4, 0.35),
      () => new THREE.TorusKnotGeometry(0.7, 0.22, mobileMode ? 48 : 80, 12),
      () => new THREE.OctahedronGeometry(1.05, 0),
      () => new THREE.DodecahedronGeometry(1.0, 0),
      () => new THREE.TorusGeometry(0.95, 0.22, 16, 48),
    ];

    chamberGeoBuilders.forEach((buildGeo, idx) => {
      const holder = new THREE.Group();
      holder.position.set(idx * 7, 0.2, -3.5);
      const g = buildGeo();
      const m = new THREE.MeshPhysicalMaterial({
        color: CHAMBER_COLORS[idx],
        emissive: CHAMBER_COLORS[idx],
        emissiveIntensity: 0.38,
        metalness: 0.78,
        roughness: 0.16,
        clearcoat: mobileMode ? 0.2 : 0.9,
      });
      const mainMesh = new THREE.Mesh(g, m);
      const edges = new THREE.EdgesGeometry(g);
      const edgeMat = new THREE.LineBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.35,
      });
      mainMesh.add(new THREE.LineSegments(edges, edgeMat));
      holder.add(mainMesh);

      const plinthGeo = new THREE.RingGeometry(1.1, 1.25, 32);
      const plinthMat = new THREE.MeshBasicMaterial({
        color: CHAMBER_COLORS[idx],
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      });
      const plinth = new THREE.Mesh(plinthGeo, plinthMat);
      plinth.rotation.x = -Math.PI / 2;
      plinth.position.y = -2.4;
      holder.add(plinth);

      chamberGroup.add(holder);
      geometries.push(g, edges, plinthGeo);
      materials.push(m, edgeMat, plinthMat);
    });

    const galleryGroup = new THREE.Group();
    galleryGroup.position.set(0, 0, -46);
    scene.add(galleryGroup);

    const texLoader = new THREE.TextureLoader();
    const productMeshes = [];
    const productTargets = [];
    let washlabVideoRef = null;

    PROVEN_SYSTEMS.forEach((proj, idx) => {
      const angle = (idx - 2) * 0.42;
      const radius = 6.8;
      const px = Math.sin(angle) * radius;
      const pz = Math.cos(angle) * -radius + 4.5;

      const slabGroup = new THREE.Group();
      slabGroup.position.set(px, 0.15, pz);
      slabGroup.lookAt(0, 0.15, 3.5);

      let screenMap = null;
      if (proj.video) {
        const vidObj = createVideoTexture(proj.video);
        screenMap = vidObj.tex;
        washlabVideoRef = vidObj.vid;
      } else {
        screenMap = texLoader.load(proj.dashboard || proj.image);
        screenMap.colorSpace = THREE.SRGBColorSpace;
        textures.push(screenMap);
      }

      const screenGeo = new THREE.PlaneGeometry(3.5, 2.2);
      const screenMat = new THREE.MeshBasicMaterial({ map: screenMap, side: THREE.FrontSide });
      const screenMesh = new THREE.Mesh(screenGeo, screenMat);
      screenMesh.userData = { projectIndex: idx };
      slabGroup.add(screenMesh);

      const frameGeo = new THREE.BoxGeometry(3.68, 2.38, 0.12);
      const frameMat = new THREE.MeshStandardMaterial({
        color: 0x090f1d,
        metalness: 0.85,
        roughness: 0.2,
      });
      const frameMesh = new THREE.Mesh(frameGeo, frameMat);
      frameMesh.position.z = -0.07;
      slabGroup.add(frameMesh);

      const frameEdges = new THREE.EdgesGeometry(frameGeo);
      const frameLineMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(proj.accent),
        transparent: true,
        opacity: 0.75,
      });
      frameMesh.add(new THREE.LineSegments(frameEdges, frameLineMat));

      galleryGroup.add(slabGroup);
      productMeshes.push(screenMesh);
      productTargets.push({
        worldPos: new THREE.Vector3(px, 0.15, -46 + pz),
        group: slabGroup,
        angle,
      });

      geometries.push(screenGeo, frameGeo, frameEdges);
      materials.push(screenMat, frameMat, frameLineMat);
    });

    const spireGroup = new THREE.Group();
    spireGroup.position.set(0, 6, -38);
    scene.add(spireGroup);
    for (let i = 0; i < 6; i++) {
      const rGeo = new THREE.TorusGeometry(3.2 + i * 0.55, 0.02, 12, 64);
      const rMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x2dd4bf : 0x38bdf8,
        transparent: true,
        opacity: 0.35,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = i * 2.2 - 3;
      spireGroup.add(ring);
      geometries.push(rGeo);
      materials.push(rMat);
    }

    // 5. GPU ADDITIVE PARTICLE COSMOS
    const count = mobileMode ? 550 : 1800;
    const pPos = new Float32Array(count * 3);
    const pCol = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(0x1092bf),
      new THREE.Color(0x38bdf8),
      new THREE.Color(0x818cf8),
      new THREE.Color(0x2dd4bf),
      new THREE.Color(0xf59e0b),
    ];

    for (let i = 0; i < count; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 90 + 14;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 32 + 2;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 80 - 24;
      const c = palette[i % palette.length];
      pCol[i * 3] = c.r;
      pCol[i * 3 + 1] = c.g;
      pCol[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    particleGeo.setAttribute("aColor", new THREE.BufferAttribute(pCol, 3));

    const particleMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, mobileMode ? 1.35 : 2) },
      },
      vertexShader: `
        attribute vec3 aColor;
        varying vec3 vColor;
        uniform float uTime;
        uniform float uPixelRatio;
        void main() {
          vColor = aColor;
          vec3 p = position;
          p.y += sin(uTime * 0.4 + position.x * 0.2) * 0.35;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (30.0 * uPixelRatio) * (1.0 / max(-mv.z, 1.0));
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float strength = pow(1.0 - d * 2.0, 2.0);
          gl_FragColor = vec4(vColor, strength * 0.9);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    geometries.push(particleGeo);
    materials.push(particleMat);

    // 6. SHADER TRANSITION VEIL
    const veilGeo = new THREE.PlaneGeometry(18, 12);
    const veilMat = new THREE.ShaderMaterial({
      uniforms: {
        uIntensity: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uIntensity;
        uniform float uTime;
        void main() {
          float wave = sin(vUv.y * 10.0 + uTime * 8.0) * 0.08;
          float radial = distance(vUv, vec2(0.5 + wave, 0.5));
          float glow = smoothstep(0.95, 0.02, radial) * uIntensity;
          vec3 col = mix(vec3(0.06, 0.65, 0.85), vec3(0.52, 0.36, 0.96), vUv.x);
          gl_FragColor = vec4(col, glow * 0.52);
        }
      `,
      transparent: true,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });
    const veilMesh = new THREE.Mesh(veilGeo, veilMat);
    veilMesh.renderOrder = 999;
    scene.add(veilMesh);
    geometries.push(veilGeo);
    materials.push(veilMat);

    // 7. POINTER PARALLAX, DRAG & 3D RAYCAST CLICK
    const pointer = new THREE.Vector2(0, 0);
    const raycaster = new THREE.Raycaster();
    let downX = 0;
    let downY = 0;

    const isInteractiveDOM = (target) =>
      Boolean(target?.closest?.("a, button, input, textarea, select, [role='button'], iframe"));

    const onPointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

      if (pointerDragRef.current.isDragging) {
        const dx = e.clientX - (pointerDragRef.current.lastX ?? e.clientX);
        const dy = e.clientY - (pointerDragRef.current.lastY ?? e.clientY);
        pointerDragRef.current.x += dx;
        pointerDragRef.current.y += dy;
        pointerDragRef.current.lastX = e.clientX;
        pointerDragRef.current.lastY = e.clientY;
      }
    };

    const onPointerDown = (e) => {
      if (isInteractiveDOM(e.target)) return;
      downX = e.clientX;
      downY = e.clientY;
      pointerDragRef.current.isDragging = true;
      pointerDragRef.current.lastX = e.clientX;
      pointerDragRef.current.lastY = e.clientY;
    };

    const onPointerUp = (e) => {
      pointerDragRef.current.isDragging = false;
      if (isInteractiveDOM(e.target)) return;

      const dist = Math.hypot(e.clientX - downX, e.clientY - downY);
      if (dist < 6 && liveStateRef.current.pathname === "/clients") {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(productMeshes, false);
        if (hits.length > 0) {
          const hitIdx = hits[0].object.userData.projectIndex;
          if (typeof hitIdx === "number") {
            setActiveWorkIndex(hitIdx);
            setInspectedProject(PROVEN_SYSTEMS[hitIdx]);
          }
        }
      }
    };

    let stageRect = null;
    const refreshStageRect = () => {
      const el = document.querySelector("[data-hero-stage]");
      if (el) stageRect = el.getBoundingClientRect();
    };

    const onResize = () => {
      camera.fov = getAdaptiveFov();
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      const mob = window.innerWidth < 768;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mob ? 1.35 : 2));
      refreshStageRect();
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("resize", onResize);

    const poseFromRect = (rect, camZ) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const depth = Math.max(camZ, 3.2);
      const halfH = depth * Math.tan((camera.fov * Math.PI) / 360);
      const radiusPx = Math.min(rect.width * 0.45, rect.height * 0.45, h * 0.28);
      return {
        x: (((rect.left + rect.width / 2) / w) * 2 - 1) * halfH * camera.aspect,
        y: (1 - ((rect.top + rect.height / 2) / h) * 2) * halfH,
        s: Math.max(0.55, Math.min(1.18, (radiusPx * ((2 * halfH) / h)) / CLUSTER_RADIUS)),
      };
    };

    const rubikPos = new THREE.Vector3();
    const rubikQuat = new THREE.Quaternion();
    const rubikEndPos = new THREE.Vector3();
    const rubikEndQuat = new THREE.Quaternion();
    const rubikStartPos = new THREE.Vector3();
    const targetPos = new THREE.Vector3();
    const targetQuat = new THREE.Quaternion();
    const spinQuat = new THREE.Quaternion();
    const identQuat = new THREE.Quaternion();

    const clock = new THREE.Clock();
    const targetCamPos = new THREE.Vector3(0, 0.2, 7.6);
    const targetLookAt = new THREE.Vector3(0, 0, 0);
    const currentLookAt = new THREE.Vector3(0, 0, 0);
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      const p = scrollProgressRef.current;
      const {
        pathname: route,
        activeWorkIndex: workIdx,
        inspectedProject: inspecting,
        isMobile: mob,
      } = liveStateRef.current;

      const parallaxScale = mob ? 0.2 : 0.55;
      const px = pointer.x * parallaxScale;
      const py = pointer.y * (parallaxScale * 0.65);

      // Synced with Home.jsx's 280vh intro (1.8 * vh scroll range)
      const vh = Math.max(window.innerHeight, 1);
      const homeIntroT = route === "/" ? clamp01(window.scrollY / (vh * 1.8)) : 0;

      if (serverMedia.vid) {
        const shouldPlayServer = route === "/" && homeIntroT < 0.85;
        if (shouldPlayServer && serverMedia.vid.paused) serverMedia.vid.play().catch(() => {});
        else if (!shouldPlayServer && !serverMedia.vid.paused) serverMedia.vid.pause();
      }
      if (washlabVideoRef) {
        const shouldPlayWashlab = route === "/clients";
        if (shouldPlayWashlab && washlabVideoRef.paused) washlabVideoRef.play().catch(() => {});
        else if (!shouldPlayWashlab && !washlabVideoRef.paused) washlabVideoRef.pause();
      }

      const portalFade = route === "/" ? 1 - smoothstep((homeIntroT - 0.08) / 0.25) : 0;
      portalGroup.visible = portalFade > 0.01;
      for (let i = 0; i < portalMaterials.length; i++) {
        portalMaterials[i].opacity = 0.42 * portalFade;
      }

      const serverWallFade = route === "/" ? 1 - smoothstep((homeIntroT - 0.55) / 0.35) : 0;
      serverWall.visible = serverWallFade > 0.01;
      serverWallMat.opacity = 0.36 * serverWallFade;

      chamberGroup.visible = route === "/services";
      galleryGroup.visible = route === "/clients";
      spireGroup.visible = route === "/about";

      if (route === "/") {
        const camT = smoothstep(homeIntroT);
        targetCamPos.set(px, 0.2 + py, 7.6 - camT * 3.8);
        targetLookAt.set(0, 0, -2);
      } else if (route === "/services") {
        const xPos = 16 + p * 35;
        targetCamPos.set(xPos + px * 0.4, 0.7 + py * 0.3, -22.0);
        targetLookAt.set(xPos, 0.15, -29.5);
      } else if (route === "/clients") {
        const focus = productTargets[workIdx] || productTargets[0];
        const zoomDist = inspecting ? 2.85 : 5.8;
        targetCamPos.set(
          focus.worldPos.x + px * 0.4,
          focus.worldPos.y + py * 0.3,
          focus.worldPos.z + zoomDist
        );
        targetLookAt.copy(focus.worldPos);
      } else if (route === "/about") {
        targetCamPos.set(px * 0.5, 8.5 + p * 4.5, -31.0);
        targetLookAt.set(0, 6.0, -38);
      } else {
        targetCamPos.set(px * 0.35, 1.5, 6.8);
        targetLookAt.set(0, 0, -2);
      }

      camera.position.lerp(targetCamPos, 1 - Math.exp(-3.8 * dt));
      currentLookAt.lerp(targetLookAt, 1 - Math.exp(-4.5 * dt));
      camera.lookAt(currentLookAt);

      // Keep full-screen "object-cover" scale on the background light-emitting video
      if (serverWall.visible) {
        const dist = Math.max(1, Math.abs(camera.position.z - serverWall.position.z));
        const visH = 2 * dist * Math.tan((camera.fov * Math.PI) / 360);
        const visW = visH * camera.aspect;
        const vid = serverMedia.vid;
        const vidAspect =
          vid && vid.videoWidth && vid.videoHeight ? vid.videoWidth / vid.videoHeight : 16 / 9;
        const overscan = 1.18;

        let planeW;
        let planeH;
        if (camera.aspect > vidAspect) {
          planeW = visW * overscan;
          planeH = planeW / vidAspect;
        } else {
          planeH = visH * overscan;
          planeW = planeH * vidAspect;
        }

        serverWall.scale.set(planeW, planeH, 1);
        serverWall.position.x = camera.position.x * 0.35;
        serverWall.position.y = camera.position.y * 0.35;
        serverWall.lookAt(camera.position);
      }

      if (route === "/" && homeIntroT < 0.08) {
        refreshStageRect();
      }

      const heroFade = route === "/" ? 1 - smoothstep((homeIntroT - 0.11) / 0.24) : 1;
      heroGroup.visible = route !== "/" || heroFade > 0.01;

      const pose = { x: 0, y: 0, s: 1 };
      if (route === "/" && stageRect && stageRect.width > 0) {
        const end = poseFromRect(stageRect, camera.position.z);
        pose.x = end.x;
        pose.y = end.y;
        pose.s = end.s * heroFade;
      }

      const follow = 1 - Math.exp(-8 * dt);
      heroGroup.position.x = THREE.MathUtils.lerp(heroGroup.position.x, pose.x, follow);
      heroGroup.position.y = THREE.MathUtils.lerp(
        heroGroup.position.y,
        pose.y + Math.sin(t * 1.35) * 0.12 * pose.s,
        follow
      );
      heroGroup.scale.setScalar(
        THREE.MathUtils.lerp(heroGroup.scale.x, Math.max(0.001, pose.s), follow)
      );

      heroRimLight.position.set(heroGroup.position.x + 1.8, heroGroup.position.y + 1.8, 5.2);

      // Hero Rubik's <-> Lider Logo Cycle
      const cycleT = reduceMotion ? 7.0 : t % CYCLE_DURATION;

      let colorMix = 0;
      if (cycleT >= 3.5 && cycleT < 5.2) {
        colorMix = smoothstep((cycleT - 3.5) / 1.7);
      } else if (cycleT >= 5.2 && cycleT < 9.0) {
        colorMix = 1;
      } else if (cycleT >= 9.0 && cycleT < 10.7) {
        colorMix = 1 - smoothstep((cycleT - 9.0) / 1.7);
      }

      for (let m = 0; m < morphMaterials.length; m++) {
        const item = morphMaterials[m];
        item.mat.color.copy(item.rubikColor).lerp(item.liderColor, colorMix);
        item.mat.emissive.copy(item.rubikEmissive).lerp(item.liderEmissive, colorMix);
      }

      const logoFocus =
        cycleT >= 4.4 && cycleT <= 9.2
          ? smoothstep((cycleT - 4.4) / 1.1) * (1 - smoothstep((cycleT - 8.4) / 0.8))
          : 0;
      const drag = pointerDragRef.current;
      const targetRotY = THREE.MathUtils.lerp(
        0.58 + Math.sin(t * 0.65) * 0.28,
        Math.sin(t * 0.55) * 0.2,
        logoFocus
      );
      const targetRotX = THREE.MathUtils.lerp(
        0.34 + Math.cos(t * 0.5) * 0.14,
        Math.sin(t * 0.4) * 0.08,
        logoFocus
      );

      clusterGroup.rotation.y = THREE.MathUtils.lerp(
        clusterGroup.rotation.y,
        targetRotY + drag.x * 0.008 + homeIntroT * Math.PI * 0.6,
        1 - Math.exp(-5 * dt)
      );
      clusterGroup.rotation.x = THREE.MathUtils.lerp(
        clusterGroup.rotation.x,
        targetRotX + drag.y * 0.005,
        1 - Math.exp(-5 * dt)
      );

      for (let i = 0; i < cubies.length; i++) {
        const c = cubies[i];
        const isHero = Boolean(c.heroSpec);

        if (cycleT < 3.4) {
          c.mesh.visible = true;
          computeRubikPose(c.gx, c.gy, c.gz, cycleT, rubikPos, rubikQuat);
          c.mesh.position.copy(rubikPos);
          c.mesh.quaternion.copy(rubikQuat);
          c.mesh.scale.setScalar(RUBIK_CUBIE_SIZE);
          c.edgeMat.opacity = isHero ? 0.5 : 0.34;
        } else if (cycleT < 4.5) {
          c.mesh.visible = true;
          const u = easeInOut((cycleT - 3.4) / 1.1);
          computeRubikPose(c.gx, c.gy, c.gz, 3.4, rubikEndPos, rubikEndQuat);
          c.mesh.position.copy(rubikEndPos).lerp(c.spreadPos, u);
          spinQuat.setFromAxisAngle(c.spinAxis, u * c.spinAmount);
          c.mesh.quaternion.copy(rubikEndQuat).premultiply(spinQuat);
          const sc = isHero
            ? THREE.MathUtils.lerp(RUBIK_CUBIE_SIZE, c.heroSpec.scale * 0.92, u)
            : THREE.MathUtils.lerp(RUBIK_CUBIE_SIZE, 0.22, u);
          c.mesh.scale.setScalar(sc);
          c.edgeMat.opacity = isHero ? 0.48 : 0.3 * (1 - u);
        } else if (cycleT < 6.0) {
          const u = easeOutQuint((cycleT - 4.5) / 1.5);
          if (isHero) {
            c.mesh.visible = true;
            computeRubikPose(c.gx, c.gy, c.gz, 3.4, rubikEndPos, rubikEndQuat);
            targetPos.set(...c.heroSpec.pos);
            c.mesh.position.copy(c.spreadPos).lerp(targetPos, u);
            spinQuat.setFromAxisAngle(c.spinAxis, c.spinAmount);
            targetQuat.copy(rubikEndQuat).premultiply(spinQuat);
            c.mesh.quaternion.copy(targetQuat).slerp(identQuat, u);
            c.mesh.scale.setScalar(
              THREE.MathUtils.lerp(c.heroSpec.scale * 0.92, c.heroSpec.scale, u)
            );
            c.edgeMat.opacity = 0.48;
          } else {
            const sc = 0.22 * (1 - u);
            c.mesh.visible = sc > 0.01;
            c.mesh.position.copy(c.spreadPos).multiplyScalar(1 - u * 0.85);
            c.mesh.scale.setScalar(Math.max(0.0001, sc));
            c.edgeMat.opacity = 0;
          }
        } else if (cycleT < 8.8) {
          if (isHero) {
            c.mesh.visible = true;
            c.mesh.position.set(...c.heroSpec.pos);
            c.mesh.quaternion.identity();
            c.mesh.scale.setScalar(c.heroSpec.scale);
            c.edgeMat.opacity = 0.48;
          } else {
            c.mesh.visible = false;
          }
        } else if (cycleT < 9.9) {
          const u = easeInOut((cycleT - 8.8) / 1.1);
          if (isHero) {
            c.mesh.visible = true;
            targetPos.set(...c.heroSpec.pos);
            c.mesh.position.copy(targetPos).lerp(c.spreadPos, u);
            spinQuat.setFromAxisAngle(c.spinAxis, u * c.spinAmount);
            c.mesh.quaternion.copy(spinQuat);
            c.mesh.scale.setScalar(
              THREE.MathUtils.lerp(c.heroSpec.scale, RUBIK_CUBIE_SIZE * 0.9, u)
            );
            c.edgeMat.opacity = 0.48;
          } else {
            const sc = 0.24 * u;
            c.mesh.visible = sc > 0.01;
            c.mesh.position.copy(c.spreadPos).multiplyScalar(u);
            c.mesh.scale.setScalar(Math.max(0.0001, sc));
            c.edgeMat.opacity = 0.35 * u;
          }
        } else {
          c.mesh.visible = true;
          const u = easeOutQuint((cycleT - 9.9) / 1.5);
          rubikStartPos.set(c.gx * RUBIK_SPACING, c.gy * RUBIK_SPACING, c.gz * RUBIK_SPACING);
          c.mesh.position.copy(c.spreadPos).lerp(rubikStartPos, u);
          spinQuat.setFromAxisAngle(c.spinAxis, (1 - u) * c.spinAmount);
          c.mesh.quaternion.copy(spinQuat);
          const sc = isHero
            ? THREE.MathUtils.lerp(RUBIK_CUBIE_SIZE * 0.9, RUBIK_CUBIE_SIZE, u)
            : THREE.MathUtils.lerp(0.24, RUBIK_CUBIE_SIZE, u);
          c.mesh.scale.setScalar(sc);
          c.edgeMat.opacity = isHero ? 0.5 : 0.25 + 0.1 * u;
        }
      }

      portalGroup.children.forEach((frame, idx) => {
        frame.rotation.z += dt * (idx % 2 === 0 ? 0.16 : -0.14);
      });

      chamberGroup.children.forEach((holder, idx) => {
        const mesh = holder.children[0];
        if (mesh) {
          mesh.rotation.y += dt * 0.55;
          mesh.rotation.x += dt * 0.25;
          mesh.position.y = Math.sin(t * 1.4 + idx) * 0.32;
        }
      });

      productTargets.forEach((item, idx) => {
        const isActive = idx === workIdx;
        item.group.position.y =
          0.15 + Math.sin(t * 1.1 + idx) * 0.08 + (isActive ? 0.22 : 0);
        const s = isActive ? 1.08 : 0.94;
        item.group.scale.lerp(new THREE.Vector3(s, s, s), 1 - Math.exp(-5 * dt));
      });

      spireGroup.children.forEach((ring, idx) => {
        ring.rotation.z += dt * (0.2 + idx * 0.05);
      });

      floorMat.uniforms.uTime.value = t;
      particleMat.uniforms.uTime.value = t;
      particles.rotation.y = t * 0.008;

      liveStateRef.current.veilIntensity = THREE.MathUtils.lerp(
        liveStateRef.current.veilIntensity,
        0,
        Math.min(dt * 3.5, 1)
      );
      veilMat.uniforms.uIntensity.value = liveStateRef.current.veilIntensity;
      veilMat.uniforms.uTime.value = t;

      veilMesh.position.copy(camera.position);
      veilMesh.quaternion.copy(camera.quaternion);
      veilMesh.translateZ(-2.2);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("resize", onResize);
      videos.forEach((v) => {
        v.pause();
        v.src = "";
      });
      textures.forEach((tx) => tx.dispose());
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerDragRef, scrollProgressRef, setActiveWorkIndex, setInspectedProject]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 h-full w-full bg-[#050811]">
      <div ref={mountRef} className="h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(5,8,17,0.68)_100%)]" />
    </div>
  );
}