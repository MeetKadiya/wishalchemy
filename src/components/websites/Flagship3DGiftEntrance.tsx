"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { detectWebGLSupport } from "@/engine/quality";

function GiftBoxMesh({ opened, onOpen }: { opened: boolean; onOpen: () => void }) {
  const rootRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const bowRef = useRef<THREE.Group>(null);
  const confettiRef = useRef<THREE.InstancedMesh>(null);
  const progress = useRef(0);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const confetti = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => {
        const angle = (i / 48) * Math.PI * 2;
        const radius = 0.6 + ((i * 37) % 100) / 48;
        return {
          vx: Math.cos(angle) * radius,
          vz: Math.sin(angle) * radius,
          vy: 1.8 + ((i * 19) % 100) / 45,
          spin: 2 + (i % 5),
          color: i % 3 === 0 ? "#D4AF67" : i % 3 === 1 ? "#F5A8C5" : "#D5A6FF",
        };
      }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    progress.current = THREE.MathUtils.lerp(progress.current, opened ? 1 : 0, delta * 2.8);
    const p = progress.current;

    if (rootRef.current) {
      rootRef.current.rotation.y = Math.sin(t * 0.45) * 0.22 + state.pointer.x * 0.18;
      rootRef.current.position.y = Math.sin(t * 1.4) * 0.05 - 0.15;
    }
    if (lidRef.current) {
      lidRef.current.position.y = 0.72 + p * 0.9;
      lidRef.current.position.z = -p * 0.95;
      lidRef.current.rotation.x = -p * 1.15;
    }
    if (bowRef.current) {
      bowRef.current.scale.setScalar(Math.max(0.01, 1 - p * 0.25));
    }

    const mesh = confettiRef.current;
    if (mesh) {
      confetti.forEach((c, idx) => {
        const age = p * 1.4;
        const y = p > 0.02 ? 0.5 + c.vy * age - 1.6 * age * age : -10;
        dummy.position.set(c.vx * age, y, c.vz * age);
        dummy.rotation.set(t * c.spin, t * (c.spin * 0.7), idx);
        const s = p > 0.02 ? Math.max(0.001, 0.075 * (1 - p * 0.35)) : 0.001;
        dummy.scale.set(s, s * 0.45, s * 0.12);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
        mesh.setColorAt(idx, new THREE.Color(c.color));
      });
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  });

  return (
    <group>
      <group ref={rootRef} onClick={onOpen}>
        {/* Gift base */}
        <RoundedBox args={[1.65, 1.28, 1.65]} radius={0.07} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial color="#f5e3e8" roughness={0.42} metalness={0.04} />
        </RoundedBox>
        {/* Vertical satin gold ribbons */}
        <mesh castShadow>
          <boxGeometry args={[1.68, 1.3, 0.24]} />
          <meshStandardMaterial color="#D4AF67" metalness={0.72} roughness={0.24} />
        </mesh>
        <mesh castShadow>
          <boxGeometry args={[0.24, 1.3, 1.68]} />
          <meshStandardMaterial color="#D4AF67" metalness={0.72} roughness={0.24} />
        </mesh>
        {/* Inner warm glow revealed on open */}
        <mesh position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.45, 1.45]} />
          <meshStandardMaterial
            color="#fff1dc"
            emissive="#F5A8C5"
            emissiveIntensity={opened ? 1.4 : 0.05}
          />
        </mesh>

        {/* Lid & bow */}
        <group ref={lidRef} position={[0, 0.72, 0]}>
          <RoundedBox args={[1.82, 0.34, 1.82]} radius={0.06} smoothness={4} castShadow>
            <meshStandardMaterial color="#ebd0da" roughness={0.38} />
          </RoundedBox>
          <mesh>
            <boxGeometry args={[1.85, 0.36, 0.26]} />
            <meshStandardMaterial color="#D4AF67" metalness={0.76} roughness={0.22} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.26, 0.36, 1.85]} />
            <meshStandardMaterial color="#D4AF67" metalness={0.76} roughness={0.22} />
          </mesh>
          <group ref={bowRef} position={[0, 0.28, 0]}>
            {[-1, 1].map((dir) => (
              <mesh key={dir} position={[dir * 0.27, 0.06, 0]} rotation={[0, 0, -dir * 0.48]} castShadow>
                <torusGeometry args={[0.26, 0.065, 16, 28]} />
                <meshStandardMaterial color="#D4AF67" metalness={0.78} roughness={0.2} />
              </mesh>
            ))}
            <mesh castShadow>
              <sphereGeometry args={[0.13, 20, 20]} />
              <meshStandardMaterial color="#c99a45" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        </group>

        <instancedMesh ref={confettiRef} args={[undefined, undefined, confetti.length]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial vertexColors roughness={0.3} metalness={0.2} />
        </instancedMesh>
      </group>
      <ContactShadows position={[0, -0.95, 0]} opacity={0.32} scale={6} blur={2.4} far={3} color="#6b425c" />
    </group>
  );
}

export function Flagship3DGiftEntrance({
  opened,
  onOpen,
}: {
  opened: boolean;
  onOpen: () => void;
}) {
  const [webglOk] = useState(() => detectWebGLSupport());

  if (!webglOk) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className="flex h-64 w-64 items-center justify-center rounded-3xl border border-[#D4AF67]/50 bg-gradient-to-br from-[#F5E3E8] to-[#EBD0DA] shadow-xl transition hover:scale-105"
      >
        <span className="font-serif text-2xl font-semibold text-[#171126]">
          {opened ? "Opening..." : "Tap to Open"}
        </span>
      </button>
    );
  }

  return (
    <div className="h-[340px] w-full max-w-[460px] cursor-pointer sm:h-[400px]">
      <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, 1.35, 4.9], fov: 38 }}>
        <ambientLight intensity={0.9} color="#fff6ec" />
        <directionalLight position={[4, 6, 4]} intensity={1.55} color="#fff0d8" castShadow />
        <pointLight position={[-3, 2, 2]} intensity={0.85} color="#F5A8C5" />
        <GiftBoxMesh opened={opened} onOpen={onOpen} />
      </Canvas>
    </div>
  );
}
