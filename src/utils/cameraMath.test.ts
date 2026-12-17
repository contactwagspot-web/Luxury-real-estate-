import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  computeStageLayers,
  getEntranceDoorProgress,
  getSceneAtProgress,
  interpolateCameraState,
} from './cameraMath';
import { CAMERA_KEYFRAMES } from '../animation/cameraKeyframes';

test('clamp01 bounds values cleanly and handles NaN', () => {
  assert.equal(clamp01(-0.4), 0);
  assert.equal(clamp01(0.45), 0.45);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
});

test('interpolateCameraState returns hero at 0 and infinity-pool at 1', () => {
  const start = interpolateCameraState(CAMERA_KEYFRAMES, 0, false);
  assert.equal(start.activeKeyframe.id, 'hero');
  assert.equal(start.position.z, CAMERA_KEYFRAMES[0].desktop.position.z);

  const end = interpolateCameraState(CAMERA_KEYFRAMES, 1, false);
  assert.equal(end.activeKeyframe.id, 'infinity-pool');
  const last = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];
  assert.equal(end.position.z, last.desktop.position.z);
});

test('mobile portrait framing uses dedicated wider FOV and offset coordinates', () => {
  const desktop = interpolateCameraState(CAMERA_KEYFRAMES, 0, false);
  const mobile = interpolateCameraState(CAMERA_KEYFRAMES, 0, true);
  assert.ok(mobile.fov > desktop.fov);
  assert.notEqual(mobile.position.z, desktop.position.z);
});

test('getEntranceDoorProgress opens smoothly around entrance passage and closes afterward', () => {
  assert.equal(getEntranceDoorProgress(0.02), 0);
  assert.equal(getEntranceDoorProgress(0.15), 1);
  assert.ok(getEntranceDoorProgress(0.11) > 0 && getEntranceDoorProgress(0.11) < 1);
  assert.equal(getEntranceDoorProgress(0.45), 0);
});

test('getSceneAtProgress visits all 7 requested chapters monotonically and reverses cleanly', () => {
  const forwardIds = CAMERA_KEYFRAMES.map(
    (kf) => getSceneAtProgress(CAMERA_KEYFRAMES, kf.progress).id,
  );
  assert.deepEqual(forwardIds, [
    'hero',
    'entrance',
    'living-room',
    'garage',
    'master-bedroom',
    'luxury-kitchen',
    'infinity-pool',
  ]);

  const reverseCheck = getSceneAtProgress(CAMERA_KEYFRAMES, 0.15).id;
  assert.equal(reverseCheck, 'entrance');
});

test('computeStageLayers maintains edge-safe zoom scale >= 1.04 during parallax and sums opacity smoothly', () => {
  const samples = [0, 0.08, 0.15, 0.24, 0.46, 0.7, 0.93, 1];
  for (const p of samples) {
    const layers = computeStageLayers(CAMERA_KEYFRAMES, p, false);
    const totalOpacity = layers.reduce((acc, l) => acc + l.opacity, 0);
    assert.ok(Math.abs(totalOpacity - 1) < 1e-6, `opacity sum at ${p} was ${totalOpacity}`);

    for (const layer of layers) {
      if (layer.visible) {
        assert.ok(
          layer.scale >= 1.04,
          `scale ${layer.scale} too small for edge-safe parallax on ${layer.id}`,
        );
      }
    }
  }

  const reduced = computeStageLayers(CAMERA_KEYFRAMES, 0.31, true);
  for (const layer of reduced) {
    assert.equal(layer.scale, 1);
    assert.equal(layer.panX, 0);
    assert.equal(layer.panY, 0);
  }
});
