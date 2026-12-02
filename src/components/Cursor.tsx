import { useEffect, useRef } from 'react';
import s from './Cursor.module.css';

/** A ring that trails the pointer on desktop. The system cursor stays visible. */
export function Cursor({ label }: { label: string | null }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let x = -100, y = -100, cx = x, cy = y, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      el.dataset.over = String(!!(e.target as Element).closest?.('a, button'));
      el.dataset.on = 'true';
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => { el.dataset.on = 'false'; };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', leave); };
  }, []);
  return <div ref={ref} className={s.cursor} aria-hidden="true" data-label={label ? 'true' : 'false'}><i />{label && <span>{label}</span>}</div>;
}
