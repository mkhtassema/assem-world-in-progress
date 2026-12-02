import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { viewFor, type Framing, type ViewId } from './layout';
import { orbit } from './orbit';

/**
 * One camera for the whole site. Changing route changes the target view and the
 * camera flies there. In explore mode the visitor's drag and pinch are added on top.
 */
export function CameraRig({ view, framing, reducedMotion }: { view: ViewId; framing: Framing; reducedMotion: boolean }) {
  const { camera, size, gl, invalidate } = useThree();
  const look = useRef(new THREE.Vector3(...viewFor(view).target));
  const offset = useRef(new THREE.Vector2());
  const started = useRef(false);
  const pointer = useRef(new THREE.Vector2());
  const tmp = useRef({ pos: new THREE.Vector3(), tgt: new THREE.Vector3(), rel: new THREE.Vector3(), sph: new THREE.Spherical() });

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') pointer.current.set(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => { invalidate(); }, [view, framing, size, invalidate]);
  useEffect(() => (view === 'explore' ? orbit.attach(gl.domElement) : undefined), [view, gl]);

  useFrame((_, dt) => {
    const { pos, tgt, rel, sph } = tmp.current;
    const v = viewFor(view);
    pos.set(...v.position); tgt.set(...v.target);
    const aspect = size.width / size.height;
    const portrait = aspect < 0.9;
    // Pull back on narrow screens so that each subject still fits.
    // Explore has to show the whole ring, so it retreats further than a single-exhibit view.
    const fit = aspect >= 1.25 ? 1 : view === 'explore' ? Math.min(2.4, Math.pow(1.25 / aspect, 0.86)) : Math.min(1.85, Math.pow(1.25 / aspect, 0.62));
    rel.subVectors(pos, tgt).multiplyScalar(fit);
    sph.setFromVector3(rel);
    if (view === 'explore') {
      sph.theta += orbit.state.theta;
      sph.phi = THREE.MathUtils.clamp(sph.phi + orbit.state.phi, 0.35, 1.55);
      sph.radius *= orbit.state.zoom;
    } else if (!reducedMotion) {
      sph.theta -= pointer.current.x * 0.12;
      sph.phi = THREE.MathUtils.clamp(sph.phi - pointer.current.y * 0.07, 0.3, 1.6);
    }
    pos.setFromSpherical(sph).add(tgt);

    // Shift the picture, not the camera, to leave room for text.
    let ox = 0, oy = 0;
    if (framing === 'right') { if (portrait) oy = 0.2; else ox = -0.22; }
    if (framing === 'left') { if (portrait) oy = 0.2; else ox = 0.22; }
    if (framing === 'center' && view === 'home') oy = portrait ? 0.02 : -0.04;
    if (view === 'entry') oy = portrait ? 0.08 : 0.07;

    const snap = !started.current || reducedMotion;
    const k = snap ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * (view === 'explore' ? 5 : 2.6));
    camera.position.lerp(pos, k);
    look.current.lerp(tgt, k);
    camera.lookAt(look.current);
    offset.current.x += (ox - offset.current.x) * k;
    offset.current.y += (oy - offset.current.y) * k;
    (camera as THREE.PerspectiveCamera).setViewOffset(size.width, size.height, offset.current.x * size.width, offset.current.y * size.height, size.width, size.height);
    started.current = true;
  }, -1);
  return null;
}
