/** Lets an HTML button ask a 3D exhibit to play its one-turn animation. */
type Listener = (room: string) => void;
const listeners = new Set<Listener>();

export const animateExhibit = (room: string) => listeners.forEach((l) => l(room));
export function onAnimateExhibit(listener: Listener) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
