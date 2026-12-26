import * as THREE from "three";

export function createHeartShape(scale = 1): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, -0.6 * scale);
  s.bezierCurveTo(-0.1 * scale, -0.5 * scale, -1.0 * scale, 0.1 * scale, -1.0 * scale, 0.55 * scale);
  s.bezierCurveTo(-1.0 * scale, 1.05 * scale, -0.35 * scale, 1.15 * scale, 0, 0.72 * scale);
  s.bezierCurveTo(0.35 * scale, 1.15 * scale, 1.0 * scale, 1.05 * scale, 1.0 * scale, 0.55 * scale);
  s.bezierCurveTo(1.0 * scale, 0.1 * scale, 0.1 * scale, -0.5 * scale, 0, -0.6 * scale);
  return s;
}

export function createStarShape(outer = 0.7, inner = 0.32, points = 5): THREE.Shape {
  const shape = new THREE.Shape();
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}
