"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdaptiveDpr } from "@react-three/drei";
import * as THREE from "three";

/* ── Particle Field ─────────────────────────────────────── */
function ParticleField() {
  const meshRef = useRef<THREE.Points>(null!);
  const count = 1800;

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
      sz[i] = Math.random() * 1.5 + 0.3;
    }
    return [pos, sz];
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.015;
    meshRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.01) * 0.05;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#00f5ff"
        transparent
        opacity={0.45}
        sizeAttenuation
        fog={false}
      />
    </points>
  );
}

/* ── Main Icosahedron Wireframe ─────────────────────────── */
function HeroMesh({ mouseX, mouseY }: { mouseX: React.MutableRefObject<number>; mouseY: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null!);
  const innerRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      // Smooth mouse-driven tilt
      const targetX = mouseY.current * 0.4;
      const targetY = mouseX.current * 0.4;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.04;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.04;
      groupRef.current.rotation.z = Math.sin(t * 0.3) * 0.05;
    }
    if (innerRef.current) {
      innerRef.current.rotation.x = t * 0.12;
      innerRef.current.rotation.y = t * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Outer glowing wireframe */}
      <mesh>
        <icosahedronGeometry args={[2.4, 1]} />
        <meshStandardMaterial
          color="#00f5ff"
          wireframe
          emissive="#00f5ff"
          emissiveIntensity={0.6}
          transparent
          opacity={0.22}
        />
      </mesh>
      {/* Mid wireframe */}
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.7, 1]} />
        <meshStandardMaterial
          color="#7b2fbe"
          wireframe
          emissive="#7b2fbe"
          emissiveIntensity={0.8}
          transparent
          opacity={0.35}
        />
      </mesh>
      {/* Solid inner sphere */}
      <mesh>
        <sphereGeometry args={[0.85, 32, 32]} />
        <meshStandardMaterial
          color="#050510"
          emissive="#00f5ff"
          emissiveIntensity={0.08}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
      {/* Rim light halo */}
      <mesh>
        <torusGeometry args={[2.45, 0.006, 4, 80]} />
        <meshStandardMaterial
          color="#00f5ff"
          emissive="#00f5ff"
          emissiveIntensity={2}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

/* ── Ambient Grid ───────────────────────────────────────── */
function GridPlane() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]}>
      <planeGeometry args={[40, 40, 30, 30]} />
      <meshStandardMaterial
        color="#00f5ff"
        wireframe
        transparent
        opacity={0.04}
      />
    </mesh>
  );
}

/* ── Scene ──────────────────────────────────────────────── */
function Scene({ mouseX, mouseY }: { mouseX: React.MutableRefObject<number>; mouseY: React.MutableRefObject<number> }) {
  const { viewport } = useThree();
  const isMobile = viewport.width < 6;

  return (
    <>
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 15, 35]} />

      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={3} color="#00f5ff" />
      <pointLight position={[-5, -3, -5]} intensity={2} color="#7b2fbe" />
      <pointLight position={[0, 0, 3]} intensity={1.5} color="#ffffff" />

      <ParticleField />
      <GridPlane />
      {!isMobile && (
        <group position={[3.5, 0, 0]}>
          <HeroMesh mouseX={mouseX} mouseY={mouseY} />
        </group>
      )}
      {isMobile && (
        <group position={[0, 0, 0]} scale={0.7}>
          <HeroMesh mouseX={mouseX} mouseY={mouseY} />
        </group>
      )}
      <AdaptiveDpr pixelated />
    </>
  );
}

/* ── Export ─────────────────────────────────────────────── */
export default function HeroCanvas({
  mouseX,
  mouseY,
}: {
  mouseX: React.MutableRefObject<number>;
  mouseY: React.MutableRefObject<number>;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      style={{ width: "100%", height: "100%" }}
      dpr={[1, 1.5]}
    >
      <Scene mouseX={mouseX} mouseY={mouseY} />
    </Canvas>
  );
}
