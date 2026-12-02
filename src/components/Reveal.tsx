import { useEffect, useRef, useState, type ReactNode } from 'react';
/** The exhibit "unveils" as it scrolls into view. Used for project frames only. */
export function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { rootMargin: '0px 0px -10% 0px' });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`unveil ${shown ? 'is-shown' : ''}`}>{children}</div>;
}
