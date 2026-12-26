"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";

interface CameraRigProps {
  position: [number, number, number];
  target: [number, number, number];
  reducedMotion?: boolean;
}

export function CameraRig({ position, target, reducedMotion = false }: CameraRigProps) {
  const { camera } = useThree();
  const targetVec = useRef(new THREE.Vector3(...target));

  useEffect(() => {
    if (reducedMotion) {
      camera.position.set(...position);
      targetVec.current.set(...target);
      camera.lookAt(targetVec.current);
      return;
    }

    const posTween = gsap.to(camera.position, {
      x: position[0],
      y: position[1],
      z: position[2],
      duration: 1.35,
      ease: "power3.out",
    });

    const tgtTween = gsap.to(targetVec.current, {
      x: target[0],
      y: target[1],
      z: target[2],
      duration: 1.35,
      ease: "power3.out",
    });

    return () => {
      posTween.kill();
      tgtTween.kill();
    };
  }, [camera, position, target, reducedMotion]);

  useFrame((state) => {
    if (!reducedMotion) {
      const px = state.pointer.x * 0.18;
      const py = state.pointer.y * 0.1;
      camera.lookAt(targetVec.current.x + px, targetVec.current.y + py, targetVec.current.z);
    } else {
      camera.lookAt(targetVec.current);
    }
  });

  return null;
}
