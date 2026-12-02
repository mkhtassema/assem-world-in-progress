type Listener = () => void;
const listeners = new Set<Listener>();
export function onComplete(l: Listener) { listeners.add(l); return () => { listeners.delete(l); }; }
export function completeWorld() { listeners.forEach((l) => l()); }
