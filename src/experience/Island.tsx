import * as THREE from 'three';
import { Ghost, Solid, useGeometry } from './primitives';
import type { SceneShared } from './shared';

/** A floating plinth: stacked stone slabs over a broken rock underside. */
export function Island({ shared, radius = 2.9, sides = 8, seed = 1 }: { shared: SceneShared; radius?: number; sides?: number; seed?: number }) {
  const top = useGeometry(() => new THREE.CylinderGeometry(radius, radius, 0.28, sides));
  const step = useGeometry(() => new THREE.CylinderGeometry(radius * 0.84, radius * 0.84, 0.26, sides));
  const rock = useGeometry(() => {
    const g = new THREE.ConeGeometry(radius * 0.76, radius * 1.15, 7, 3);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      if (y > -radius * 0.5 && y < radius * 0.5) {
        // Hash by position so that duplicated vertices move together and no seams open.
        const k = Math.sin(pos.getX(i) * 12.9 + y * 78.2 + pos.getZ(i) * 37.7 + seed) * 43758.5;
        const n = (k - Math.floor(k) - 0.5) * 0.42;
        pos.setXYZ(i, pos.getX(i) * (1 + n), y + n * 0.5, pos.getZ(i) * (1 + n));
      }
    }
    g.computeVertexNormals();
    return g;
  });
  const orbit = useGeometry(() => new THREE.CylinderGeometry(radius * 1.2, radius * 1.2, 0.02, sides, 1, true));
  return (
    <group>
      <Solid shared={shared} geometry={top} tone="pale" position={[0, -0.14, 0]} />
      <Solid shared={shared} geometry={step} tone="stone" position={[0, -0.5, 0]} />
      <Solid shared={shared} geometry={rock} tone="rock" position={[0, -0.62 - radius * 0.575, 0]} rotation={[Math.PI, seed, 0]} />
      <Ghost shared={shared} geometry={orbit} position={[0, -1.05, 0]} />
    </group>
  );
}
