import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

export interface LoadedMansionAsset {
  scene: THREE.Group | null;
  doorLeft: THREE.Object3D | null;
  doorRight: THREE.Object3D | null;
  animations: THREE.AnimationClip[];
  isPlaceholderStage: boolean;
  dispose: () => void;
}

export interface MansionAssetLoadOptions {
  modelUrl?: string;
  dracoDecoderPath?: string;
  onProgress?: (percent: number, stageLabel: string) => void;
  signal?: AbortSignal;
}

/**
 * Disposes all geometries, materials, and textures within a Three.js Object3D tree.
 */
export function disposeObject3DTree(root: THREE.Object3D | null): void {
  if (!root) return;
  root.traverse((child) => {
    const mesh = child as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      const mats = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];
      for (const mat of mats) {
        const std = mat as THREE.MeshStandardMaterial;
        std.map?.dispose();
        std.normalMap?.dispose();
        std.roughnessMap?.dispose();
        std.metalnessMap?.dispose();
        std.bumpMap?.dispose();
        std.aoMap?.dispose();
        std.emissiveMap?.dispose();
        mat.dispose();
      }
    }
  });
}

/**
 * Asynchronous asset loader ready for a future photorealistic GLB mansion.
 * When `modelUrl` is provided, loads via GLTFLoader (+ optional DRACOLoader),
 * configures PBR shadow casting and environment intensity, and locates
 * animated entrance door nodes (`EntranceDoorLeft` / `EntranceDoorRight`).
 * When `modelUrl` is omitted, prepares the architectural spatial stage cleanly
 * with zero 404 network requests.
 */
export class MansionAssetLoader {
  private gltfLoader: GLTFLoader;
  private dracoLoader: DRACOLoader | null = null;

  constructor(dracoDecoderPath?: string) {
    this.gltfLoader = new GLTFLoader();
    if (dracoDecoderPath) {
      this.dracoLoader = new DRACOLoader();
      this.dracoLoader.setDecoderPath(dracoDecoderPath);
      this.gltfLoader.setDRACOLoader(this.dracoLoader);
    }
  }

  async load(options: MansionAssetLoadOptions): Promise<LoadedMansionAsset> {
    const { modelUrl, onProgress, signal } = options;

    if (!modelUrl) {
      // Staged architectural calibration sequence (no external 404s)
      const stages: Array<[number, string, number]> = [
        [24, 'Calibrating Architectural Lighting Rig', 90],
        [58, 'Generating Honed Stone & Water Surfaces', 110],
        [86, 'Indexing Scroll Camera Choreography', 90],
        [100, 'Estate Environment Ready', 60],
      ];

      for (const [pct, label, delay] of stages) {
        if (signal?.aborted) {
          throw new DOMException('Asset loading aborted', 'AbortError');
        }
        onProgress?.(pct, label);
        await new Promise<void>((resolve) => {
          const timer = window.setTimeout(resolve, delay);
          signal?.addEventListener(
            'abort',
            () => {
              window.clearTimeout(timer);
              resolve();
            },
            { once: true },
          );
        });
      }

      return {
        scene: null,
        doorLeft: null,
        doorRight: null,
        animations: [],
        isPlaceholderStage: true,
        dispose: () => {},
      };
    }

    onProgress?.(8, 'Requesting Photorealistic Mansion GLB');

    const gltf = await new Promise<GLTF>((resolve, reject) => {
      this.gltfLoader.load(
        modelUrl,
        (loaded) => resolve(loaded),
        (xhr) => {
          if (xhr.lengthComputable && xhr.total > 0) {
            const pct = Math.min(95, Math.round((xhr.loaded / xhr.total) * 90) + 5);
            onProgress?.(pct, 'Streaming Estate Geometry & PBR Textures');
          }
        },
        (err) => reject(err),
      );
    });

    if (signal?.aborted) {
      disposeObject3DTree(gltf.scene);
      throw new DOMException('Asset loading aborted', 'AbortError');
    }

    const root = gltf.scene;
    root.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.material && !Array.isArray(mesh.material)) {
          const std = mesh.material as THREE.MeshStandardMaterial;
          if (typeof std.envMapIntensity === 'number') {
            std.envMapIntensity = 0.85;
          }
        }
      }
    });

    const doorLeft =
      root.getObjectByName('EntranceDoorLeft') ||
      root.getObjectByName('Door_Left') ||
      null;
    const doorRight =
      root.getObjectByName('EntranceDoorRight') ||
      root.getObjectByName('Door_Right') ||
      null;

    onProgress?.(100, 'Estate Environment Ready');

    return {
      scene: root,
      doorLeft,
      doorRight,
      animations: gltf.animations ?? [],
      isPlaceholderStage: false,
      dispose: () => disposeObject3DTree(root),
    };
  }

  disposeLoader(): void {
    this.dracoLoader?.dispose();
    this.dracoLoader = null;
  }
}
