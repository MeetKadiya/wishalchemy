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

export function TeddyApologyScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const teddyRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (teddyRef.current) {
      teddyRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
    }
  });

  return (
    <group ref={teddyRef} onClick={onInteract} position={[0, -0.1, 0]}>
      <mesh position={[0, 0.15, 0]} castShadow>
        <sphereGeometry args={[0.78, 28, 28]} />
        <meshStandardMaterial color={primary} roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.05, 0]} castShadow>
        <sphereGeometry args={[0.58, 28, 28]} />
        <meshStandardMaterial color={primary} roughness={0.82} />
      </mesh>
      {[-0.45, 0.45].map((x) => (
        <mesh key={x} position={[x, 1.48, -0.05]}>
          <sphereGeometry args={[0.21, 18, 18]} />
          <meshStandardMaterial color={primary} roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[0, 0.96, 0.5]}>
        <sphereGeometry args={[0.22, 18, 18]} />
        <meshStandardMaterial color="#f0d9c2" roughness={0.75} />
      </mesh>
      {[-0.18, 0.18].map((x) => (
        <mesh key={x} position={[x, 1.15, 0.5]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshStandardMaterial color="#252035" />
        </mesh>
      ))}
      <RoundedBox
        args={[0.92, 0.58, 0.08]}
        radius={0.03}
        position={[0, interacted ? 0.42 : 0.25, 0.78]}
        rotation={[-0.18, 0, 0]}
        castShadow
      >
        <meshStandardMaterial color="#fff7f0" emissive={interacted ? accent : "#000000"} emissiveIntensity={interacted ? 0.25 : 0} />
      </RoundedBox>
      <mesh position={[0, interacted ? 0.45 : 0.28, 0.84]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshStandardMaterial color={accent} emissive={secondary} emissiveIntensity={0.7} />
      </mesh>
    </group>
  );
}

export function HeartRepairScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const shards = useMemo(
    () => [
      { off: [-1.1, 0.55, 0.2], color: primary },
      { off: [1.1, 0.65, -0.2], color: primary },
      { off: [-0.95, -0.5, 0.3], color: secondary },
      { off: [0.9, -0.45, 0.1], color: primary },
      { off: [0, 1.05, -0.35], color: accent },
    ],
    [primary, secondary, accent]
  );
  const refs = useRef<Array<THREE.Mesh | null>>([]);
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const target = interacted ? [0, 0.55, 0] : [shards[i].off[0], shards[i].off[1] + 0.55 + Math.sin(t + i) * 0.12, shards[i].off[2]];
      m.position.x = THREE.MathUtils.lerp(m.position.x, target[0], delta * 3);
      m.position.y = THREE.MathUtils.lerp(m.position.y, target[1], delta * 3);
      m.position.z = THREE.MathUtils.lerp(m.position.z, target[2], delta * 3);
      m.rotation.y += delta * (interacted ? 0.3 : 0.8);
    });
  });

  return (
    <group onClick={onInteract}>
      {shards.map((s, i) => (
        <mesh key={i} ref={(el) => { refs.current[i] = el; }} position={[s.off[0], s.off[1] + 0.55, s.off[2]]}>
          <octahedronGeometry args={[interacted ? 0.58 : 0.42, 0]} />
          <meshStandardMaterial color={s.color} emissive={s.color} emissiveIntensity={interacted ? 0.8 : 0.3} metalness={0.5} roughness={0.22} />
        </mesh>
      ))}
    </group>
  );
}

export function WaxLetterScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const flapRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!flapRef.current) return;
    flapRef.current.rotation.x = THREE.MathUtils.lerp(flapRef.current.rotation.x, interacted ? -2.2 : 0.1, delta * 3.5);
  });

  return (
    <group onClick={onInteract} position={[0, 0.45, 0]} rotation={[-0.25, 0, 0]}>
      <RoundedBox args={[2.6, 1.65, 0.12]} radius={0.05} castShadow>
        <meshStandardMaterial color={primary} roughness={0.55} />
      </RoundedBox>
      <mesh ref={flapRef} position={[0, 0.82, 0.08]}>
        <coneGeometry args={[1.45, 1.0, 4]} />
        <meshStandardMaterial color={primary} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.08, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.08, 24]} />
        <meshStandardMaterial color={accent} metalness={0.45} roughness={0.3} emissive={secondary} emissiveIntensity={interacted ? 0.9 : 0.25} />
      </mesh>
    </group>
  );
}

export function ChristmasVillageScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  return (
    <group onClick={onInteract}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
        <circleGeometry args={[6.5, 48]} />
        <meshStandardMaterial color="#eef5ff" roughness={0.9} />
      </mesh>
      {/* Pine tree */}
      <group position={[0, -0.45, -0.2]}>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.18, 0.22, 0.6, 12]} />
          <meshStandardMaterial color="#5e3c28" />
        </mesh>
        <mesh position={[0, 1.15, 0]} castShadow>
          <coneGeometry args={[1.15, 1.4, 24]} />
          <meshStandardMaterial color={primary} roughness={0.75} />
        </mesh>
        <mesh position={[0, 1.9, 0]} castShadow>
          <coneGeometry args={[0.85, 1.1, 24]} />
          <meshStandardMaterial color={primary} roughness={0.75} />
        </mesh>
        <mesh position={[0, 2.55, 0]}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={interacted ? 2.2 : 1.0} />
        </mesh>
      </group>
      {/* Snowman */}
      <group position={[-1.85, -0.15, 0.65]}>
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.42, 20, 20]} />
          <meshStandardMaterial color="#ffffff" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.56, 0]} castShadow>
          <sphereGeometry args={[0.3, 20, 20]} />
          <meshStandardMaterial color="#ffffff" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <torusGeometry args={[0.25, 0.06, 10, 20]} />
          <meshStandardMaterial color={secondary} />
        </mesh>
      </group>
      {/* Cozy Cottage */}
      <group position={[1.9, 0, -0.6]} rotation={[0, -0.35, 0]}>
        <RoundedBox args={[1.2, 0.95, 1.1]} radius={0.04} castShadow>
          <meshStandardMaterial color="#6a4938" roughness={0.8} />
        </RoundedBox>
        <mesh position={[0, 0.85, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[1.1, 0.85, 4]} />
          <meshStandardMaterial color="#f5f9ff" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.05, 0.56]}>
          <planeGeometry args={[0.38, 0.38]} />
          <meshStandardMaterial color="#ffd885" emissive="#ffb84d" emissiveIntensity={interacted ? 2.0 : 1.2} />
        </mesh>
      </group>
    </group>
  );
}

export function DiwaliLightsScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const diyas = Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI * 2) / 6;
    return [Math.cos(a) * 1.45, -0.25, Math.sin(a) * 1.45] as [number, number, number];
  });

  return (
    <group onClick={onInteract}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.42, 0]} receiveShadow>
        <ringGeometry args={[0.2, 2.2, 48]} />
        <meshStandardMaterial color={secondary} emissive={secondary} emissiveIntensity={0.25} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, 0]}>
        <ringGeometry args={[0.5, 1.05, 12]} />
        <meshStandardMaterial color={primary} emissive={primary} emissiveIntensity={0.3} side={THREE.DoubleSide} />
      </mesh>
      {diyas.map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.24, 0.14, 0.16, 20]} />
            <meshStandardMaterial color="#b5593b" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <coneGeometry args={[0.08, 0.26, 12]} />
            <meshStandardMaterial color={accent} emissive="#ff9f2e" emissiveIntensity={interacted ? 2.8 : 1.3} />
          </mesh>
        </group>
      ))}
      <Float speed={1.5} floatIntensity={0.5} position={[0, 0.9, 0]}>
        <mesh>
          <cylinderGeometry args={[0.32, 0.26, 0.55, 20]} />
          <meshStandardMaterial color={primary} emissive={accent} emissiveIntensity={interacted ? 1.5 : 0.9} roughness={0.3} />
        </mesh>
      </Float>
    </group>
  );
}

export function MemoryUniverseScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const orbitRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (orbitRef.current) orbitRef.current.rotation.y = state.clock.elapsedTime * (interacted ? 0.65 : 0.25);
  });

  return (
    <group onClick={onInteract} position={[0, 0.55, 0]}>
      <mesh>
        <sphereGeometry args={[0.82, 32, 32]} />
        <meshStandardMaterial color={primary} emissive={secondary} emissiveIntensity={interacted ? 0.75 : 0.35} roughness={0.35} />
      </mesh>
      <mesh rotation={[1.2, 0.2, 0]}>
        <torusGeometry args={[1.45, 0.06, 12, 64]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.5} />
      </mesh>
      <group ref={orbitRef}>
        <mesh position={[2.2, 0.3, 0]}>
          <sphereGeometry args={[0.32, 24, 24]} />
          <meshStandardMaterial color={secondary} roughness={0.4} />
        </mesh>
        <mesh position={[-2.0, -0.35, 0.9]}>
          <sphereGeometry args={[0.26, 24, 24]} />
          <meshStandardMaterial color={accent} roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}

export function FriendshipStarsScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  const starGeo = useMemo(
    () => new THREE.ExtrudeGeometry(createStarShape(0.45, 0.2, 5), { depth: 0.14, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03 }),
    []
  );
  return (
    <group onClick={onInteract}>
      {[
        [-1.3, 0.85, 0.2, primary],
        [0, 1.05, -0.2, accent],
        [1.35, 0.75, 0.3, secondary],
      ].map(([x, y, z, col], i) => (
        <Float key={i} speed={1.9 + i * 0.3} floatIntensity={interacted ? 0.85 : 0.4} position={[x as number, y as number, z as number]}>
          <mesh geometry={starGeo} rotation={[0, i * 0.4, 0.15]}>
            <meshStandardMaterial color={col as string} emissive={col as string} emissiveIntensity={interacted ? 0.9 : 0.4} metalness={0.4} roughness={0.25} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export function GratitudeGardenScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  return (
    <group onClick={onInteract}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.45, 0]}>
        <circleGeometry args={[6, 48]} />
        <meshStandardMaterial color="#2f4d43" roughness={0.9} />
      </mesh>
      {[-1.5, -0.5, 0.5, 1.5].map((x, i) => (
        <group key={i} position={[x, 0, (i % 2) * 0.4]}>
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.04, 0.05, 1.05, 8]} />
            <meshStandardMaterial color={primary} />
          </mesh>
          <mesh position={[0, 0.65, 0]} scale={interacted ? 1.35 : 0.9}>
            <torusKnotGeometry args={[0.2, 0.06, 48, 8, 2, 5]} />
            <meshStandardMaterial color={i % 2 === 0 ? secondary : accent} emissive={accent} emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function MoonlitMissYouScene({ primary, secondary, accent, interacted, onInteract }: SceneProps) {
  return (
    <group onClick={onInteract} position={[0, 0.85, 0]}>
      <mesh>
        <torusGeometry args={[0.92, 0.24, 24, 48, Math.PI * 1.4]} />
        <meshStandardMaterial color={primary} emissive={accent} emissiveIntensity={interacted ? 1.1 : 0.65} roughness={0.25} />
      </mesh>
      {[
        [-1.3, -0.8, 0.5],
        [1.1, -0.7, 0.2],
        [0, -1.0, 0.8],
      ].map(([x, y, z], i) => (
        <Float key={i} speed={1.1 + i * 0.2} floatIntensity={0.35} position={[x, y, z]}>
          <mesh scale={[1.6, 0.65, 0.8]}>
            <sphereGeometry args={[0.45, 20, 20]} />
            <meshStandardMaterial color={secondary} roughness={0.95} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}
