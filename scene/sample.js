import * as THREE from 'three';
import { innerRadiusAt } from './glass.js';

const ballCentreY = 6.5;
const boreRadius = innerRadiusAt(ballCentreY);
const surfaceY = 39.8;
const contactRise = 0.38;
const clearance = 0.007;

function makeLiquidGeometry() {
  const segments = 96;
  const positions = [];
  const normals = [];
  const indices = [];
  let previous = [];

  // One indexed shell, including both poles and the air–liquid interface.
  function addRing(radius, y, radialNormal, verticalNormal) {
    const ring = [];
    const count = radius < 1e-6 ? 1 : segments;
    for (let i = 0; i < count; i++) {
      const angle = 2 * Math.PI * i / segments;
      const x = Math.sin(angle);
      const z = Math.cos(angle);
      ring.push(positions.length / 3);
      positions.push(radius * x, y, radius * z);
      normals.push(radialNormal * x, verticalNormal, radialNormal * z);
    }

    if (previous.length) {
      for (let i = 0; i < segments; i++) {
        const j = (i + 1) % segments;
        const a = previous[i % previous.length];
        const b = previous[j % previous.length];
        const c = ring[i % ring.length];
        const d = ring[j % ring.length];
        if (a !== b) indices.push(a, b, c);
        if (c !== d) indices.push(b, d, c);
      }
    }
    previous = ring;
  }

  // Match the glass's angular samples. The microscopic normal offset avoids
  // coplanar fragments on the wetted interface, including at the rounded tip.
  for (let i = 0; i <= 24; i++) {
    const angle = i * Math.PI / 48;
    const y = ballCentreY - boreRadius * Math.cos(angle);
    const radius = Math.max(0, innerRadiusAt(y) - clearance * Math.sin(angle));
    addRing(radius, y + clearance * Math.cos(angle), Math.sin(angle), -Math.cos(angle));
  }

  const contactRadius = innerRadiusAt(surfaceY) - clearance;
  addRing(contactRadius, surfaceY + contactRise - 0.025, 1, 0);
  addRing(contactRadius, surfaceY + contactRise, 1, 0);

  // Capillary rise decays inward from the wall to a flat horizontal centre.
  const meniscusWidth = 0.5;
  for (let i = 1; i <= 64; i++) {
    const distance = contactRadius * (i / 64) ** 1.6;
    const rise = contactRise * Math.exp(-distance / meniscusWidth);
    const slope = rise / meniscusWidth;
    const length = Math.hypot(1, slope);
    addRing(contactRadius - distance, surfaceY + rise, -slope / length, 1 / length);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  geometry.computeBoundingSphere();
  return geometry;
}

export function createSample() {
  // Whole blood scatters strongly. Render its bulk in the opaque prepass so
  // the enclosing transmissive glass refracts the actual sample silhouette.
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x4e0c19,
    roughness: 0.22,
    metalness: 0,
    ior: 1.35,
    specularIntensity: 0.55,
  });
  material.onBeforeCompile = shader => {
    // Beer–Lambert edge tint: a short ray path through the sample returns more red.
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      float sampleCos = abs(dot(normalize(vNormal), normalize(vViewPosition)));
      float sampleRedReturn = exp(-7.5 * sampleCos);
      diffuseColor.rgb += vec3(0.15, 0.002, 0.003) * sampleRedReturn;
    `);
  };
  const mesh = new THREE.Mesh(makeLiquidGeometry(), material);
  mesh.name = 'Whole blood and meniscus';
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}
