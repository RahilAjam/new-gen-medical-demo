import * as THREE from 'three';

// Dimensions in millimetres. The inner and outer hemispheres share a centre.
const outerRadius = 6.5;
const boreRadius = 5.85;
const rimRadius = (outerRadius - boreRadius) / 2;
const rimY = 75 - rimRadius;
const rimCentre = outerRadius - rimRadius;

export function innerRadiusAt(y) {
  if (y < outerRadius - boreRadius || y > 75) return 0;
  if (y < outerRadius) {
    return Math.sqrt(Math.max(0, boreRadius ** 2 - (outerRadius - y) ** 2));
  }
  if (y <= rimY) return boreRadius;
  return rimCentre - Math.sqrt(Math.max(0, rimRadius ** 2 - (y - rimY) ** 2));
}

function makeGlassWall() {
  const segments = 96;
  const steps = 24;
  const positions = [];
  const normals = [];
  const indices = [];
  let previous;

  // Revolve a single continuous section from the outer pole to the inner pole.
  // The seam shares vertices, and each pole is a triangle fan.
  function ring(radius, y, normalR, normalY) {
    const next = [];
    const count = radius < 1e-7 ? 1 : segments;
    for (let i = 0; i < count; i++) {
      const angle = 2 * Math.PI * i / segments;
      const x = Math.sin(angle);
      const z = Math.cos(angle);
      next.push(positions.length / 3);
      positions.push(radius * x, y, radius * z);
      normals.push(normalR * x, normalY, normalR * z);
    }
    if (previous) {
      for (let i = 0; i < segments; i++) {
        const j = (i + 1) % segments;
        const a = previous[i % previous.length];
        const b = previous[j % previous.length];
        const c = next[i % next.length];
        const d = next[j % next.length];
        if (a !== b) indices.push(a, b, c);
        if (c !== d) indices.push(b, d, c);
      }
    }
    previous = next;
  }

  for (let i = 0; i <= steps; i++) {
    const t = i * Math.PI / (2 * steps);
    ring(outerRadius * Math.sin(t), outerRadius * (1 - Math.cos(t)), Math.sin(t), -Math.cos(t));
  }
  for (let i = 0; i <= 16; i++) {
    const t = i * Math.PI / 16;
    ring(rimCentre + rimRadius * Math.cos(t), rimY + rimRadius * Math.sin(t), Math.cos(t), Math.sin(t));
  }
  for (let i = steps; i >= 0; i--) {
    const t = i * Math.PI / (2 * steps);
    const y = outerRadius - boreRadius * Math.cos(t);
    ring(innerRadiusAt(y), y, -Math.sin(t), Math.cos(t));
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  geometry.computeBoundingSphere();
  return geometry;
}

export function createGlass() {
  const material = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0,
    roughness: 0.046,
    transmission: 1,
    thickness: outerRadius - boreRadius,
    ior: 1.49,
    attenuationColor: new THREE.Color(0xc7dfdb),
    attenuationDistance: 20,
  });
  const glass = new THREE.Mesh(makeGlassWall(), material);
  glass.name = 'Borosilicate glass wall';
  return glass;
}
