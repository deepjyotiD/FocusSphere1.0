import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useStore, MODES } from '@/store/useStore';

/* ── Floating orb ── */
function Orb({ color, angle, elevation, radius = 2 }) {
  const ref   = useRef();
  const speed = useRef(0.007 + Math.random() * 0.003);
  return (
    <mesh
      ref={ref}
      position={[Math.cos(angle) * radius, elevation, Math.sin(angle) * 0.7]}
    >
      <sphereGeometry args={[0.03 + Math.random() * 0.04, 16, 16]} />
      <meshBasicMaterial color={color} transparent opacity={0.5 + Math.random() * 0.3} />
    </mesh>
  );
}

/* ── Star field ── */
function Stars() {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(450 * 3);
    for (let i = 0; i < 450; i++) {
      const r  = 3.8 + Math.random() * 6;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.random() * Math.PI;
      arr[i * 3]     = r * Math.sin(ph) * Math.cos(th);
      arr[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
      arr[i * 3 + 2] = r * Math.cos(ph);
    }
    return arr;
  }, []);

  useFrame(() => { if (ref.current) ref.current.rotation.y += 0.0003; });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ffffff" size={0.022} transparent opacity={0.38} />
    </points>
  );
}

/* ── Main sphere group ── */
export function FocusSphere({ magnetX = 0, magnetY = 0 }) {
  const sphereRef  = useRef();
  const wireRef    = useRef();
  const ringRef    = useRef();
  const orbGroupRef = useRef();
  const sphereMatRef = useRef();
  const glightRef  = useRef();
  const rlightRef  = useRef();
  const t          = useRef(0);

  const mode    = useStore(s => s.mode);
  const running = useStore(s => s.running);
  const timeLeft = useStore(s => s.timeLeft);

  const cfg     = MODES[mode];

  // Orb configs (stable across renders)
  const orbConfigs = useMemo(() => {
    const colors = [0x8B5CF6, 0x06B6D4, 0xEC4899, 0xa78bfa, 0x10B981, 0x38bdf8];
    return colors.map((color, i) => ({
      color,
      angle:     (i / colors.length) * Math.PI * 2,
      elevation: (Math.random() - 0.5) * 1.2,
    }));
  }, []);

  useFrame(() => {
    t.current += 0.01;
    const tick = t.current;

    if (!sphereRef.current) return;

    // Sphere rotation + bob
    sphereRef.current.rotation.y += 0.004;
    sphereRef.current.rotation.x  = Math.sin(tick * 0.3) * 0.07;

    // Magnetic attraction to cursor
    sphereRef.current.position.x += (magnetX * 0.18 - sphereRef.current.position.x) * 0.04;
    sphereRef.current.position.y += (magnetY * 0.12 - sphereRef.current.position.y) * 0.04;

    // Wireframe counter-rotation
    if (wireRef.current) {
      wireRef.current.rotation.y -= 0.003;
      wireRef.current.rotation.x  = Math.cos(tick * 0.22) * 0.04;
      wireRef.current.position.x  = sphereRef.current.position.x * 0.9;
      wireRef.current.position.y  = sphereRef.current.position.y * 0.9;
    }

    // Ring spin
    if (ringRef.current) ringRef.current.rotation.z += 0.0025;

    // Orb group rotation
    if (orbGroupRef.current) {
      orbGroupRef.current.rotation.y += 0.007;
      orbGroupRef.current.rotation.x  = Math.sin(tick * 0.25) * 0.15;
    }

    // Glow light pulse
    if (glightRef.current) glightRef.current.intensity = 3.5 + Math.sin(tick * 2.5) * 1.3;

    // Rim light orbit
    if (rlightRef.current) {
      rlightRef.current.position.x = Math.cos(tick * 0.18) * 3;
      rlightRef.current.position.z = Math.sin(tick * 0.18) * 2;
    }

    // Emissive ramp during focus
    if (sphereMatRef.current) {
      if (running && mode === 'focus') {
        const progress = 1 - timeLeft / MODES.focus.dur;
        sphereMatRef.current.emissiveIntensity = 0.18 + progress * 0.7 + Math.sin(tick * 3) * 0.04;
      } else {
        sphereMatRef.current.emissiveIntensity = 0.3;
      }
      // Sync emissive color to mode
      sphereMatRef.current.emissive.set(cfg.hex);
    }

    // Sync torus / wireframe colors
    if (ringRef.current) ringRef.current.material.color.set(cfg.hex);
    if (wireRef.current) wireRef.current.material.color.set(cfg.hex);
    if (glightRef.current) glightRef.current.color.set(cfg.hex);
  });

  return (
    <>
      {/* Lights */}
      <ambientLight color={0x0a0020} intensity={1} />
      <pointLight ref={glightRef} color={cfg.hex} intensity={4.5} distance={15} position={[0, 0, 3.2]} />
      <pointLight ref={rlightRef} color={0x06B6D4} intensity={2} distance={10} position={[-3, 2, -2]} />
      <pointLight color={0x4c0090} intensity={2.2} distance={10} position={[1, -2, -3]} />

      {/* Core sphere */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[1.1, 128, 128]} />
        <meshStandardMaterial
          ref={sphereMatRef}
          color={0x0d0020}
          emissive={cfg.hex}
          emissiveIntensity={0.3}
          metalness={0.9}
          roughness={0.05}
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh ref={wireRef}>
        <sphereGeometry args={[1.13, 16, 16]} />
        <meshBasicMaterial color={cfg.hex} wireframe transparent opacity={0.07} />
      </mesh>

      {/* Back-face halo */}
      <mesh>
        <sphereGeometry args={[1.28, 32, 32]} />
        <meshBasicMaterial color={cfg.hex} transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>

      {/* Orbital ring */}
      <mesh ref={ringRef} rotation={[Math.PI * 0.3, 0, Math.PI * 0.08]}>
        <torusGeometry args={[1.82, 0.012, 8, 128]} />
        <meshBasicMaterial color={cfg.hex} transparent opacity={0.18} />
      </mesh>

      {/* Star field */}
      <Stars />

      {/* Floating orbs */}
      <group ref={orbGroupRef}>
        {orbConfigs.map((orb, i) => (
          <Orb key={i} {...orb} />
        ))}
      </group>
    </>
  );
}
