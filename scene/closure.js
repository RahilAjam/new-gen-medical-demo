import * as THREE from 'three';

// Section coordinates are [radius, height, flute depth] in millimetres.
// The returned profile runs up the outside, across the crown and back down
// the bore. The rounded grip ribs are part of the molding itself.
const shieldSection = [
  [6.67, 68.15], [6.73, 68.05], [6.86, 68.00], [7.05, 68.01],
  [7.15, 68.08], [7.20, 68.22], [7.20, 68.54],
  [7.14, 68.65], [7.12, 68.78], [7.13, 68.92],
  [7.15, 69.22, 0.06], [7.16, 69.55, 0.22], [7.17, 69.92, 0.36],
  [7.18, 70.24, 0.40], [7.20, 79.80, 0.40], [7.20, 80.18, 0.35],
  [7.20, 80.58, 0.22], [7.19, 80.89, 0.09], [7.19, 81.13, 0.01],
  [7.17, 81.38], [7.12, 81.56], [7.00, 81.69], [6.81, 81.76],
  [6.61, 81.78], [5.18, 81.78], [4.97, 81.75], [4.82, 81.64],
  [4.73, 81.48], [4.71, 81.25], [4.71, 80.29], [4.76, 80.14],
  [4.90, 80.06], [6.27, 80.06], [6.34, 79.99], [6.34, 75.18],
  [6.40, 75.10], [6.61, 75.08], [6.67, 74.98]
];

function moldedShield() {
  const fluteCount = 36;
  const angularSteps = fluteCount * 8;
  const positions = [];
  const normals = [];
  const faces = [];
  const point = new THREE.Vector3();

  function surface(row, angle, target) {
    const [base, y, depth = 0] = shieldSection[row];
    const rolledRib = (0.5 + 0.5 * Math.cos(fluteCount * angle)) ** 1.5;
    const radius = base + depth * rolledRib;
    return target.set(radius * Math.sin(angle), y, radius * Math.cos(angle));
  }

  const tangent = new THREE.Vector3();
  const left = new THREE.Vector3();
  const right = new THREE.Vector3();
  const prev = new THREE.Vector3();
  const next = new THREE.Vector3();
  const normal = new THREE.Vector3();
  for (let row = 0; row < shieldSection.length; row++) {
    const priorRow = (row + shieldSection.length - 1) % shieldSection.length;
    const nextRow = (row + 1) % shieldSection.length;
    for (let col = 0; col < angularSteps; col++) {
      const angle = 2 * Math.PI * col / angularSteps;
      surface(row, angle, point);
      positions.push(point.x, point.y, point.z);
      tangent.subVectors(surface(row, angle + 0.0001, right), surface(row, angle - 0.0001, left));
      prev.copy(point).sub(surface(priorRow, angle, left)).normalize();
      next.copy(surface(nextRow, angle, right)).sub(point).normalize();
      normal.crossVectors(tangent, prev.add(next)).normalize();
      normals.push(normal.x, normal.y, normal.z);

      const j = (col + 1) % angularSteps;
      const a = row * angularSteps + col;
      const b = row * angularSteps + j;
      const c = nextRow * angularSteps + col;
      const d = nextRow * angularSteps + j;
      faces.push(a, b, c, b, d, c);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setIndex(faces);
  geometry.computeBoundingSphere();
  return geometry;
}

function rubberStopper() {
  // The sealing plug and exposed septum are one piece. The small top dimple
  // is blind and the flange rests on the rounded glass lip.
  const section = [
    [0, 70.95], [4.92, 70.95], [5.22, 71.02], [5.43, 71.20],
    [5.62, 71.62], [5.79, 72.28], [5.85, 72.58], [5.85, 74.64],
    [5.91, 74.88], [6.04, 75.00], [6.20, 75.00], [6.31, 75.10],
    [6.34, 75.30], [6.34, 79.94], [6.26, 80.06], [4.75, 80.06],
    [4.70, 80.16], [4.36, 80.23], [3.94, 80.20], [3.77, 80.15],
    [3.62, 80.10], [3.28, 80.08], [1.10, 80.07], [0.44, 80.06],
    [0.24, 80.02], [0.13, 79.95], [0.05, 79.92], [0, 79.92]
  ];
  return new THREE.LatheGeometry(section.map(([r, y]) => new THREE.Vector2(r, y)), 96);
}

export function createClosure() {
  const closure = new THREE.Group();
  closure.name = 'EDTA safety closure';
  const shield = new THREE.Mesh(moldedShield(), new THREE.MeshPhysicalMaterial({
    color: 0xa389b7, roughness: 0.42, metalness: 0, ior: 1.49,
  }));
  const seal = new THREE.Mesh(rubberStopper(), new THREE.MeshStandardMaterial({
    color: 0x51444f, roughness: 0.66, metalness: 0,
  }));
  shield.name = 'Fluted polypropylene shield';
  seal.name = 'Sealing plug and recessed septum';
  for (const part of [shield, seal]) {
    part.castShadow = true;
    part.receiveShadow = true;
    closure.add(part);
  }
  return closure;
}
