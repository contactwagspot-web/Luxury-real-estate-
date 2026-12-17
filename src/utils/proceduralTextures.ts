import * as THREE from 'three';

export interface ProceduralTextureBundle {
  basaltColor: THREE.CanvasTexture;
  basaltBump: THREE.CanvasTexture;
  travertineColor: THREE.CanvasTexture;
  travertineBump: THREE.CanvasTexture;
  waterNormal: THREE.CanvasTexture;
  dispose: () => void;
}

function seededNoise(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453;
  return n - Math.floor(n);
}

function createStoneTexture(
  size: number,
  baseRgb: [number, number, number],
  veinRgb: [number, number, number],
  tileGrid: number,
  isColorMap: boolean,
  anisotropy: number,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = `rgb(${baseRgb[0]}, ${baseRgb[1]}, ${baseRgb[2]})`;
  ctx.fillRect(0, 0, size, size);

  // Subtle architectural stone veining and grain
  for (let i = 0; i < 1600; i++) {
    const px = seededNoise(i, 1, 7) * size;
    const py = seededNoise(i, 2, 13) * size;
    const w = 8 + seededNoise(i, 3, 19) * 48;
    const h = 1 + seededNoise(i, 4, 23) * 3;
    const alpha = 0.03 + seededNoise(i, 5, 29) * 0.07;
    ctx.fillStyle = `rgba(${veinRgb[0]}, ${veinRgb[1]}, ${veinRgb[2]}, ${alpha})`;
    ctx.fillRect(px, py, w, h);
  }

  // Architectural slab seam lines
  if (tileGrid > 0) {
    ctx.strokeStyle = isColorMap
      ? 'rgba(5, 6, 8, 0.45)'
      : 'rgba(20, 20, 20, 0.65)';
    ctx.lineWidth = 2;
    const step = size / tileGrid;
    for (let g = 0; g <= tileGrid; g++) {
      const pos = Math.round(g * step) + 0.5;
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(size, pos);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = isColorMap ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  texture.anisotropy = anisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createWaterRippleBump(size: number, anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x / size) * Math.PI * 2;
      const ny = (y / size) * Math.PI * 2;
      const wave =
        Math.sin(nx * 4 + Math.cos(ny * 3) * 0.7) * 0.45 +
        Math.cos(ny * 6 - Math.sin(nx * 2) * 0.5) * 0.35 +
        Math.sin((nx + ny) * 8) * 0.2;
      const val = Math.max(0, Math.min(255, Math.round((wave * 0.5 + 0.5) * 255)));
      const idx = (y * size + x) * 4;
      img.data[idx] = val;
      img.data[idx + 1] = val;
      img.data[idx + 2] = val;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.colorSpace = THREE.NoColorSpace;
  texture.anisotropy = anisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createProceduralTextureBundle(
  maxAnisotropy = 4,
): ProceduralTextureBundle {
  const aniso = Math.max(1, Math.min(8, maxAnisotropy));

  const basaltColor = createStoneTexture(
    512,
    [24, 27, 32],
    [42, 46, 54],
    4,
    true,
    aniso,
  );
  basaltColor.repeat.set(22, 22);

  const basaltBump = createStoneTexture(
    512,
    [135, 135, 135],
    [185, 185, 185],
    4,
    false,
    aniso,
  );
  basaltBump.repeat.set(22, 22);

  const travertineColor = createStoneTexture(
    512,
    [152, 141, 126],
    [118, 108, 95],
    2,
    true,
    aniso,
  );
  travertineColor.repeat.set(3, 2);

  const travertineBump = createStoneTexture(
    512,
    [140, 140, 140],
    [95, 95, 95],
    2,
    false,
    aniso,
  );
  travertineBump.repeat.set(3, 2);

  const waterNormal = createWaterRippleBump(256, aniso);
  waterNormal.repeat.set(6, 3);

  return {
    basaltColor,
    basaltBump,
    travertineColor,
    travertineBump,
    waterNormal,
    dispose: () => {
      basaltColor.dispose();
      basaltBump.dispose();
      travertineColor.dispose();
      travertineBump.dispose();
      waterNormal.dispose();
    },
  };
}
