import { createContext, useContext, useEffect } from 'react';
import type { Framing, ViewId } from './layout';
import type { RoomId } from '../config/site';

export interface Stage { view: ViewId; framing: Framing }
export const StageContext = createContext<{ setStage: (s: Stage) => void; webgl: boolean; openEntry: () => void; hovered: RoomId | null }>({ setStage: () => {}, webgl: true, openEntry: () => {}, hovered: null });

/** Each page says where the camera should be. */
export function useStage(view: ViewId, framing: Framing) {
  const { setStage } = useContext(StageContext);
  useEffect(() => { setStage({ view, framing }); }, [view, framing, setStage]);
}
