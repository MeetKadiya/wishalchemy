"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ParticleFieldProps {
  count: number;
  color: string;
  secondaryColor?: string;
  style: "confetti" | "stars" | "hearts" | "snow" | "petals" | "sparks" | "lanterns";
  boosted?: boolean;
}

function seededRand(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function ParticleField({
  count,
  color,
  secondaryColor = "#ffffff",
  style,
  boosted = false,
}: ParticleFieldProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: (seededRand(i * 3 + 1) - 0.5) * 12,
        y: (seededRand(i * 3 + 2) - 0.5) * 8 + 1.5,
        z: (seededRand(i * 3 + 3) - 0.5) * 10 - 1,
        speed: 0.25 + seededRand(i * 5 + 4) * 0.75,
        phase: seededRand(i * 7 + 5) * Math.PI * 2,
        scale:
          style === "confetti"
            ? 0.05 + seededRand(i * 11) * 0.05
            : style === "lanterns"
              ? 0.09 + seededRand(i * 11) * 0.06
              : 0.035 + seededRand(i * 11) * 0.045,
        alt: i % 2 === 0,
      })),
    [count, style]
  );

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const c1 = new THREE.Color(color);
    const c2 = new THREE.Color(secondaryColor);
    particles.forEach((p, idx) => {
      mesh.setColorAt(idx, p.alt ? c1 : c2);
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [color, secondaryColor, particles]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const t = state.clock.elapsedTime;
    const speedFactor = boosted ? 1.9 : 1;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      let y = p.y;
      let x = p.x;

      if (style === "snow" || style === "confetti" || style === "petals") {
        y = ((p.y - t * p.speed * 0.7 * speedFactor + 5) % 8) - 2.5;
        x = p.x + Math.sin(t * 0.8 + p.phase) * 0.35;
      } else if (style === "lanterns" || style === "hearts" || style === "sparks") {
        y = ((p.y + t * p.speed * 0.45 * speedFactor + 3) % 7.5) - 1.5;
        x = p.x + Math.cos(t * 0.6 + p.phase) * 0.25;
      } else {
        y = p.y + Math.sin(t * p.speed * 0.7 + p.phase) * 0.2;
      }

      const pulse = style === "stars" ? 0.7 + 0.5 * Math.sin(t * 2 + p.phase) : 1;
      dummy.position.set(x, y, p.z);
      dummy.rotation.set(
        style === "confetti" ? t * 2 + p.phase : 0,
        style === "confetti" || style === "petals" ? t * 1.5 + p.phase : 0,
        p.phase * 0.3
      );
      dummy.scale.set(
        p.scale * pulse,
        p.scale * pulse * (style === "confetti" ? 0.45 : style === "lanterns" ? 1.4 : 1),
        p.scale * pulse * (style === "confetti" ? 0.15 : 1)
      );
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      {style === "confetti" || style === "petals" ? (
        <boxGeometry args={[1, 1, 1]} />
      ) : (
        <sphereGeometry args={[1, 8, 8]} />
      )}
      <meshStandardMaterial
        vertexColors
        emissive={color}
        emissiveIntensity={style === "stars" || style === "sparks" || style === "lanterns" ? 0.85 : 0.3}
        roughness={0.35}
        metalness={0.1}
      />
    </instancedMesh>
  );
}
