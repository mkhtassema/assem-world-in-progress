import type { RoomId } from '../config/site';

export type Vec3 = [number, number, number];
export type ViewId = 'entry' | 'home' | 'explore' | RoomId;
/** Where the subject should sit on screen. */
export type Framing = 'center' | 'right' | 'left' | 'dim';

/** Position of each exhibit in the world. */
export const stations: Record<RoomId, Vec3> = {
  about: [-13, 0.4, 3],
  exploration: [-12, 0.2, -12],
  projects: [5, -1.2, -15],
  journey: [14.5, 0.6, -4],
  beyond: [8, 3.2, 13],
  connect: [-6, -2.2, 13],
};

/** Camera position and point of interest for every view. */
export function viewFor(view: ViewId): { position: Vec3; target: Vec3 } {
  if (view === 'entry') return { position: [2.2, 3.1, 10.5], target: [0, 2.1, 0] };
  if (view === 'home') return { position: [4.5, 5.2, 19], target: [0, 1.7, 0] };
  if (view === 'explore') return { position: [-9, 27, 38], target: [0, -0.5, 0] };
  const [x, y, z] = stations[view];
  // Stand just outside the ring and look back toward the centre.
  const len = Math.hypot(x, z) || 1;
  const dx = x / len, dz = z / len;
  return { position: [x + dx * 11 + dz * 2.5, y + 4.6, z + dz * 11 - dx * 2.5], target: [x, y + 1.7, z] };
}
