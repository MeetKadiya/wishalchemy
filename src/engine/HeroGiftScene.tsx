"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { SITE_CONFIG } from "@/config/site";
import { detectWebGLSupport } from "@/engine/quality";
import { createHeartShape, createStarShape } from "@/engine/scenes/shared-shapes";
import { ParticleField } from "@/engine/components/ParticleField";
import { PhotoFrame3D } from "@/engine/components/PhotoFrame3D";

function PotionBottleComposition({
  opened,
  onToggle,
}: {
  opened: boolean;
  onToggle: () => void;
}) {
  const bottleRef = useRef<THREE.Group>(null);
  const corkRef = useRef<THREE.Mesh>(null);
  const innerHeartRef = useRef<THREE.Mesh>(null);
  const burstRef = useRef<THREE.Group>(null);
  const progressRef = useRef(0);

  const heartGeo = useMemo(
    () =>
      new THREE.ExtrudeGeometry(createHeartShape(0.32), {
        depth: 0.12,
        bevelEnabled: true,
        bevelSize: 0.03,
        bevelThickness: 0.03,
      }),
    []
  );

  const miniHeartGeo = useMemo(
    () =>
      new THREE.ExtrudeGeometry(createHeartShape(0.18), {
        depth: 0.06,
        bevelEnabled: true,
        bevelSize: 0.015,
        bevelThickness: 0.015,
      }),
    []
  );

  const starGeo = useMemo(
    () =>
      new THREE.ExtrudeGeometry(createStarShape(0.22, 0.09, 5), {
        depth: 0.06,
        bevelEnabled: true,
        bevelSize: 0.015,
        bevelThickness: 0.015,
      }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const targetProgress = opened ? 1 : 0;
    progressRef.current = THREE.MathUtils.lerp(progressRef.current, targetProgress, delta * 3.2);
    const p = progressRef.current;

    if (bottleRef.current) {
      bottleRef.current.rotation.y =
        t * (0.28 + p * 0.45) + state.pointer.x * 0.28;
      bottleRef.current.rotation.x = THREE.MathUtils.lerp(
        bottleRef.current.rotation.x,
        state.pointer.y * 0.12,
        delta * 3
      );
      bottleRef.current.position.y = Math.sin(t * 1.4) * 0.08 - 0.2;
    }

    if (corkRef.current) {
      corkRef.current.position.y = 1.62 + p * 0.95;
      corkRef.current.position.x = p * 0.38;
      corkRef.current.rotation.z = -p * 0.55;
    }

    if (innerHeartRef.current) {
      const beat = 1 + Math.sin(t * (2.6 + p * 2.4)) * 0.08;
      innerHeartRef.current.scale.setScalar(beat);
      innerHeartRef.current.rotation.y = -t * 0.9;
    }

    if (burstRef.current) {
      burstRef.current.scale.setScalar(0.25 + p * 0.82);
      burstRef.current.rotation.y = t * (0.18 + p * 0.35);
      burstRef.current.position.y = -0.05 + p * 0.42;
    }

    const desiredZ = 5.2 + p * 0.75;
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, desiredZ, delta * 2.2);
  });

  return (
    <group>
      <group ref={bottleRef} onClick={onToggle}>
        {/* Outer glass bulb */}
        <mesh position={[0, -0.05, 0]} castShadow>
          <sphereGeometry args={[1.08, 32, 32]} />
          <meshPhysicalMaterial
            color="#e9dbff"
            transmission={0.62}
            opacity={0.48}
            transparent
            roughness={0.08}
            metalness={0.05}
            ior={1.45}
            thickness={0.4}
          />
        </mesh>

        {/* Glowing purple alchemy liquid */}
        <mesh position={[0, -0.22, 0]}>
          <sphereGeometry args={[0.92, 28, 28]} />
          <meshStandardMaterial
            color="#8151D0"
            emissive="#8151D0"
            emissiveIntensity={opened ? 1.55 : 1.0}
            roughness={0.2}
            metalness={0.18}
          />
        </mesh>

        {/* Floating glowing heart inside the bottle */}
        <mesh ref={innerHeartRef} geometry={heartGeo} position={[0, -0.1, -0.06]}>
          <meshStandardMaterial
            color="#F5A8C5"
            emissive="#F5A8C5"
            emissiveIntensity={opened ? 2.1 : 1.3}
            roughness={0.2}
          />
        </mesh>

        {/* Bottle neck */}
        <mesh position={[0, 1.08, 0]}>
          <cylinderGeometry args={[0.34, 0.44, 0.8, 24]} />
          <meshPhysicalMaterial
            color="#e9dbff"
            transmission={0.55}
            opacity={0.5}
            transparent
            roughness={0.1}
          />
        </mesh>

        {/* Alchemy Gold neck collar & lip */}
        <mesh position={[0, 1.44, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.38, 0.065, 14, 32]} />
          <meshStandardMaterial color="#D4AF67" metalness={0.88} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.85, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.45, 0.045, 12, 32]} />
          <meshStandardMaterial color="#D4AF67" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Cork stopper */}
        <mesh ref={corkRef} position={[0, 1.62, 0]} castShadow>
          <cylinderGeometry args={[0.29, 0.25, 0.42, 20]} />
          <meshStandardMaterial color="#c4955a" roughness={0.78} />
        </mesh>

        <pointLight position={[0, 0, 0]} color="#D5A6FF" intensity={opened ? 4 : 2.2} distance={5} />
      </group>

      {/* Emerging orbiting memories, hearts, stars, and mini gifts */}
      <group ref={burstRef}>
        <Float speed={2.2} floatIntensity={0.5} position={[-1.95, 1.15, 0.35]}>
          <mesh geometry={miniHeartGeo} rotation={[0, 0.35, 0.12]}>
            <meshStandardMaterial color="#F5A8C5" emissive="#F5A8C5" emissiveIntensity={0.9} />
          </mesh>
        </Float>
        <Float speed={2.0} floatIntensity={0.5} position={[1.95, 1.1, 0.25]}>
          <mesh geometry={starGeo} rotation={[0, -0.35, -0.15]}>
            <meshStandardMaterial color="#D4AF67" emissive="#D4AF67" emissiveIntensity={1.1} metalness={0.7} roughness={0.2} />
          </mesh>
        </Float>
        <Float speed={1.6} floatIntensity={0.4}>
          <PhotoFrame3D
            position={[-2.2, -0.15, -0.75]}
            rotation={[0, 0.42, -0.05]}
            scale={0.62}
            caption="Memories"
            frameColor="#D4AF67"
            placeholderColor="#8151D0"
          />
        </Float>
        <Float speed={1.7} floatIntensity={0.4}>
          <PhotoFrame3D
            position={[2.15, -0.05, -0.65]}
            rotation={[0, -0.42, 0.05]}
            scale={0.62}
            caption="Magic"
            frameColor="#D4AF67"
            placeholderColor="#F5A8C5"
          />
        </Float>
        <Float speed={1.8} floatIntensity={0.45} position={[0, 1.95, -0.45]}>
          <group>
            <RoundedBox args={[0.52, 0.44, 0.52]} radius={0.04}>
              <meshStandardMaterial color="#F5A8C5" roughness={0.35} />
            </RoundedBox>
            <mesh>
              <boxGeometry args={[0.54, 0.46, 0.1]} />
              <meshStandardMaterial color="#D4AF67" metalness={0.7} roughness={0.22} />
            </mesh>
          </group>
        </Float>
      </group>
    </group>
  );
}

export function HeroGiftScene() {
  const [webglOk] = useState(() => detectWebGLSupport());
  const [opened, setOpened] = useState(false);

  if (!webglOk) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-3xl bg-gradient-to-br from-[#171126] via-[#41236f] to-[#8151D0] p-8 text-center text-white">
        <div>
          <p className="font-serif text-3xl font-semibold">{SITE_CONFIG.name}</p>
          <p className="mt-2 text-sm text-[#D5A6FF]">{SITE_CONFIG.tagline}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_35%_22%,#4a2a7a,#171126_68%,#0f0a1a)] shadow-[0_32px_90px_-24px_rgba(23,17,38,0.6)]">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.55, 5.2], fov: 42 }}>
        <ambientLight intensity={0.8} color="#f1e4ff" />
        <directionalLight position={[4, 6, 5]} intensity={1.55} color="#fff0d4" />
        <pointLight position={[-3, 1.2, 3]} intensity={1.1} color="#D5A6FF" />
        <ParticleField
          count={opened ? 80 : 48}
          color="#D4AF67"
          secondaryColor="#D5A6FF"
          style={opened ? "sparks" : "stars"}
          boosted={opened}
        />
        <PotionBottleComposition opened={opened} onToggle={() => setOpened((v) => !v)} />
      </Canvas>
      <button
        type="button"
        onClick={() => setOpened((v) => !v)}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-[#D4AF67]/40 bg-[#171126]/75 px-4 py-1.5 text-xs font-semibold text-[#FFF9F5] backdrop-blur-md transition hover:border-[#D4AF67] hover:bg-[#8151D0]/60"
      >
        {opened ? "Cork the Potion" : "Tap Bottle to Release Magic ✨"}
      </button>
    </div>
  );
}
