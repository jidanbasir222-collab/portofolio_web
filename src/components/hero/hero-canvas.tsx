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
      // Subtle pointer-follow parallax + continuous smooth rotation
      const targetX = state.pointer.y * 0.25;
      const targetY = state.pointer.x * 0.35 + t * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.22;
      ringRef.current.rotation.x = Math.sin(t * 0.35) * 0.35;
    }
    if (outerWireRef.current) {
      outerWireRef.current.rotation.y -= delta * 0.1;
      outerWireRef.current.rotation.z += delta * 0.06;
    }
  });

  const particlePositions = useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.4 + (i % 5) * 0.16;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, []);

  return (
    <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.45}>
      <group ref={groupRef}>
        {/* Core metallic icosahedron */}
        <mesh>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshStandardMaterial
            color={isDark ? "#9c9589" : "#d8d1c4"}
            metalness={0.85}
            roughness={0.22}
            flatShading
          />
        </mesh>

        {/* Precision wireframe shell */}
        <mesh ref={outerWireRef}>
          <icosahedronGeometry args={[1.52, 1]} />
          <meshBasicMaterial
            color={isDark ? "#b75d42" : "#994b35"}
            wireframe
            transparent
            opacity={isDark ? 0.5 : 0.65}
          />
        </mesh>

        {/* Orbital torus accent */}
        <mesh ref={ringRef} rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[1.95, 0.018, 16, 100]} />
          <meshStandardMaterial
            color="#bac2ad"
            emissive="#9aa38e"
            emissiveIntensity={0.12}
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
            size={0.035}
            color={isDark ? "#aaa99f" : "#66735d"}
            transparent
            opacity={0.75}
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
      dpr={[1, 1.45]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={isDark ? 0.65 : 1.0} />
      <directionalLight position={[4, 5, 4]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, -3, 3]} intensity={1.15} color="#b75d42" />
      <pointLight position={[3, -4, -2]} intensity={0.9} color="#bac2ad" />
      <GeometricSculpture isDark={isDark} />
    </Canvas>
  );
}
