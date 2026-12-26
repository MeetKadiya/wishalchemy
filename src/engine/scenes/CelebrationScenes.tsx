"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { createStarShape } from "./shared-shapes";

interface SceneProps {
  primary: string;
  secondary: string;
  accent: string;
  interacted: boolean;
  onInteract: () => void;
}

export function BirthdayRoomScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const cakeRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (cakeRef.current) {
      cakeRef.current.rotation.y = state.clock.elapsedTime * (interacted ? 0.85 : 0.25);
    }
  });

  const balloons: Array<[number, number, number, string]> = [
    [-2.2, 1.9, -1.2, primary],
    [-1.7, 2.5, -1.8, secondary],
    [2.1, 2.1, -1.1, accent],
    [1.6, 2.6, -1.9, primary],
  ];

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.55, 0]} receiveShadow>
        <circleGeometry args={[6.5, 48]} />
        <meshStandardMaterial color="#3c2a54" roughness={0.75} />
      </mesh>
      <group ref={cakeRef} position={[0, -0.1, 0]} onClick={onInteract}>
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.15, 1.2, 0.72, 32]} />
          <meshStandardMaterial color={primary} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.56, 0]} castShadow>
          <cylinderGeometry args={[0.78, 0.82, 0.5, 32]} />
          <meshStandardMaterial color="#fff3e8" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.36, 0]}>
          <torusGeometry args={[1.14, 0.08, 12, 32]} />
          <meshStandardMaterial color={accent} metalness={0.5} roughness={0.3} />
        </mesh>
        {[0, 1, 2].map((i) => {
          const angle = (i * Math.PI * 2) / 3;
          return (
            <group key={i} position={[Math.cos(angle) * 0.35, 0.95, Math.sin(angle) * 0.35]}>
              <mesh>
                <cylinderGeometry args={[0.045, 0.045, 0.38, 12]} />
                <meshStandardMaterial color={secondary} />
              </mesh>
              <mesh position={[0, 0.28, 0]}>
                <coneGeometry args={[0.075, 0.22, 12]} />
                <meshStandardMaterial color="#ffcf6b" emissive="#ff9f43" emissiveIntensity={interacted ? 2.4 : 1.4} />
              </mesh>
            </group>
          );
        })}
      </group>
      {balloons.map(([x, y, z, col], i) => (
        <Float key={i} speed={1.5 + i * 0.2} floatIntensity={0.6} position={[x, y, z]}>
          <mesh castShadow>
            <sphereGeometry args={[0.38, 24, 24]} />
            <meshStandardMaterial color={col} roughness={0.2} metalness={0.1} />
          </mesh>
          <mesh position={[0, -0.78, 0]}>
            <cylinderGeometry args={[0.01, 0.01, 0.9, 6]} />
            <meshStandardMaterial color="#e8d8ff" />
          </mesh>
        </Float>
      ))}
      <RoundedBox args={[0.85, 0.65, 0.85]} radius={0.06} position={[-1.9, -0.2, 0.8]} rotation={[0, 0.4, 0]} castShadow>
        <meshStandardMaterial color={secondary} roughness={0.45} />
      </RoundedBox>
      <RoundedBox args={[0.7, 0.55, 0.7]} radius={0.06} position={[1.85, -0.26, 0.9]} rotation={[0, -0.3, 0]} castShadow>
        <meshStandardMaterial color={accent} roughness={0.35} metalness={0.3} />
      </RoundedBox>
    </group>
  );
}

export function BlowCandlesScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const flameRefs = useRef<Array<THREE.Mesh | null>>([]);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    flameRefs.current.forEach((flame, idx) => {
      if (!flame) return;
      const flicker = 1 + Math.sin(t * 9 + idx * 1.4) * 0.16;
      flame.scale.set(interacted ? 0.001 : 1, interacted ? 0.001 : flicker, interacted ? 0.001 : 1);
    });
  });

  return (
    <group onClick={onInteract}>
      <mesh position={[0, -0.5, 0]} receiveShadow>
        <cylinderGeometry args={[2.6, 2.8, 0.2, 48]} />
        <meshStandardMaterial color="#422c5c" roughness={0.5} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[1.35, 1.4, 0.9, 40]} />
        <meshStandardMaterial color={primary} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.75, 0]} castShadow>
        <cylinderGeometry args={[0.92, 0.95, 0.65, 40]} />
        <meshStandardMaterial color="#fff1e5" roughness={0.3} />
      </mesh>
      {Array.from({ length: 5 }, (_, i) => {
        const angle = (i * Math.PI * 2) / 5;
        return (
          <group key={i} position={[Math.cos(angle) * 0.5, 1.25, Math.sin(angle) * 0.5]}>
            <mesh>
              <cylinderGeometry args={[0.04, 0.04, 0.45, 12]} />
              <meshStandardMaterial color={i % 2 === 0 ? secondary : accent} />
            </mesh>
            <mesh
              ref={(el) => {
                flameRefs.current[i] = el;
              }}
              position={[0, 0.34, 0]}
            >
              <coneGeometry args={[0.07, 0.24, 12]} />
              <meshStandardMaterial color="#ffe07d" emissive="#ff9933" emissiveIntensity={2.2} />
            </mesh>
          </group>
        );
      })}
      {!interacted && <pointLight position={[0, 2.1, 0]} color="#ffbe6b" intensity={3} distance={6} />}
    </group>
  );
}

export function SurpriseBoxScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const lidRef = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!lidRef.current) return;
    const targetY = interacted ? 1.55 : 0.75;
    const targetRotX = interacted ? -0.95 : 0;
    const targetZ = interacted ? -0.85 : 0;
    lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, targetY, delta * 3.5);
    lidRef.current.position.z = THREE.MathUtils.lerp(lidRef.current.position.z, targetZ, delta * 3.5);
    lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, targetRotX, delta * 3.5);
    if (!interacted) {
      lidRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 3) * 0.03;
    }
  });

  return (
    <group onClick={onInteract} position={[0, -0.25, 0]}>
      <RoundedBox args={[1.8, 1.5, 1.8]} radius={0.08} position={[0, 0, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={primary} roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.84, 1.52, 0.28]} />
        <meshStandardMaterial color={secondary} metalness={0.55} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.28, 1.52, 1.84]} />
        <meshStandardMaterial color={secondary} metalness={0.55} roughness={0.25} />
      </mesh>
      <group ref={lidRef} position={[0, 0.75, 0]}>
        <RoundedBox args={[1.98, 0.36, 1.98]} radius={0.06} castShadow>
          <meshStandardMaterial color={primary} roughness={0.3} />
        </RoundedBox>
        <mesh position={[-0.25, 0.32, 0]} rotation={[0, 0, 0.45]}>
          <torusGeometry args={[0.26, 0.07, 14, 24]} />
          <meshStandardMaterial color={secondary} metalness={0.6} roughness={0.22} />
        </mesh>
        <mesh position={[0.25, 0.32, 0]} rotation={[0, 0, -0.45]}>
          <torusGeometry args={[0.26, 0.07, 14, 24]} />
          <meshStandardMaterial color={secondary} metalness={0.6} roughness={0.22} />
        </mesh>
      </group>
      {interacted && (
        <Float speed={2} floatIntensity={0.9} position={[0, 1.35, 0]}>
          <mesh>
            <octahedronGeometry args={[0.38, 0]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.4} metalness={0.5} roughness={0.2} />
          </mesh>
        </Float>
      )}
    </group>
  );
}

export function NewYearCountdownScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const minuteHand = useRef<THREE.Mesh>(null);
  const hourHand = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (minuteHand.current) {
      minuteHand.current.rotation.z = interacted ? -t * 2.5 : -0.15 - Math.sin(t) * 0.05;
    }
    if (hourHand.current) {
      hourHand.current.rotation.z = interacted ? -t * 0.4 : -0.04;
    }
  });

  return (
    <group onClick={onInteract} position={[0, 0.65, 0]}>
      <mesh castShadow>
        <torusGeometry args={[1.45, 0.14, 20, 64]} />
        <meshStandardMaterial color={primary} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.38, 1.38, 0.08, 48]} />
        <meshStandardMaterial color="#1f1b38" roughness={0.35} metalness={0.2} />
      </mesh>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI * 2) / 12;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0.08]}>
            <sphereGeometry args={[i % 3 === 0 ? 0.09 : 0.05, 12, 12]} />
            <meshStandardMaterial color={i % 3 === 0 ? primary : secondary} emissive={primary} emissiveIntensity={0.9} />
          </mesh>
        );
      })}
      <mesh ref={minuteHand} position={[0, 0.35, 0.12]}>
        <boxGeometry args={[0.07, 0.85, 0.05]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
      </mesh>
      <mesh ref={hourHand} position={[0, 0.22, 0.15]}>
        <boxGeometry args={[0.1, 0.55, 0.05]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

export function TrophyStageScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const trophyRef = useRef<THREE.Group>(null);
  const starGeo = useMemo(() => new THREE.ExtrudeGeometry(createStarShape(0.32, 0.14, 5), { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }), []);

  useFrame((state) => {
    if (trophyRef.current) {
      trophyRef.current.rotation.y = state.clock.elapsedTime * (interacted ? 1.4 : 0.45);
    }
  });

  return (
    <group onClick={onInteract}>
      <mesh position={[0, -0.55, 0]} receiveShadow>
        <cylinderGeometry args={[2.2, 2.5, 0.35, 48]} />
        <meshStandardMaterial color="#2f254a" roughness={0.5} metalness={0.3} />
      </mesh>
      <group ref={trophyRef} position={[0, 0.25, 0]}>
        <mesh position={[0, -0.45, 0]} castShadow>
          <cylinderGeometry args={[0.45, 0.55, 0.35, 24]} />
          <meshStandardMaterial color="#1f1a2d" roughness={0.4} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0.0, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.22, 0.65, 24]} />
          <meshStandardMaterial color={primary} metalness={0.85} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.68, 0]} castShadow>
          <cylinderGeometry args={[0.62, 0.25, 0.85, 32]} />
          <meshStandardMaterial color={primary} metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[-0.62, 0.72, 0]} rotation={[0, 0, 0.2]}>
          <torusGeometry args={[0.26, 0.055, 12, 24, Math.PI]} />
          <meshStandardMaterial color={primary} metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0.62, 0.72, 0]} rotation={[0, 0, -Math.PI + 0.2]}>
          <torusGeometry args={[0.26, 0.055, 12, 24, Math.PI]} />
          <meshStandardMaterial color={primary} metalness={0.85} roughness={0.2} />
        </mesh>
        <Float speed={2.2} floatIntensity={0.45} position={[0, 1.5, 0]}>
          <mesh geometry={starGeo} position={[0, 0, -0.04]}>
            <meshStandardMaterial color={accent} emissive={primary} emissiveIntensity={interacted ? 1.5 : 0.7} metalness={0.7} roughness={0.2} />
          </mesh>
        </Float>
      </group>
      <mesh position={[-1.9, 1.1, -1.2]}>
        <octahedronGeometry args={[0.22]} />
        <meshStandardMaterial color={secondary} emissive={secondary} emissiveIntensity={0.8} />
      </mesh>
    </group>
  );
}
