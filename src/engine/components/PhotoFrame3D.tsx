"use client";

import { useEffect, useState } from "react";
import { Text } from "@react-three/drei";
import * as THREE from "three";

interface PhotoFrame3DProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  imageUrl?: string;
  caption?: string;
  frameColor?: string;
  placeholderColor?: string;
}

export function PhotoFrame3D({
  position,
  rotation = [0, 0, 0],
  scale = 1,
  imageUrl,
  caption,
  frameColor = "#e7bc72",
  placeholderColor = "#f5a8c5",
}: PhotoFrame3DProps) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    if (!imageUrl) return;
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    let loadedTex: THREE.Texture | null = null;

    loader.load(
      imageUrl,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        loadedTex = tex;
        setTexture(tex);
      },
      undefined,
      () => {
        if (active) setTexture(null);
      }
    );

    return () => {
      active = false;
      if (loadedTex) loadedTex.dispose();
    };
  }, [imageUrl]);

  const activeTexture = imageUrl ? texture : null;

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[1.18, 0.92, 0.08]} />
        <meshStandardMaterial color={frameColor} metalness={0.55} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.044]}>
        <planeGeometry args={[1.04, 0.78]} />
        {activeTexture ? (
          <meshBasicMaterial map={activeTexture} toneMapped={false} />
        ) : (
          <meshStandardMaterial
            color={placeholderColor}
            emissive={placeholderColor}
            emissiveIntensity={0.2}
            roughness={0.5}
          />
        )}
      </mesh>
      {!activeTexture && (
        <Text
          position={[0, 0.02, 0.05]}
          fontSize={0.09}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          maxWidth={0.9}
          textAlign="center"
        >
          {caption ?? "Your Memory"}
        </Text>
      )}
    </group>
  );
}
