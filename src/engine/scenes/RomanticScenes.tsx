"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { createHeartShape } from "./shared-shapes";

interface SceneProps {
  primary: string;
  secondary: string;
  accent: string;
  interacted: boolean;
  onInteract: () => void;
}

export function LoveUniverseScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const heartRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);
  const heartGeo = useMemo(
    () =>
      new THREE.ExtrudeGeometry(createHeartShape(0.85), {
        depth: 0.36,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.08,
        bevelThickness: 0.08,
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (heartRef.current) {
      const pulse = 1 + Math.sin(t * (interacted ? 5 : 2.2)) * (interacted ? 0.12 : 0.05);
      heartRef.current.scale.setScalar(pulse);
      heartRef.current.rotation.y = t * 0.45;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.25;
      ringRef.current.rotation.x = 0.8 + Math.sin(t * 0.4) * 0.15;
    }
  });

  return (
    <group onClick={onInteract} position={[0, 0.55, 0]}>
      <mesh ref={heartRef} geometry={heartGeo} position={[0, -0.15, -0.18]} castShadow>
        <meshStandardMaterial
          color={primary}
          emissive={secondary}
          emissiveIntensity={interacted ? 1.1 : 0.45}
          roughness={0.2}
          metalness={0.35}
        />
      </mesh>
      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[1.95, 0.04, 16, 80]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.65} metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh rotation={[0.5, 0.4, 0]}>
          <torusGeometry args={[2.35, 0.025, 12, 80]} />
          <meshStandardMaterial color={primary} emissive={primary} emissiveIntensity={0.5} />
        </mesh>
      </group>
    </group>
  );
}

export function RoseGardenScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const roses = useMemo(
    () => [
      [-1.5, 0.15, 0.6],
      [-0.8, 0.1, 1.1],
      [0, 0.2, 0.7],
      [0.85, 0.1, 1.05],
      [1.55, 0.18, 0.55],
    ] as Array<[number, number, number]>,
    []
  );

  return (
    <group onClick={onInteract}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, 0]} receiveShadow>
        <circleGeometry args={[6, 48]} />
        <meshStandardMaterial color="#362c4a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.6, -1.0]}>
        <torusGeometry args={[2.1, 0.14, 16, 48, Math.PI]} />
        <meshStandardMaterial color={secondary} roughness={0.6} />
      </mesh>
      {roses.map(([x, y, z], idx) => (
        <Float key={idx} speed={1.6} floatIntensity={interacted ? 0.35 : 0.12} position={[x, y, z]}>
          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.04, 0.045, 0.7, 8]} />
            <meshStandardMaterial color="#5c9b78" />
          </mesh>
          <mesh scale={interacted ? 1.3 : 1}>
            <dodecahedronGeometry args={[0.28, 1]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? primary : "#ff94b8"}
              emissive={primary}
              emissiveIntensity={interacted ? 0.6 : 0.2}
              roughness={0.3}
            />
          </mesh>
        </Float>
      ))}
      <Float speed={2.2} floatIntensity={0.6} position={[0, 1.8, -0.4]}>
        <mesh>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.5} />
        </mesh>
      </Float>
    </group>
  );
}

export function FloatingEnvelopesScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const envelopes: Array<[number, number, number, number]> = [
    [-1.7, 0.9, 0.2, 0.15],
    [0, 1.25, -0.4, -0.05],
    [1.7, 0.75, 0.3, -0.18],
    [-0.9, 0.0, 0.8, 0.12],
    [0.95, 0.15, 0.75, -0.1],
  ];

  return (
    <group onClick={onInteract}>
      {envelopes.map(([x, y, z, rz], idx) => (
        <Float key={idx} speed={1.3 + idx * 0.18} floatIntensity={0.5} position={[x, y, z]}>
          <group rotation={[interacted ? -0.35 : 0, idx * 0.2, rz]}>
            <RoundedBox args={[1.05, 0.72, 0.08]} radius={0.03} castShadow>
              <meshStandardMaterial color={idx % 2 === 0 ? secondary : "#fff5ee"} roughness={0.55} />
            </RoundedBox>
            <mesh position={[0, 0.06, 0.05]} rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[0.16, 0.16, 0.04]} />
              <meshStandardMaterial color={idx % 2 === 0 ? primary : accent} metalness={0.4} roughness={0.3} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

export function MemoryTimelineScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const pathRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (pathRef.current) {
      pathRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.06;
    }
  });

  return (
    <group onClick={onInteract}>
      <mesh ref={pathRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <ringGeometry args={[1.2, 1.5, 64]} />
        <meshStandardMaterial color={primary} emissive={primary} emissiveIntensity={interacted ? 0.9 : 0.4} side={THREE.DoubleSide} />
      </mesh>
      {[-2, -0.7, 0.7, 2].map((x, idx) => (
        <group key={idx} position={[x, 0.45 + (idx % 2) * 0.25, -Math.abs(x) * 0.25]}>
          <mesh>
            <boxGeometry args={[0.85, 0.65, 0.06]} />
            <meshStandardMaterial color={idx % 2 === 0 ? primary : secondary} metalness={0.45} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.65, 0]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function InterlockingRingsScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * (interacted ? 0.9 : 0.35);
    }
  });

  return (
    <group ref={groupRef} onClick={onInteract} position={[0, 0.65, 0]}>
      <mesh position={[-0.48, 0, 0]} rotation={[0.35, 0.25, 0]} castShadow>
        <torusGeometry args={[0.92, 0.13, 24, 64]} />
        <meshStandardMaterial color={primary} metalness={0.92} roughness={0.14} />
      </mesh>
      <mesh position={[0.48, 0, 0]} rotation={[-0.35, -0.25, Math.PI / 2]} castShadow>
        <torusGeometry args={[0.92, 0.13, 24, 64]} />
        <meshStandardMaterial color={secondary} metalness={0.85} roughness={0.18} />
      </mesh>
      <Float speed={2.5} floatIntensity={0.35} position={[0, 1.35, 0]}>
        <mesh>
          <octahedronGeometry args={[0.25, 0]} />
          <meshStandardMaterial color={accent} emissive={primary} emissiveIntensity={interacted ? 1.5 : 0.7} />
        </mesh>
      </Float>
    </group>
  );
}
