"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { detectWebGLSupport } from "@/engine/quality";

interface CakeSceneProps {
  litMask: boolean[];
  onToggleCandle: (idx: number) => void;
}

function CakeMesh({ litMask, onToggleCandle }: CakeSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const flameRefs = useRef<Array<THREE.Mesh | null>>([]);
  const allOut = litMask.every((lit) => !lit);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.16;
    }
    flameRefs.current.forEach((flame, idx) => {
      if (!flame) return;
      const isLit = litMask[idx];
      const f = isLit ? 1 + Math.sin(t * 11 + idx * 1.9) * 0.14 : 0.001;
      flame.scale.set(isLit ? 1 : 0.001, f, isLit ? 1 : 0.001);
    });
  });

  const berries = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return [Math.cos(a) * 0.72, 1.07, Math.sin(a) * 0.72] as [number, number, number];
  });

  const pearlRing = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return [Math.cos(a) * 1.24, -0.02, Math.sin(a) * 1.24] as [number, number, number];
  });

  return (
    <group>
      <group ref={groupRef} position={[0, -0.22, 0]}>
        {/* Gold ceramic cake stand */}
        <mesh position={[0, -0.34, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.62, 1.56, 0.12, 48]} />
          <meshStandardMaterial color="#D4AF67" metalness={0.78} roughness={0.22} />
        </mesh>
        <mesh position={[0, -0.62, 0]} castShadow>
          <cylinderGeometry args={[0.38, 0.65, 0.5, 32]} />
          <meshStandardMaterial color="#c9a259" metalness={0.75} roughness={0.24} />
        </mesh>

        {/* Bottom sponge + buttercream tier */}
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.22, 1.24, 0.72, 48]} />
          <meshStandardMaterial color="#f6e7dc" roughness={0.58} />
        </mesh>
        {/* Rose frosting drip collar */}
        <mesh position={[0, 0.5, 0]}>
          <torusGeometry args={[1.19, 0.08, 12, 48]} />
          <meshStandardMaterial color="#F5A8C5" roughness={0.35} />
        </mesh>
        {/* Pearl border */}
        {pearlRing.map((pos, i) => (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial color="#fff8f0" roughness={0.28} metalness={0.15} />
          </mesh>
        ))}

        {/* Top tier */}
        <mesh position={[0, 0.78, 0]} castShadow>
          <cylinderGeometry args={[0.84, 0.87, 0.54, 48]} />
          <meshStandardMaterial color="#f9cbd9" roughness={0.44} />
        </mesh>
        <mesh position={[0, 1.03, 0]}>
          <cylinderGeometry args={[0.86, 0.86, 0.06, 48]} />
          <meshStandardMaterial color="#fff8f0" roughness={0.35} />
        </mesh>

        {/* Roseberries topping */}
        {berries.map((pos, i) => (
          <mesh key={i} position={pos} castShadow>
            <sphereGeometry args={[0.075, 14, 14]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#c8466d" : "#D4AF67"} roughness={0.3} metalness={i % 2 === 0 ? 0.05 : 0.65} />
          </mesh>
        ))}

        {/* 5 interactive candles */}
        {litMask.map((isLit, i) => {
          const angle = (i / litMask.length) * Math.PI * 2;
          const x = Math.cos(angle) * 0.42;
          const z = Math.sin(angle) * 0.42;
          return (
            <group
              key={i}
              position={[x, 1.28, z]}
              onClick={(e) => {
                e.stopPropagation();
                onToggleCandle(i);
              }}
            >
              <mesh castShadow>
                <cylinderGeometry args={[0.042, 0.046, 0.46, 16]} />
                <meshStandardMaterial color={i % 2 === 0 ? "#FFF9F5" : "#D5A6FF"} roughness={0.45} />
              </mesh>
              <mesh
                ref={(el) => {
                  flameRefs.current[i] = el;
                }}
                position={[0, 0.34, 0]}
              >
                <coneGeometry args={[0.068, 0.24, 14]} />
                <meshStandardMaterial
                  color="#ffe48f"
                  emissive="#ff9f38"
                  emissiveIntensity={2.6}
                />
              </mesh>
              {isLit && <pointLight position={[0, 0.38, 0]} color="#ffc773" intensity={0.8} distance={3} />}
            </group>
          );
        })}

        {allOut && <pointLight position={[0, 2, 0]} color="#D4AF67" intensity={2.2} distance={6} />}
      </group>

      <ContactShadows position={[0, -1.08, 0]} opacity={0.32} scale={6} blur={2.4} far={3} color="#4d3257" />
    </group>
  );
}

export function Flagship3DBirthdayCake({
  litMask,
  onToggleCandle,
}: CakeSceneProps) {
  const [webglOk] = useState(() => detectWebGLSupport());
  const allOut = litMask.every((l) => !l);

  if (!webglOk) {
    return (
      <div className="flex h-72 w-full items-center justify-center rounded-3xl bg-[#2d1e3e] text-white">
        <p className="font-serif text-2xl">{allOut ? "Your wish is made!" : "Tap the button below to blow out the candles"}</p>
      </div>
    );
  }

  return (
    <div
      className={`h-[360px] w-full cursor-pointer rounded-3xl transition-colors duration-700 sm:h-[420px] ${
        allOut
          ? "bg-[radial-gradient(circle_at_50%_30%,#3d245c,#171126)]"
          : "bg-[radial-gradient(circle_at_50%_30%,#523266,#221530)]"
      }`}
    >
      <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, 1.9, 4.7], fov: 38 }}>
        <ambientLight intensity={allOut ? 0.5 : 0.75} color="#fff1e4" />
        <directionalLight position={[4, 6, 4]} intensity={allOut ? 0.75 : 1.3} color="#ffebd2" castShadow />
        <CakeMesh litMask={litMask} onToggleCandle={onToggleCandle} />
      </Canvas>
    </div>
  );
}
