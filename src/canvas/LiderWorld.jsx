import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const MONOLITH_BLOCKS = [
  { pos: [-1.1, 0.9, 0.2], scale: [0.68, 0.68, 0.68], color: "#1092bf", emissive: "#0c4a6e" },
  { pos: [-0.3, 1.15, -0.3], scale: [0.52, 0.52, 0.52], color: "#38bdf8", emissive: "#0369a1" },
  { pos: [0.45, 0.85, 0.35], scale: [0.76, 0.76, 0.76], color: "#0f172a", emissive: "#1092bf" },
  { pos: [-0.85, 0.1, -0.45], scale: [0.62, 0.62, 0.62], color: "#082f49", emissive: "#0284c7" },
  { pos: [0.0, 0.0, 0.0], scale: [0.95, 0.95, 0.95], color: "#070b14", emissive: "#1092bf" },
  { pos: [0.95, 0.15, -0.2], scale: [0.58, 0.58, 0.58], color: "#6366f1", emissive: "#312e81" },
  { pos: [-0.45, -0.85, 0.3], scale: [0.7, 0.7, 0.7], color: "#14b8a6", emissive: "#115e59" },
  { pos: [0.4, -0.75, -0.4], scale: [0.54, 0.54, 0.54], color: "#0f172a", emissive: "#38bdf8" },
  { pos: [1.15, -0.55, 0.25], scale: [0.44, 0.44, 0.44], color: "#f59e0b", emissive: "#92400e" },
];

function ParticleField() {
  const pointsRef = useRef(null);
  const count = 1500;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#1092bf"),
      new THREE.Color("#38bdf8"),
      new THREE.Color("#818cf8"),
      new THREE.Color("#2dd4bf"),
      new THREE.Color("#f59e0b"),
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 34;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 28 - 4;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  const shaderMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        },
        vertexShader: `
          attribute vec3 aColor;
          varying vec3 vColor;
          uniform float uTime;
          uniform float uPixelRatio;

          void main() {
            vColor = aColor;
            vec3 p = position;
            p.y += sin(uTime * 0.35 + position.x * 0.4) * 0.25;
            p.x += cos(uTime * 0.25 + position.z * 0.3) * 0.2;
            vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
            gl_PointSize = (28.0 * uPixelRatio) * (1.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          void main() {
            float d = distance(gl_PointCoord, vec2(0.5));
            if (d > 0.5) discard;
            float strength = pow(1.0 - d * 2.0, 2.2);
            gl_FragColor = vec4(vColor, strength * 0.85);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  useFrame((state) => {
    shaderMaterial.uniforms.uTime.value = state.clock.elapsedTime;
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015;
    }
  });

  return (
    <points ref={pointsRef} material={shaderMaterial}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
      </bufferGeometry>
    </points>
  );
}

function ArchitecturalRings({ scrollProgressRef }) {
  const ringGroupRef = useRef(null);

  useFrame((state) => {
    if (!ringGroupRef.current) return;
    const t = state.clock.elapsedTime;
    const p = scrollProgressRef.current;
    ringGroupRef.current.rotation.z = t * 0.06 + p * Math.PI * 0.8;
    ringGroupRef.current.rotation.x = Math.sin(t * 0.2) * 0.15 + p * 0.4;
  });

  return (
    <group ref={ringGroupRef} position={[0, 0, -2.5]}>
      {[3.4, 5.1, 7.2].map((radius, idx) => (
        <mesh key={radius} rotation={[idx * 0.45, idx * 0.35, 0]}>
          <torusGeometry args={[radius, 0.015 + idx * 0.004, 16, 120]} />
          <meshBasicMaterial
            color={idx === 0 ? "#1092bf" : idx === 1 ? "#818cf8" : "#2dd4bf"}
            transparent
            opacity={0.28 - idx * 0.06}
          />
        </mesh>
      ))}
    </group>
  );
}

function TransitionVeil({ transitionTrigger }) {
  const meshRef = useRef(null);
  const { camera } = useThree();
  const intensityRef = useRef(0);

  const veilMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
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
            float wave = sin(vUv.y * 8.0 + uTime * 6.0) * 0.08;
            float radial = distance(vUv, vec2(0.5 + wave, 0.5));
            float glow = smoothstep(0.9, 0.05, radial) * uIntensity;
            vec3 col = mix(vec3(0.06, 0.57, 0.75), vec3(0.45, 0.38, 0.96), vUv.x);
            gl_FragColor = vec4(col, glow * 0.45);
          }
        `,
        transparent: true,
        depthTest: false,
        blending: THREE.AdditiveBlending,
      }),
    []
  );

  useEffect(() => {
    if (transitionTrigger > 0) {
      intensityRef.current = 1.0;
    }
  }, [transitionTrigger]);

  useFrame((state, delta) => {
    intensityRef.current = THREE.MathUtils.lerp(intensityRef.current, 0, Math.min(delta * 3.5, 1));
    veilMat.uniforms.uIntensity.value = intensityRef.current;
    veilMat.uniforms.uTime.value = state.clock.elapsedTime;

    if (meshRef.current) {
      meshRef.current.position.copy(camera.position);
      meshRef.current.quaternion.copy(camera.quaternion);
      meshRef.current.translateZ(-2.0);
    }
  });

  return (
    <mesh ref={meshRef} material={veilMat} renderOrder={999}>
      <planeGeometry args={[12, 8]} />
    </mesh>
  );
}

export default function LiderWorld({
  pathname,
  scrollProgressRef,
  pointerDragRef,
  transitionTrigger,
}) {
  const floatRef = useRef(null);
  const clusterRef = useRef(null);
  const { camera, pointer } = useThree();

  const targetCamPos = useMemo(() => new THREE.Vector3(0, 0, 7.2), []);
  const targetLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const currentLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const p = scrollProgressRef.current;
    const dt = Math.min(delta, 0.05);

    if (pathname === "/") {
      if (p < 0.22) {
        const local = p / 0.22;
        targetCamPos.set(pointer.x * 0.55, pointer.y * 0.35, 7.2 - local * 2.2);
        targetLookAt.set(0, 0, 0);
      } else if (p < 0.52) {
        const local = (p - 0.22) / 0.3;
        targetCamPos.set(-3.2 + local * 6.4 + pointer.x * 0.4, 0.4 + pointer.y * 0.25, 4.6);
        targetLookAt.set(-1.5 + local * 3.0, 0, -0.5);
      } else if (p < 0.78) {
        const local = (p - 0.52) / 0.26;
        targetCamPos.set(3.2 - local * 3.2, -0.6 + local * 1.4, 5.4 - local * 1.1);
        targetLookAt.set(0, 0.1, 0);
      } else {
        const local = (p - 0.78) / 0.22;
        targetCamPos.set(pointer.x * 0.4, 0.8 + local * 2.2, 4.3 + local * 4.5);
        targetLookAt.set(0, local * 0.6, 0);
      }
    } else if (pathname === "/services") {
      targetCamPos.set(3.4 + pointer.x * 0.4, 0.6 + pointer.y * 0.3, 5.2);
      targetLookAt.set(0.4, 0, 0);
    } else if (pathname === "/clients") {
      targetCamPos.set(-2.8 + pointer.x * 0.4, -0.5 + pointer.y * 0.3, 5.6);
      targetLookAt.set(0, 0, 0);
    } else if (pathname === "/about") {
      targetCamPos.set(pointer.x * 0.4, 2.6 + pointer.y * 0.3, 6.2);
      targetLookAt.set(0, 0.2, 0);
    } else {
      targetCamPos.set(1.6 + pointer.x * 0.25, -1.6 + pointer.y * 0.25, 7.6);
      targetLookAt.set(0, -0.2, 0);
    }

    camera.position.lerp(targetCamPos, 1 - Math.exp(-3.2 * dt));
    currentLookAt.lerp(targetLookAt, 1 - Math.exp(-4.0 * dt));
    camera.lookAt(currentLookAt);

    // Native smooth float motion (replaces Drei Float)
    if (floatRef.current) {
      floatRef.current.position.y = Math.sin(t * 1.4) * 0.18;
      floatRef.current.rotation.z = Math.cos(t * 0.9) * 0.06;
    }

    if (clusterRef.current) {
      const drag = pointerDragRef.current;
      const targetRotY = t * 0.14 + drag.x * 0.008 + p * Math.PI * 1.2;
      const targetRotX = Math.sin(t * 0.3) * 0.08 + drag.y * 0.005;

      clusterRef.current.rotation.y = THREE.MathUtils.lerp(
        clusterRef.current.rotation.y,
        targetRotY,
        1 - Math.exp(-5 * dt)
      );
      clusterRef.current.rotation.x = THREE.MathUtils.lerp(
        clusterRef.current.rotation.x,
        targetRotX,
        1 - Math.exp(-5 * dt)
      );
    }
  });

  return (
    <>
      <color attach="background" args={["#050811"]} />
      <fogExp2 attach="fog" args={["#050811", 0.068]} />

      <ambientLight intensity={0.45} />
      <directionalLight position={[6, 8, 6]} intensity={2.2} color="#38bdf8" />
      <pointLight position={[-5, -3, 3]} intensity={14} distance={18} color="#1092bf" />
      <pointLight position={[5, 4, -2]} intensity={12} distance={18} color="#818cf8" />
      <pointLight position={[0, -5, 4]} intensity={8} distance={15} color="#f59e0b" />

      <ParticleField />

      <group ref={floatRef}>
        <group ref={clusterRef}>
          {MONOLITH_BLOCKS.map((block, index) => (
            <mesh key={index} position={block.pos} scale={block.scale}>
              <boxGeometry args={[1, 1, 1]} />
              {index % 3 === 0 ? (
                <meshPhysicalMaterial
                  color={block.color}
                  emissive={block.emissive}
                  emissiveIntensity={0.4}
                  roughness={0.08}
                  metalness={0.15}
                  transmission={0.78}
                  thickness={0.8}
                  ior={1.45}
                  clearcoat={1}
                  iridescence={0.6}
                />
              ) : (
                <meshPhysicalMaterial
                  color={block.color}
                  emissive={block.emissive}
                  emissiveIntensity={0.65}
                  roughness={0.14}
                  metalness={0.82}
                  clearcoat={1}
                  clearcoatRoughness={0.1}
                />
              )}
            </mesh>
          ))}
        </group>
      </group>

      <ArchitecturalRings scrollProgressRef={scrollProgressRef} />
      <TransitionVeil transitionTrigger={transitionTrigger} />
    </>
  );
}