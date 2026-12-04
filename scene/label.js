import * as THREE from 'three';

// Coordinates are millimetres. The label is a single die-cut sheet wrapped
// onto the straight section of the specimen tube, with a plain adhesive back.
const width = 14.8;
const height = 31;
const bottom = 30.5;
const radius = 6.5;
const thickness = 0.065;
const corner = 0.68;

function paperGeometry() {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  const geometry = new THREE.BufferGeometry();
  const slices = 48;
  const levels = [];
  for (let i = 0; i <= 8; i++) {
    const t = Math.PI * i / 16;
    levels.push([corner * (1 - Math.cos(t)), width / 2 - corner * (1 - Math.sin(t))]);
  }
  levels.push(...levels.map(([y, halfWidth]) => [height - y, halfWidth]).reverse());

  for (const [layer, r] of [radius + thickness, radius + 0.002].entries()) {
    const start = indices.length;
    const offset = positions.length / 3;
    for (const [y, halfWidth] of levels) {
      for (let i = 0; i <= slices; i++) {
        const x = (i / slices * 2 - 1) * halfWidth;
        const a = x / radius;
        const nx = Math.sin(a);
        const nz = Math.cos(a);
        positions.push(r * nx, bottom + y, r * nz);
        normals.push(layer ? -nx : nx, 0, layer ? -nz : nz);
        uvs.push(x / width + 0.5, y / height);
      }
    }
    for (let row = 0; row < levels.length - 1; row++) {
      for (let i = 0; i < slices; i++) {
        const a = offset + row * (slices + 1) + i;
        const b = a + 1;
        const c = a + slices + 1;
        const d = c + 1;
        indices.push(...(layer ? [a, c, b, b, c, d] : [a, b, c, b, d, c]));
      }
    }
    geometry.addGroup(start, indices.length - start, layer);
  }

  const rowLength = slices + 1;
  const perLayer = levels.length * rowLength;
  const top = perLayer - rowLength;
  const boundary = [];
  for (let i = 0; i < rowLength; i++) boundary.push(i);
  for (let row = 1; row < levels.length; row++) boundary.push(row * rowLength + slices);
  for (let i = slices - 1; i >= 0; i--) boundary.push(top + i);
  for (let row = levels.length - 2; row > 0; row--) boundary.push(row * rowLength);

  const edgeStart = indices.length;
  for (let i = 0; i < boundary.length; i++) {
    const a = boundary[i];
    const b = boundary[(i + 1) % boundary.length];
    indices.push(a, a + perLayer, b, b, a + perLayer, b + perLayer);
  }
  geometry.addGroup(edgeStart, indices.length - edgeStart, 1);
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

function printedPaper() {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = Math.round(canvas.width * height / width);
  const ctx = canvas.getContext('2d');
  const long = canvas.height;
  const short = canvas.width;

  // Print along the long axis, as on a specimen label. The unprinted paper
  // has a little variation in reflectance at the scale of individual fibres.
  const sheet = ctx.createImageData(short, long);
  let seed = 10439;
  for (let i = 0; i < sheet.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const grain = (seed >>> 29) - 3;
    sheet.data[i] = 234 + grain;
    sheet.data[i + 1] = 234 + grain;
    sheet.data[i + 2] = 222 + grain;
    sheet.data[i + 3] = 255;
  }
  ctx.putImageData(sheet, 0, 0);
  ctx.translate(0, long);
  ctx.rotate(-Math.PI / 2);

  ctx.fillStyle = '#78688c';
  ctx.fillRect(0, 0, long, 19);
  ctx.fillStyle = '#223635';
  ctx.font = 'bold 86px Helvetica, Arial, sans-serif';
  ctx.fillText('NEW GEN', 40, 124);
  ctx.font = '500 31px Helvetica, Arial, sans-serif';
  ctx.fillText('MEDICAL SERVICE', 45, 168);
  ctx.fillRect(42, 193, long - 84, 3);
  ctx.font = 'bold 46px Helvetica, Arial, sans-serif';
  ctx.fillText('K₂EDTA', 43, 261);
  ctx.font = '26px Helvetica, Arial, sans-serif';
  ctx.fillText('WHOLE BLOOD', 45, 305);

  // Interleaved 2 of 5, encoding the same even-length lot ID printed below.
  const patterns = ['00110', '10001', '01001', '11000', '00101',
    '10100', '01100', '00011', '10010', '01010'];
  const lot = '26070418';
  let runs = [1, 1, 1, 1];
  for (let i = 0; i < lot.length; i += 2) {
    for (let j = 0; j < 5; j++) {
      runs.push(patterns[lot[i]][j] === '1' ? 3 : 1,
        patterns[lot[i + 1]][j] === '1' ? 3 : 1);
    }
  }
  runs.push(3, 1, 1);
  let x = 420;
  const unit = (long - x - 45) / runs.reduce((sum, n) => sum + n, 0);
  runs.forEach((n, i) => {
    if (i % 2 === 0) ctx.fillRect(x, 214, n * unit, 71);
    x += n * unit;
  });
  ctx.font = '25px monospace';
  ctx.fillText('LOT ' + lot, 420, 321);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function createLabel() {
  const face = new THREE.MeshStandardMaterial({map: printedPaper(), roughness: 0.86});
  const backing = new THREE.MeshStandardMaterial({color: 0xd7d8c9, roughness: 0.95});
  const label = new THREE.Mesh(paperGeometry(), [face, backing]);
  label.name = 'Die-cut specimen label';
  label.receiveShadow = true;
  return label;
}
