import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, type ThreeElements } from '@react-three/fiber';
import type { Tone } from './palette';
import type { SceneShared } from './shared';

/** One material per tone for the whole scene; colours are tweened when the theme changes. */
type MeshProps = ThreeElements['mesh'] & { tone?: Tone; shared: SceneShared; geometry: THREE.BufferGeometry };

export function Solid({ tone = 'stone', shared, ...props }: MeshProps) {
  return <mesh {...props} material={shared.materials[tone]} castShadow receiveShadow />;
}

/**
 * The signature of the world: parts that are drafted but not built yet.
 * They appear as outlines, and fill with stone when the world is briefly "completed".
 */
export function Ghost({ shared, geometry, ...props }: Omit<ThreeElements['group'], 'children'> & { shared: SceneShared; geometry: THREE.BufferGeometry }) {
  const edges = useMemo(() => new THREE.EdgesGeometry(geometry, 25), [geometry]);
  useEffect(() => () => edges.dispose(), [edges]);
  const fill = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (!fill.current) return;
    fill.current.visible = shared.completion.value > 0.01;
    fill.current.scale.setScalar(0.96 + shared.completion.value * 0.04);
  });
  return (
    <group {...props}>
      <lineSegments geometry={edges} material={shared.line} />
      <mesh ref={fill} geometry={geometry} material={shared.fill} visible={false} />
    </group>
  );
}

export function useGeometry<T extends THREE.BufferGeometry>(make: () => T): T {
  const geometry = useMemo(make, []); // eslint-disable-line react-hooks/exhaustive-deps
  useLayoutEffect(() => () => geometry.dispose(), [geometry]);
  return geometry;
}
