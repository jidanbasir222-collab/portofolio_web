"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function GeometricSculpture({ isDark }: { isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerWireRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.28;
      const targetY = state.pointer.x * 0.38 + t * 0.16;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.055);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.055);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.24;
      ringRef.current.rotation.x = Math.sin(t * 0.35) * 0.38;
    }
    if (outerWireRef.current) {
      outerWireRef.current.rotation.y -= delta * 0.12;
      outerWireRef.current.rotation.z += delta * 0.07;
    }
  });

  const particlePositions = useMemo(() => {
    const count = 110;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.35 + (i % 5) * 0.16;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  return (
    <Float speed={1.6} rotationIntensity={0.28} floatIntensity={0.5}>
      <group ref={groupRef}>
        {/* Core metallic icosahedron */}
        <mesh>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshStandardMaterial
            color={isDark ? "#18181b" : "#e4e4e7"}
            metalness={0.85}
            roughness={0.22}
            flatShading
          />
        </mesh>

        {/* Precision wireframe shell */}
        <mesh ref={outerWireRef}>
          <icosahedronGeometry args={[1.52, 1]} />
          <meshBasicMaterial
            color="#6366f1"
            wireframe
            transparent
            opacity={isDark ? 0.55 : 0.7}
          />
        </mesh>

        {/* Orbital torus accent */}
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[1.95, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.45}
            metalness={0.6}
            roughness={0.2}
          />
        </mesh>

        {/* Structured spherical particle field */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particlePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={0.036}
            color={isDark ? "#a1a1aa" : "#4f46e5"}
            transparent
            opacity={0.78}
            sizeAttenuation
          />
        </points>
      </group>
    </Float>
  );
}

export function HeroCanvas({ isDark }: { isDark: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={isDark ? 0.65 : 1.0} />
      <directionalLight position={[4, 5, 4]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, -3, 3]} intensity={1.8} color="#6366f1" />
      <pointLight position={[3, -4, -2]} intensity={1.4} color="#22d3ee" />
      <GeometricSculpture isDark={isDark} />
    </Canvas>
  );
}
