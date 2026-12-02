import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Ghost, Solid, useGeometry } from './primitives';
import type { SceneShared } from './shared';

type Props = { shared: SceneShared };

/** Slow rotation that freezes when the visitor prefers reduced motion. */
function useSpin(speed: [number, number, number]) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    const g = ref.current; if (!g) return;
    const k = Math.min(dt, 0.05) * g.userData.motion;
    g.rotation.x += speed[0] * k; g.rotation.y += speed[1] * k; g.rotation.z += speed[2] * k;
  });
  return ref;
}
function Spin({ shared, speed, children, ...props }: Props & { speed: [number, number, number]; children: React.ReactNode; position?: [number, number, number]; rotation?: [number, number, number] }) {
  const ref = useSpin(speed);
  useFrame(() => { if (ref.current) ref.current.userData.motion = shared.motion; });
  const { position, rotation } = props;
  return <group position={position} rotation={rotation}><group ref={ref} userData={{ motion: 0 }}>{children}</group></group>;
}

const extrude = (shape: THREE.Shape, depth: number) => {
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 28 });
  g.translate(0, 0, -depth / 2);
  return g;
};

/** The centrepiece: a monumental A that is still under construction. */
export function Monument({ shared }: Props) {
  const leftLeg = useGeometry(() => {
    const s = new THREE.Shape();
    s.moveTo(-2.5, 0); s.lineTo(-1.45, 0); s.lineTo(0.35, 5.2); s.lineTo(-0.55, 5.2); s.closePath();
    return extrude(s, 0.95);
  });
  const rightLow = useGeometry(() => {
    const s = new THREE.Shape();
    s.moveTo(2.5, 0); s.lineTo(1.45, 0); s.lineTo(0.62, 2.4); s.lineTo(1.38, 3.05); s.closePath();
    return extrude(s, 0.95);
  });
  const rightHigh = useGeometry(() => {
    const s = new THREE.Shape();
    s.moveTo(1.38, 3.05); s.lineTo(0.62, 2.4); s.lineTo(-0.35, 5.2); s.lineTo(0.55, 5.2); s.closePath();
    return extrude(s, 0.94);
  });
  const bar = useGeometry(() => new THREE.BoxGeometry(3.7, 0.24, 0.38));
  const orb = useGeometry(() => new THREE.SphereGeometry(0.46, 40, 28));
  const hoop = useGeometry(() => new THREE.TorusGeometry(3.65, 0.025, 8, 120));
  const block = useGeometry(() => new THREE.BoxGeometry(0.6, 0.6, 0.6));
  return (
    <group>
      <Solid shared={shared} geometry={leftLeg} tone="pale" />
      <Solid shared={shared} geometry={rightLow} tone="stone" />
      <Ghost shared={shared} geometry={rightHigh} />
      <Solid shared={shared} geometry={bar} tone="sage" position={[0.1, 1.85, 0.25]} />
      <Solid shared={shared} geometry={orb} tone="silver" position={[0.02, 0.68, 0.1]} />
      <Spin shared={shared} speed={[0, 0.07, 0]} position={[0, 2.8, 0]} rotation={[1.28, 0.16, 0]}>
        <Solid shared={shared} geometry={hoop} tone="silver" rotation={[0.12, 0, 0]} />
      </Spin>
      <Spin shared={shared} speed={[0.16, 0.22, 0]} position={[2.55, 4.7, -0.2]}>
        <Solid shared={shared} geometry={block} tone="stone" />
      </Spin>
      <Ghost shared={shared} geometry={block} position={[1.75, 5.55, -0.1]} rotation={[0.3, 0.5, 0.2]} />
    </group>
  );
}

export function Threshold({ shared }: Props) {
  const arch = (w: number, h: number, t: number) => {
    const s = new THREE.Shape();
    s.moveTo(-w, 0); s.lineTo(-w, h); s.absarc(0, h, w, Math.PI, 0, true); s.lineTo(w, 0);
    s.lineTo(w - t, 0); s.lineTo(w - t, h); s.absarc(0, h, w - t, 0, Math.PI, false); s.lineTo(-w + t, 0); s.closePath();
    return s;
  };
  const front = useGeometry(() => extrude(arch(1.6, 2.2, 0.55), 0.75));
  const middle = useGeometry(() => extrude(arch(1.25, 1.95, 0.22), 0.35));
  const far = useGeometry(() => extrude(arch(0.95, 1.7, 0.18), 0.2));
  const orb = useGeometry(() => new THREE.SphereGeometry(0.34, 32, 22));
  const plinth = useGeometry(() => new THREE.BoxGeometry(0.7, 0.7, 0.7));
  return (
    <group rotation={[0, -0.9, 0]}>
      <Solid shared={shared} geometry={front} tone="pale" position={[0, 0, 0.5]} />
      <Solid shared={shared} geometry={middle} tone="sage" position={[0, 0, -0.55]} />
      <Ghost shared={shared} geometry={far} position={[0, 0, -1.45]} />
      <Solid shared={shared} geometry={plinth} tone="stone" position={[1.55, 0.35, 1.35]} rotation={[0, 0.4, 0]} />
      <Solid shared={shared} geometry={orb} tone="silver" position={[1.55, 1.06, 1.35]} />
    </group>
  );
}

export function Orrery({ shared }: Props) {
  const ringA = useGeometry(() => new THREE.TorusGeometry(1.75, 0.075, 10, 96));
  const ringB = useGeometry(() => new THREE.TorusGeometry(1.38, 0.06, 10, 96));
  const ringC = useGeometry(() => new THREE.TorusGeometry(2.15, 0.03, 8, 96));
  const core = useGeometry(() => new THREE.IcosahedronGeometry(0.62, 1));
  const cage = useGeometry(() => new THREE.IcosahedronGeometry(1.0, 0));
  const bead = useGeometry(() => new THREE.SphereGeometry(0.17, 20, 14));
  const post = useGeometry(() => new THREE.CylinderGeometry(0.09, 0.28, 0.9, 12));
  return (
    <group>
      <Solid shared={shared} geometry={post} tone="stone" position={[0, 0.45, 0]} />
      <group position={[0, 2.35, 0]}>
        <Spin shared={shared} speed={[0.1, 0.14, 0]}><Solid shared={shared} geometry={core} tone="sage" /><Ghost shared={shared} geometry={cage} /></Spin>
        <Spin shared={shared} speed={[0.2, 0.05, 0]} rotation={[0.5, 0, 0.3]}><Solid shared={shared} geometry={ringA} tone="silver" /><Solid shared={shared} geometry={bead} tone="ink" position={[1.75, 0, 0]} /></Spin>
        <Spin shared={shared} speed={[0, 0.24, 0.04]} rotation={[1.3, 0.4, 0]}><Solid shared={shared} geometry={ringB} tone="pale" /><Solid shared={shared} geometry={bead} tone="silver" position={[0, 1.38, 0]} /></Spin>
        <Spin shared={shared} speed={[0.03, -0.1, 0]} rotation={[1.7, -0.5, 0]}><Solid shared={shared} geometry={ringC} tone="stone" /></Spin>
      </group>
    </group>
  );
}

export function Construction({ shared }: Props) {
  const box = useGeometry(() => new THREE.BoxGeometry(1, 1, 1));
  const solid: [number, number, number, number, number, number, 'pale' | 'stone' | 'sage' | 'silver'][] = [
    [-0.75, 0.65, 0.2, 1.5, 1.3, 1.5, 'stone'], [0.85, 0.45, 0.5, 1.2, 0.9, 1.2, 'pale'], [-0.55, 1.8, 0.1, 1.25, 1.0, 1.25, 'pale'],
    [0.3, 2.45, 0.1, 2.9, 0.22, 0.8, 'sage'], [1.15, 3.05, 0.1, 0.95, 0.95, 0.95, 'stone'], [-1.25, 2.75, -0.2, 0.16, 1.2, 0.16, 'silver'],
  ];
  const drafted: [number, number, number, number, number, number][] = [
    [-0.5, 3.15, 0.1, 1.1, 1.1, 1.1], [1.15, 4.1, 0.1, 0.95, 1.1, 0.95], [1.1, 1.35, 0.5, 0.8, 0.8, 0.8], [0.2, 4.85, 0.1, 3.2, 0.2, 0.8],
  ];
  return (
    <group rotation={[0, 0.5, 0]}>
      {solid.map(([x, y, z, w, h, d, tone], i) => <Solid key={i} shared={shared} geometry={box} tone={tone} position={[x, y, z]} scale={[w, h, d]} />)}
      {drafted.map(([x, y, z, w, h, d], i) => <Ghost key={i} shared={shared} geometry={box} position={[x, y, z]} scale={[w, h, d]} />)}
    </group>
  );
}

export function Stair({ shared }: Props) {
  const step = useGeometry(() => new THREE.BoxGeometry(1.55, 0.14, 0.52));
  const column = useGeometry(() => new THREE.CylinderGeometry(0.24, 0.24, 3.5, 20));
  const orb = useGeometry(() => new THREE.SphereGeometry(0.3, 28, 20));
  const steps = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ i, a: i * 0.4, y: 0.16 + i * 0.21 })), []);
  return (
    <group>
      <Solid shared={shared} geometry={column} tone="stone" position={[0, 1.75, 0]} />
      {steps.map(({ i, a, y }) => (
        <group key={i} rotation={[0, a, 0]} position={[0, y, 0]}>
          {i < 15 ? <Solid shared={shared} geometry={step} tone={i % 5 === 4 ? 'sage' : 'pale'} position={[1.0, 0, 0]} />
            : <Ghost shared={shared} geometry={step} position={[1.0, 0, 0]} />}
        </group>
      ))}
      <Solid shared={shared} geometry={orb} tone="silver" position={[0, 3.85, 0]} />
    </group>
  );
}

export function FarMoon({ shared }: Props) {
  const moon = useGeometry(() => new THREE.SphereGeometry(1.35, 48, 32));
  const ring = useGeometry(() => new THREE.RingGeometry(1.75, 2.35, 80));
  const draft = useGeometry(() => new THREE.IcosahedronGeometry(0.72, 1));
  const pebble = useGeometry(() => new THREE.DodecahedronGeometry(0.28));
  return (
    <group position={[0, 2.15, 0]}>
      <Solid shared={shared} geometry={moon} tone="sage" />
      <Spin shared={shared} speed={[0, 0, 0.05]} rotation={[-1.2, 0.28, 0]}>
        <Solid shared={shared} geometry={ring} tone="pale" />
        <Solid shared={shared} geometry={ring} tone="pale" rotation={[Math.PI, 0, 0]} />
      </Spin>
      <Spin shared={shared} speed={[0, 0.3, 0]}><Solid shared={shared} geometry={pebble} tone="silver" position={[2.7, 0.35, 0]} /></Spin>
      <Ghost shared={shared} geometry={draft} position={[-1.7, 1.35, 0.4]} />
    </group>
  );
}

export function Link3D({ shared }: Props) {
  const a = useGeometry(() => new THREE.TorusGeometry(1.2, 0.24, 20, 80));
  const b = useGeometry(() => new THREE.TorusGeometry(1.2, 0.24, 8, 32));
  const dot = useGeometry(() => new THREE.SphereGeometry(0.2, 20, 14));
  return (
    <group position={[0, 2.05, 0]} rotation={[0, 0.7, 0]}>
      <Spin shared={shared} speed={[0, 0.09, 0]}>
        <Solid shared={shared} geometry={a} tone="pale" position={[-0.62, 0, 0]} />
        <Solid shared={shared} geometry={a} tone="silver" position={[0.62, 0, 0]} rotation={[Math.PI / 2, 0, 0]} />
        <Ghost shared={shared} geometry={b} position={[1.86, 0, 0]} />
        <Solid shared={shared} geometry={dot} tone="sage" position={[0, 1.75, 0]} />
      </Spin>
    </group>
  );
}
