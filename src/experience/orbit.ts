/** Free-exploration controls shared by pointer gestures and the on-screen buttons. */
const state = { theta: 0, phi: 0, zoom: 1, dragged: false };
const clampZoom = (z: number) => Math.min(1.35, Math.max(0.5, z));
const listeners = new Set<() => void>();
const changed = () => listeners.forEach((l) => l());

export const orbit = {
  state,
  subscribe(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; },
  rotate(delta: number) { state.theta += delta; changed(); },
  zoom(factor: number) { state.zoom = clampZoom(state.zoom * factor); changed(); },
  reset() { state.theta = 0; state.phi = 0; state.zoom = 1; changed(); },
  attach(el: HTMLElement) {
    const points = new Map<number, { x: number; y: number }>();
    let travelled = 0, pinch = 0;
    const distance = () => { const [a, b] = [...points.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
    const down = (e: PointerEvent) => {
      points.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (points.size === 1) { travelled = 0; state.dragged = false; }
      if (points.size === 2) pinch = distance();
    };
    const move = (e: PointerEvent) => {
      const last = points.get(e.pointerId); if (!last) return;
      const dx = e.clientX - last.x, dy = e.clientY - last.y;
      points.set(e.pointerId, { x: e.clientX, y: e.clientY });
      travelled += Math.abs(dx) + Math.abs(dy);
      if (travelled > 8) state.dragged = true; // a drag must not count as a click
      if (points.size === 2) {
        const next = distance(); if (next > 0 && pinch > 0) state.zoom = clampZoom(state.zoom * (pinch / next)); pinch = next;
      } else { state.theta -= dx * 0.005; state.phi = Math.min(0.5, Math.max(-0.7, state.phi - dy * 0.004)); }
      changed();
    };
    const up = (e: PointerEvent) => { points.delete(e.pointerId); };
    const wheel = (e: WheelEvent) => { e.preventDefault(); orbit.zoom(Math.exp(e.deltaY * 0.001)); };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    el.addEventListener('wheel', wheel, { passive: false });
    return () => {
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      el.removeEventListener('wheel', wheel);
    };
  },
};
