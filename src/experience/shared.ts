import * as THREE from 'three';
import { palettes, type Theme, type Tone } from './palette';

const tones: Tone[] = ['stone', 'pale', 'sage', 'silver', 'ink', 'rock'];

export function createShared(theme: Theme) {
  const p = palettes[theme];
  const materials = Object.fromEntries(tones.map((tone) => [tone, new THREE.MeshStandardMaterial({
    color: p[tone],
    roughness: tone === 'silver' ? 0.34 : 0.92,
    metalness: tone === 'silver' ? 0.55 : 0.02,
    flatShading: tone === 'rock',
  })])) as Record<Tone, THREE.MeshStandardMaterial>;
  const line = new THREE.LineBasicMaterial({ color: p.ink, transparent: true, opacity: 0.42 });
  const fill = new THREE.MeshStandardMaterial({ color: p.pale, roughness: 0.9, transparent: true, opacity: 0 });
  return { materials, line, fill, tones, completion: { value: 0, until: 0 }, motion: 1 };
}
export type SceneShared = ReturnType<typeof createShared>;
