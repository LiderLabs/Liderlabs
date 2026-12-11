import { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "../../lib/gsap";

/* ============================================================================
   FOLDING SHOWCASE (Unseen-style 3D scroll choreography + WebGL liquid curve)
   Path: src/pages/Home/FoldingShowcase.jsx
   ============================================================================ */

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const smoothstepRange = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / Math.max(edge1 - edge0, 0.0001), 0, 1);
  return t * t * (3 - 2 * t);
};

const CAM_Z = 1500;
const SEGMENTS = 96;
const MAX_VELOCITY_PX = 1400;

const VERT = /* glsl */ `
  uniform vec2 uView;
  uniform vec2 uCenter;
  uniform vec2 uSize;
  uniform float uCurl;
  uniform float uTime;
  uniform float uCardScale;
  uniform float uCardOffsetY;
  uniform float uCardZ;
  uniform float uTiltX;
  uniform float uTiltZ;

  varying vec2 vUv;
  varying vec3 vPos;

  vec3 curveSheet(vec3 p) {
    float amt = min(abs(uCurl), 1.0);
    if (amt < 0.0005) return p;

    float dir = uCurl > 0.0 ? 1.0 : -1.0;
    float halfH = max(uView.y * 0.5, 1.0);

    // Smooth normalized position along scroll direction (-1..1)
    float ny = clamp((dir * p.y) / halfH, -1.2, 1.2);
    // Gentle progressive curve starting softly from trailing half (no sharp crease)
    float bendFactor = smoothstep(-0.45, 1.05, ny);

    // Subtle full-card pitch + smooth cylindrical arc
    float maxAngle = 0.46 * amt;
    float theta = bendFactor * bendFactor * maxAngle;

    p.y -= dir * (1.0 - cos(theta)) * halfH * 0.18;
    p.z += -sin(theta) * halfH * 0.30;

    // Gentle liquid buoyancy wave across the card
    p.z += sin(vUv.y * 3.14159265 + uTime * 2.5) * 14.0 * amt;
    return p;
  }

  void main() {
    vUv = uv;

    // Transform around card's own center before placing in viewport space
    vec3 local = vec3(position.xy * uSize, 0.0);
    local.xy *= uCardScale;

    float cz = cos(uTiltZ);
    float sz = sin(uTiltZ);
    local.xy = mat2(cz, -sz, sz, cz) * local.xy;

    float cx = cos(uTiltX);
    float sx = sin(uTiltX);
    float ly = local.y * cx - local.z * sx;
    float lz = local.y * sx + local.z * cx;
    local.y = ly;
    local.z = lz;

    vec3 p = vec3(uCenter.x, uCenter.y + uCardOffsetY, uCardZ) + local;
    p = curveSheet(p);
    vPos = p;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }
`;

const FRAG = /* glsl */ `
  uniform sampler2D uText;
  uniform sampler2D uMedia;
  uniform vec2 uSize;
  uniform vec4 uMediaRect;
  uniform float uRadius;
  uniform float uMediaAspect;
  uniform float uObjTop;
  uniform float uMediaScale;
  uniform float uMediaShift;
  uniform float uMediaReady;
  uniform float uHover;
  uniform float uOpacity;
  uniform float uCurl;
  uniform float uTime;
  uniform vec3 uBase;

  varying vec2 vUv;
  varying vec3 vPos;

  float sdRound(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  // Returns PREMULTIPLIED colour
  vec4 layer(vec2 uv) {
    vec4 txt = texture2D(uText, uv);

    vec2 px = vec2(uv.x, 1.0 - uv.y) * uSize;
    vec2 msize = uMediaRect.zw * uSize;
    vec2 loc = px - uMediaRect.xy * uSize;
    float sd = sdRound(loc - msize * 0.5, msize * 0.5, uRadius);
    float inside = 1.0 - smoothstep(-0.75, 0.75, sd);

    // object-fit: cover (centre for video, top for screenshots)
    vec2 lv = vec2(loc.x / msize.x, 1.0 - loc.y / msize.y);
    float fa = msize.x / msize.y;
    vec2 ratio = vec2(min(fa / uMediaAspect, 1.0), min(uMediaAspect / fa, 1.0));
    vec2 muv;
    muv.x = (lv.x - 0.5) * ratio.x + 0.5;
    float yCentre = (lv.y - 0.5) * ratio.y + 0.5;
    float yTop = 1.0 - ratio.y * (1.0 - lv.y);
    muv.y = mix(yCentre, yTop, uObjTop);

    // scroll parallax + hover zoom
    float sc = uMediaScale * (1.0 + uHover * 0.04);
    muv = (muv - 0.5) / sc + 0.5;
    muv.y += uMediaShift * ratio.y;

    vec3 col = mix(uBase, texture2D(uMedia, muv).rgb, uMediaReady);
    col *= 1.0 + uHover * 0.06;

    // soft water-light sheen
    float t = (lv.x + lv.y) * 0.5;
    float sh = pow(abs(t - 0.5) * 2.0, 1.4);
    col += (t < 0.5 ? vec3(0.22, 0.74, 0.97) * 0.08 : vec3(0.04)) * sh;

    // subtle bottom reflection (lighter so showcase images stay bright)
    float k = uRadius / 24.0;
    float g = 1.0 - smoothstep(0.0, 96.0 * k, msize.y - loc.y);
    col = mix(col, vec3(0.024, 0.094, 0.125), 0.38 * pow(g, 1.8));

    // 1px frame border
    float ring = smoothstep(-1.6, -0.6, sd) * (1.0 - smoothstep(-0.6, 0.4, sd));
    col = mix(col, vec3(1.0), ring * 0.16);

    vec4 media = vec4(col, inside);

    float a = txt.a + media.a * (1.0 - txt.a);
    vec3 rgbPremul = txt.rgb * txt.a + media.rgb * media.a * (1.0 - txt.a);
    return vec4(rgbPremul, a);
  }

  void main() {
    float amt = min(abs(uCurl), 1.0);

    // Fast path when still
    if (amt < 0.005) {
      vec4 c0 = layer(vUv);
      if (c0.a < 0.01) discard;
      gl_FragColor = vec4(c0.rgb / max(c0.a, 0.0001), c0.a * uOpacity);
      return;
    }

    vec2 uv = vUv;

    // Subtle water ripple travelling along the sheet while scrolling
    uv.x += sin(uv.y * 12.0 + uTime * 2.4) * 0.0025 * amt;
    uv.y += sin(uv.x * 8.0 + uTime * 1.9) * 0.0018 * amt;

    // Subtle chromatic edge split along scroll axis
    float off = amt * 0.0038;
    vec4 c0 = layer(uv);
    vec4 cr = layer(uv + vec2(0.0, off));
    vec4 cb = layer(uv - vec2(0.0, off));

    vec3 premul = vec3(cr.r, c0.g, cb.b);
    float a = max(c0.a, max(cr.a, cb.a));
    if (a < 0.01) discard;
    vec3 rgb = premul / max(a, 0.0001);

    // Correct +Z surface normal (dFdx x dFdy) so scrolling never dims the card
    vec3 n = normalize(cross(dFdx(vPos), dFdy(vPos)));
    float lit = clamp(dot(n, normalize(vec3(0.0, 0.25, 1.0))), 0.0, 1.0);
    float shade = mix(0.88, 1.04, smoothstep(0.15, 1.0, lit));
    rgb *= shade;

    gl_FragColor = vec4(rgb, a * uOpacity);
  }
`;

export default function FoldingShowcase({ rootRef, projects, liquid, onStatus }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const els = Array.from(root.querySelectorAll("[data-gl-card]"));
    if (!els.length) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      onStatus?.("failed");
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.innerWidth < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 100, CAM_Z * 4);
    camera.position.set(0, 0, CAM_Z);

    let W = 1;
    let H = 1;
    const resize = () => {
      W = canvas.clientWidth || window.innerWidth;
      H = canvas.clientHeight || window.innerHeight;
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      camera.fov = (2 * Math.atan(H / 2 / CAM_Z) * 180) / Math.PI;
      camera.updateProjectionMatrix();
    };
    resize();

    const geometry = new THREE.PlaneGeometry(1, 1, 1, SEGMENTS);
    const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1);
    blank.needsUpdate = true;
    const loader = new THREE.TextureLoader();
    const videos = [];
    const disposables = [geometry, blank];
    const cleanups = [];

    const cards = els.map((el, i) => {
      const proj = projects[i] || {};
      const item = el.closest("[data-showcase-item]") || el;
      const uniforms = {
        uView: { value: new THREE.Vector2(W, H) },
        uCenter: { value: new THREE.Vector2() },
        uSize: { value: new THREE.Vector2(100, 100) },
        uCurl: { value: 0 },
        uTime: { value: 0 },
        uCardScale: { value: 1 },
        uCardOffsetY: { value: 0 },
        uCardZ: { value: 0 },
        uTiltX: { value: 0 },
        uTiltZ: { value: 0 },
        uText: { value: blank },
        uMedia: { value: blank },
        uMediaRect: { value: new THREE.Vector4(0, 0.2, 1, 0.6) },
        uRadius: { value: 24 },
        uMediaAspect: { value: 1.6 },
        uObjTop: { value: proj.video ? 0 : 1 },
        uMediaScale: { value: 1.16 },
        uMediaShift: { value: 0 },
        uMediaReady: { value: 0 },
        uHover: { value: 0 },
        uOpacity: { value: 1 },
        uBase: { value: new THREE.Vector3(0.0235, 0.0941, 0.1255) },
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.frustumCulled = false;
      mesh.visible = false;
      mesh.renderOrder = i;
      scene.add(mesh);
      disposables.push(material);

      const card = {
        el,
        item,
        index: i,
        mesh,
        uniforms,
        proj,
        video: null,
        canvas: document.createElement("canvas"),
        textTex: null,
        natW: el.offsetWidth || 0,
        natH: el.offsetHeight || 0,
        hover: 0,
        targetPtrX: 0,
        targetPtrY: 0,
        ptrX: 0,
        ptrY: 0,
        cardScale: 1,
        cardOffsetY: 0,
        cardZ: 0,
        tiltX: 0,
        tiltZ: 0,
        opacity: 1,
        initialized: false,
        lastPlayTry: 0,
      };

      const onPointerMove = (e) => {
        const r = item.getBoundingClientRect();
        if (!r.width || !r.height) return;
        card.targetPtrX = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1);
        card.targetPtrY = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1);
      };
      const onPointerLeave = () => {
        card.targetPtrX = 0;
        card.targetPtrY = 0;
      };
      item.addEventListener("pointermove", onPointerMove, { passive: true });
      item.addEventListener("pointerleave", onPointerLeave, { passive: true });
      cleanups.push(() => {
        item.removeEventListener("pointermove", onPointerMove);
        item.removeEventListener("pointerleave", onPointerLeave);
      });

      const useImage = () => {
        if (!proj.image) return;
        loader.load(proj.image, (tex) => {
          tex.anisotropy = 4;
          uniforms.uMedia.value = tex;
          uniforms.uMediaAspect.value = tex.image.width / tex.image.height;
          uniforms.uObjTop.value = 1;
          uniforms.uMediaReady.value = 1;
          disposables.push(tex);
        });
      };

      if (proj.video) {
        const video = document.createElement("video");
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.setAttribute("playsinline", "");
        video.preload = "auto";
        video.src = proj.video;

        const onMeta = () => {
          if (video.videoWidth) uniforms.uMediaAspect.value = video.videoWidth / video.videoHeight;
        };
        video.addEventListener("loadedmetadata", onMeta);
        video.addEventListener("loadeddata", () => {
          onMeta();
          uniforms.uMediaReady.value = 1;
        });
        video.addEventListener("error", useImage);

        const vt = new THREE.VideoTexture(video);
        vt.minFilter = THREE.LinearFilter;
        vt.magFilter = THREE.LinearFilter;
        vt.generateMipmaps = false;
        uniforms.uMedia.value = vt;
        disposables.push(vt);
        card.video = video;
        videos.push(video);
      } else {
        useImage();
      }

      return card;
    });

    const buildText = (c) => {
      const { el } = c;
      const natW = el.offsetWidth;
      const natH = el.offsetHeight;
      if (!natW || !natH) return;

      const rect = el.getBoundingClientRect();
      const sc = rect.width / natW || 1;
      const maxT = renderer.capabilities.maxTextureSize;
      const tdpr = Math.min(
        window.devicePixelRatio || 1,
        mobile ? 1.5 : 2,
        maxT / natW,
        maxT / natH
      );

      const cv = c.canvas;
      cv.width = Math.max(1, Math.round(natW * tdpr));
      cv.height = Math.max(1, Math.round(natH * tdpr));
      const ctx = cv.getContext("2d");
      ctx.setTransform(tdpr, 0, 0, tdpr, 0, 0);
      ctx.clearRect(0, 0, natW, natH);

      const rel = (n) => {
        const r = n.getBoundingClientRect();
        return {
          x: (r.left - rect.left) / sc,
          y: (r.top - rect.top) / sc,
          w: r.width / sc,
          h: r.height / sc,
        };
      };

      el.querySelectorAll("[data-gl-text]").forEach((node) => {
        const cs = getComputedStyle(node);
        const r = rel(node);
        let text = node.textContent.replace(/\s+/g, " ").trim();
        if (cs.textTransform === "uppercase") text = text.toUpperCase();

        const isPill = node.hasAttribute("data-gl-pill");
        if (isPill) {
          const rad = r.h / 2;
          ctx.beginPath();
          ctx.moveTo(r.x + rad, r.y);
          ctx.arcTo(r.x + r.w, r.y, r.x + r.w, r.y + r.h, rad);
          ctx.arcTo(r.x + r.w, r.y + r.h, r.x, r.y + r.h, rad);
          ctx.arcTo(r.x, r.y + r.h, r.x, r.y, rad);
          ctx.arcTo(r.x, r.y, r.x + r.w, r.y, rad);
          ctx.closePath();
          ctx.fillStyle = "rgba(255,255,255,0.10)";
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = "rgba(255,255,255,0.20)";
          ctx.stroke();
        }

        ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        if ("letterSpacing" in ctx) {
          ctx.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
        }
        ctx.fillStyle = node.getAttribute("data-gl-color") || cs.color;
        ctx.textBaseline = "middle";

        if (node.hasAttribute("data-gl-wrap")) {
          ctx.textAlign = "left";
          const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5;
          const lines = [];
          let line = "";
          text.split(" ").forEach((word) => {
            const test = line ? `${line} ${word}` : word;
            if (ctx.measureText(test).width > r.w && line) {
              lines.push(line);
              line = word;
            } else {
              line = test;
            }
          });
          if (line) lines.push(line);
          lines.forEach((ln, k) => ctx.fillText(ln, r.x, r.y + lh * (k + 0.5)));
        } else if (isPill) {
          ctx.textAlign = "center";
          ctx.fillText(text, r.x + r.w / 2, r.y + r.h / 2);
        } else {
          ctx.textAlign = "left";
          ctx.fillText(text, r.x, r.y + r.h / 2);
        }
      });

      const frame = el.querySelector("[data-gl-frame]");
      if (frame) {
        const fr = rel(frame);
        c.uniforms.uMediaRect.value.set(fr.x / natW, fr.y / natH, fr.w / natW, fr.h / natH);
      }
      c.natW = natW;
      c.natH = natH;

      if (c.textTex) c.textTex.dispose();
      const tex = new THREE.CanvasTexture(cv);
      tex.minFilter = THREE.LinearFilter;
      tex.generateMipmaps = false;
      c.textTex = tex;
      c.uniforms.uText.value = tex;
    };

    const buildAll = () => cards.forEach(buildText);

    let buildTimer = 0;
    const scheduleBuild = () => {
      clearTimeout(buildTimer);
      buildTimer = window.setTimeout(buildAll, 60);
    };

    const ro = new ResizeObserver(scheduleBuild);
    els.forEach((el) => ro.observe(el));
    document.fonts?.ready.then(scheduleBuild);

    const onResize = () => {
      resize();
      cards.forEach((c) => c.uniforms.uView.value.set(W, H));
    };
    window.addEventListener("resize", onResize);

    let last = performance.now();
    let lastY = window.scrollY;
    let rawSmooth = 0;
    const spring = { x: 0, vel: 0 };
    let wasVisible = false;

    const tick = () => {
      const now = performance.now();
      const dt = clamp((now - last) / 1000, 0.001, 0.05);
      last = now;

      const y = window.scrollY;
      const raw = (y - lastY) / dt;
      lastY = y;
      rawSmooth += (raw - rawSmooth) * Math.min(1, dt * 12);
      const target = clamp(rawSmooth / MAX_VELOCITY_PX, -1, 1);
      const accel = (target - spring.x) * 85 - spring.vel * 10.5;
      spring.vel += accel * dt;
      spring.x += spring.vel * dt;

      const curl = reduce ? 0 : clamp(spring.x, -1.0, 1.0);
      if (liquid) liquid.v = curl;

      const sec = root.getBoundingClientRect();
      const sectionVisible = sec.bottom > -50 && sec.top < H + 50;
      if (!sectionVisible) {
        if (wasVisible) {
          wasVisible = false;
          cards.forEach((c) => {
            c.mesh.visible = false;
          });
          renderer.clear();
          videos.forEach((v) => {
            if (!v.paused) v.pause();
          });
        }
        return;
      }
      wasVisible = true;

      const time = now * 0.001;
      const damp = 1 - Math.exp(-10 * dt);

      cards.forEach((c) => {
        const r = c.el.getBoundingClientRect();
        const w = c.natW || r.width;
        const h = c.natH || r.height;
        const cs = getComputedStyle(c.item);
        const domOp = cs.visibility === "hidden" ? 0 : parseFloat(cs.opacity);
        const vis = domOp > 0.01 && r.bottom > -280 && r.top < H + 280 && w > 0;
        c.mesh.visible = vis;

        if (c.video) {
          if (vis && c.video.paused && now - c.lastPlayTry > 1000) {
            c.lastPlayTry = now;
            c.video.play().catch(() => {});
          } else if (!vis && !c.video.paused) {
            c.video.pause();
          }
        }
        if (!vis) return;

        // Viewport scroll progress: 0 entering bottom -> 0.5 centered -> 1 exiting top
        const p = clamp((H - r.top) / (H + r.height), 0, 1);

        c.hover += ((c.item.matches(":hover") ? 1 : 0) - c.hover) * Math.min(1, dt * 8);
        c.ptrX += (c.targetPtrX - c.ptrX) * Math.min(1, dt * 7);
        c.ptrY += (c.targetPtrY - c.ptrY) * Math.min(1, dt * 7);

        let targetScale = 1;
        let targetOffsetY = 0;
        let targetZ = 0;
        let targetTiltX = 0;
        let targetTiltZ = 0;
        let targetOpacity = domOp;

        if (!reduce) {
          const enter = smoothstepRange(0.0, 0.42, p);
          const exit = smoothstepRange(0.58, 1.0, p);
          const alt = c.index % 2 === 0 ? -1 : 1;

          targetScale = 0.91 + enter * 0.09 - exit * 0.05 + c.hover * 0.012;
          targetOffsetY = (1 - enter) * 56 - exit * 32;
          targetZ = -(1 - enter) * 90 - exit * 60 + c.hover * 24;
          targetTiltX = -(1 - enter) * 0.13 + exit * 0.10 - c.ptrY * 0.025 * c.hover;
          targetTiltZ =
            alt * ((1 - enter) * 0.032 - exit * 0.020) + c.ptrX * 0.012 * c.hover;
          targetOpacity =
            domOp *
            smoothstepRange(0.0, 0.16, p) *
            (1 - smoothstepRange(0.84, 1.0, p) * 0.65);
        }

        if (!c.initialized) {
          c.cardScale = targetScale;
          c.cardOffsetY = targetOffsetY;
          c.cardZ = targetZ;
          c.tiltX = targetTiltX;
          c.tiltZ = targetTiltZ;
          c.opacity = targetOpacity;
          c.initialized = true;
        } else {
          c.cardScale += (targetScale - c.cardScale) * damp;
          c.cardOffsetY += (targetOffsetY - c.cardOffsetY) * damp;
          c.cardZ += (targetZ - c.cardZ) * damp;
          c.tiltX += (targetTiltX - c.tiltX) * damp;
          c.tiltZ += (targetTiltZ - c.tiltZ) * damp;
          c.opacity += (targetOpacity - c.opacity) * damp;
        }

        const u = c.uniforms;
        u.uCenter.value.set(r.left + r.width / 2 - W / 2, H / 2 - (r.top + r.height / 2));
        u.uSize.value.set(w, h);
        u.uRadius.value = c.natW ? (24 * w) / c.natW : 24;
        u.uCurl.value = curl;
        u.uTime.value = time;
        u.uCardScale.value = c.cardScale;
        u.uCardOffsetY.value = c.cardOffsetY;
        u.uCardZ.value = c.cardZ;
        u.uTiltX.value = c.tiltX;
        u.uTiltZ.value = c.tiltZ;
        u.uOpacity.value = c.opacity;

        // Inner-frame media parallax + subtle zoom across viewport travel
        u.uMediaScale.value = 1.18 - p * 0.04;
        u.uMediaShift.value = reduce ? 0 : (p - 0.5) * 0.10;
        u.uHover.value = c.hover;
      });

      renderer.render(scene, camera);
    };

    let tickerAdded = false;
    const startRaf = requestAnimationFrame(() => {
      gsap.ticker.add(tick);
      tickerAdded = true;
    });

    onStatus?.("ready");

    return () => {
      cancelAnimationFrame(startRaf);
      if (tickerAdded) gsap.ticker.remove(tick);
      clearTimeout(buildTimer);
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      cleanups.forEach((fn) => fn());
      videos.forEach((v) => {
        v.pause();
        v.removeAttribute("src");
        v.load();
      });
      cards.forEach((c) => c.textTex?.dispose());
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [rootRef, projects, liquid, onStatus]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ clipPath: "inset(0)", pointerEvents: "none" }}
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 h-full w-full"
        style={{ pointerEvents: "none" }}
      />
    </div>
  );
}