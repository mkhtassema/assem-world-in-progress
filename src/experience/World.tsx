import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { rooms, type RoomId } from '../config/site';
import { palettes, type Theme } from './palette';
import { createShared, type SceneShared } from './shared';
import { stations, type Framing, type ViewId } from './layout';
import { Island } from './Island';
import { Construction, FarMoon, Link3D, Monument, Orrery, Stair, Threshold } from './Sculptures';
import { Ghost, Solid, useGeometry } from './primitives';
import { CameraRig } from './CameraRig';
import { orbit } from './orbit';
import { labelNodes } from './labels';
import { completeWorld, onComplete } from './completion';
import { onAnimateExhibit } from './animate';

export interface WorldProps {
  view: ViewId;
  framing: Framing;
  theme: Theme;
  reducedMotion: boolean;
  paused: boolean;
  lite: boolean;
  onSelect: (room: RoomId) => void;
  onHover: (room: RoomId | null) => void;
  onReady: () => void;
  onLost: () => void;
}

const exhibits: Record<RoomId, (p: { shared: SceneShared }) => ReactNode> = {
  about: Threshold, exploration: Orrery, projects: Construction, journey: Stair, beyond: FarMoon, connect: Link3D,
};

function Exhibit({ id, index, shared, interactive, onSelect, onHover }: { id: RoomId; index: number; shared: SceneShared; interactive: boolean; onSelect: WorldProps['onSelect']; onHover: WorldProps['onHover'] }) {
  const group = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(false);
  const turner = useRef<THREE.Group>(null);
  const turn = useRef(1); // progress of the one-turn animation; 1 = at rest
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => onAnimateExhibit((room) => { if (room === id && turn.current >= 1) { turn.current = 0; invalidate(); } }), [id, invalidate]);
  const lift = useRef(0);
  const Sculpture = exhibits[id];
  const [x, y, z] = stations[id];
  useFrame(({ clock }, dt) => {
    lift.current += ((hover && interactive ? 1 : 0) - lift.current) * Math.min(1, dt * 7);
    const g = group.current; if (!g) return;
    g.position.y = y + Math.sin(clock.elapsedTime * 0.5 + index * 1.7) * 0.22 * shared.motion + lift.current * 0.45;
    g.scale.setScalar(1 + lift.current * 0.04);
    const object = turner.current;
    if (object && turn.current < 1) {
      turn.current = Math.min(1, turn.current + Math.min(dt, 0.05) / 2.4);
      const eased = turn.current * turn.current * (3 - 2 * turn.current);
      object.rotation.y = eased * Math.PI * 2;
      object.position.y = Math.sin(eased * Math.PI) * 0.7;
    }
  });
  const over = (e: ThreeEvent<PointerEvent>) => { if (!interactive) return; e.stopPropagation(); setHover(true); onHover(id); };
  const out = () => { setHover(false); onHover(null); };
  useEffect(() => { if (!interactive && hover) out(); }, [interactive]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <group ref={group} position={[x, y, z]} onPointerOver={over} onPointerOut={out}
      onClick={(e) => { if (!interactive || orbit.state.dragged) return; e.stopPropagation(); out(); onSelect(id); }}>
      <Island shared={shared} seed={index + 2} sides={index % 2 ? 6 : 8} />
      <group ref={turner}><Sculpture shared={shared} /></group>
    </group>
  );
}

function Centre({ shared, interactive }: { shared: SceneShared; interactive: boolean }) {
  const group = useRef<THREE.Group>(null);
  const clicks = useRef<number[]>([]);
  useFrame(({ clock }) => { if (group.current) group.current.position.y = Math.sin(clock.elapsedTime * 0.42) * 0.16 * shared.motion; });
  // Hidden surprise: five quick taps on the monument "complete" the world for a moment.
  const tap = (e: ThreeEvent<MouseEvent>) => {
    if (!interactive || orbit.state.dragged) return;
    e.stopPropagation();
    const now = performance.now();
    clicks.current = [...clicks.current.filter((t) => now - t < 3000), now];
    if (clicks.current.length >= 5) { clicks.current = []; completeWorld(); }
  };
  return (
    <group ref={group} onClick={tap}>
      <Island shared={shared} radius={3.7} sides={10} seed={1} />
      <Monument shared={shared} />
    </group>
  );
}

/** Loose fragments and walkway slabs that tie the islands into one place. */
function Debris({ shared, count }: { shared: SceneShared; count: number }) {
  const shard = useGeometry(() => new THREE.OctahedronGeometry(0.28));
  const slab = useGeometry(() => new THREE.BoxGeometry(1.25, 0.12, 0.7));
  const frame = useGeometry(() => new THREE.BoxGeometry(4, 6, 0.3));
  const field = useRef<THREE.InstancedMesh>(null);
  const group = useRef<THREE.Group>(null);
  useEffect(() => {
    const m = field.current; if (!m) return;
    const o = new THREE.Object3D();
    let s = 7;
    const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < count; i++) {
      const a = rand() * Math.PI * 2, r = 9 + rand() * 24;
      o.position.set(Math.cos(a) * r, -9 + rand() * 20, Math.sin(a) * r);
      o.rotation.set(rand() * 3, rand() * 3, rand() * 3);
      o.scale.set(0.2 + rand() * 0.8, 0.2 + rand() * 1.5, 0.2 + rand() * 0.6);
      o.updateMatrix(); m.setMatrixAt(i, o.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  }, [count]);
  const walk = useMemo(() => rooms.flatMap(({ id }) => {
    const [x, y, z] = stations[id];
    return [0.42, 0.52, 0.62].map((f, j) => ({ key: id + j, drafted: j === 2, pos: [x * f, y * f - 0.9 + j * 0.05, z * f] as [number, number, number], rot: Math.atan2(x, z) }));
  }), []);
  useFrame((_, dt) => { if (group.current) group.current.rotation.y += Math.min(dt, 0.05) * 0.012 * shared.motion; });
  return (
    <>
      <group ref={group}><instancedMesh ref={field} args={[shard, shared.materials.stone, count]} frustumCulled={false} /></group>
      {walk.map((w) => w.drafted
        ? <Ghost key={w.key} shared={shared} geometry={slab} position={w.pos} rotation={[0, w.rot, 0]} />
        : <Solid key={w.key} shared={shared} geometry={slab} tone="pale" position={w.pos} rotation={[0, w.rot, 0]} />)}
      <Ghost shared={shared} geometry={frame} position={[-4.5, 3, -5]} rotation={[0, 0.5, 0]} />
      <Ghost shared={shared} geometry={frame} position={[19, 5, -16]} rotation={[0, -0.7, 0.05]} scale={[1.5, 1.4, 1]} />
      <Ghost shared={shared} geometry={frame} position={[-21, 0, -6]} rotation={[0, 1.2, -0.04]} />
    </>
  );
}

/** Eases lights, fog and materials toward the active theme, and drives the completion effect. */
function Atmosphere({ shared, theme, reducedMotion, lite }: { shared: SceneShared; theme: Theme; reducedMotion: boolean; lite: boolean }) {
  const hemi = useRef<THREE.HemisphereLight>(null);
  const sun = useRef<THREE.DirectionalLight>(null);
  const side = useRef<THREE.DirectionalLight>(null);
  const { scene } = useThree();
  const target = useMemo(() => new THREE.Color(), []);
  const fog = useMemo(() => new THREE.Fog(palettes[theme].bg, 24, 74), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { scene.fog = fog; return () => { scene.fog = null; }; }, [scene, fog]);
  useEffect(() => onComplete(() => { shared.completion.until = performance.now() + 4200; }), [shared]);
  useFrame(({ camera }, dt) => {
    const p = palettes[theme];
    const k = reducedMotion ? 1 : 1 - Math.exp(-dt * 5);
    shared.motion = reducedMotion ? 0 : 1;
    for (const tone of shared.tones) shared.materials[tone].color.lerp(target.set(p[tone]), k);
    shared.line.color.lerp(target.set(p.ink), k);
    shared.fill.color.lerp(target.set(p.sage), k);
    fog.color.lerp(target.set(p.bg), k);
    const dist = camera.position.length();
    fog.near = Math.max(18, dist - 8); fog.far = fog.near + Math.max(52, dist * 1.15);
    const goal = performance.now() < shared.completion.until ? 1 : 0;
    shared.completion.value += (goal - shared.completion.value) * k * 0.7;
    shared.fill.opacity = Math.min(1, shared.completion.value);
    if (hemi.current) { hemi.current.color.lerp(target.set(p.sky), k); hemi.current.groundColor.lerp(target.set(p.ground), k); hemi.current.intensity += (p.ambient - hemi.current.intensity) * k; }
    if (sun.current) sun.current.intensity += (p.sun - sun.current.intensity) * k;
    if (side.current) side.current.intensity += (p.fill - side.current.intensity) * k;
  });
  return (
    <>
      <hemisphereLight ref={hemi} args={[palettes[theme].sky, palettes[theme].ground, palettes[theme].ambient]} />
      <directionalLight ref={side} position={[16, 6, 14]} intensity={palettes[theme].fill} color="#cfd3d4" />
      <directionalLight ref={sun} position={[-14, 24, 12]} intensity={palettes[theme].sun} color="#fff6e8" castShadow={!lite}
        shadow-mapSize={[2048, 2048]} shadow-camera-left={-24} shadow-camera-right={24} shadow-camera-top={24} shadow-camera-bottom={-24} shadow-camera-far={70} shadow-bias={-0.0004} shadow-normalBias={0.03} shadow-radius={4} />
    </>
  );
}

/** Keeps the explore-mode HTML buttons attached to their objects. */
function LabelProjector({ active }: { active: boolean }) {
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera, size }) => {
    if (!active) return;
    camera.updateMatrixWorld();
    for (const [id, node] of labelNodes) {
      const [x, y, z] = stations[id];
      v.set(x, y + 5.1, z).project(camera);
      const behind = v.z > 1;
      const w = node.offsetWidth / 2 + 8;
      const px = Math.min(size.width - w, Math.max(w, (v.x * 0.5 + 0.5) * size.width));
      const py = Math.min(size.height - 190, Math.max(96, (-v.y * 0.5 + 0.5) * size.height));
      node.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`;
      node.style.visibility = behind ? 'hidden' : 'visible';
    }
  });
  return null;
}

/** With reduced motion we draw only when something changes. */
function DemandDriver({ deps }: { deps: unknown[] }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    invalidate();
    const timers = [60, 250].map((ms) => window.setTimeout(() => invalidate(), ms));
    const off = orbit.subscribe(() => invalidate());
    return () => { timers.forEach(clearTimeout); off(); };
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

function Ready({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => { if (!done.current) { done.current = true; requestAnimationFrame(onReady); } });
  return null;
}

export default function World({ view, framing, theme, reducedMotion, paused, lite, onSelect, onHover, onReady, onLost }: WorldProps) {
  const shared = useMemo(() => createShared(theme), []); // eslint-disable-line react-hooks/exhaustive-deps
  const interactive = view === 'home' || view === 'explore';
  return (
    <Canvas
      frameloop={paused ? 'never' : reducedMotion ? 'demand' : 'always'}
      dpr={[1, lite ? 1.4 : 1.8]}
      shadows={lite ? false : 'percentage'}
      camera={{ fov: 34, near: 0.5, far: 160, position: [8, 9, 30] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })}
    >
      <Atmosphere shared={shared} theme={theme} reducedMotion={reducedMotion} lite={lite} />
      <CameraRig view={view} framing={framing} reducedMotion={reducedMotion} />
      <Centre shared={shared} interactive={interactive} />
      {rooms.map(({ id }, i) => <Exhibit key={id} id={id} index={i} shared={shared} interactive={interactive} onSelect={onSelect} onHover={onHover} />)}
      <Debris shared={shared} count={lite ? 38 : 100} />
      <LabelProjector active={view === 'explore'} />
      {reducedMotion && <DemandDriver deps={[view, framing, theme]} />}
      <Ready onReady={onReady} />
    </Canvas>
  );
}
