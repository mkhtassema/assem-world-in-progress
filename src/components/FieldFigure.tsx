import type { FieldId } from '../content/shared';
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** A small abstract construction for each area, drawn in code. */
export function FieldFigure({ id }: { id: FieldId }) {
  return (
    <g className="field-figure" key={id}>
      {id === 'technology' && range(25).map((i) => <rect key={i} x={-44 + (i % 5) * 19} y={-44 + Math.floor(i / 5) * 19} width="12" height="12" className={(i * 7) % 5 < 2 ? 'solid' : ''} />)}
      {id === 'systems' && <>{[[-40, -30], [0, -42], [42, -18], [-24, 10], [20, 16], [-42, 40], [8, 44], [44, 34]].map(([x, y], i, a) => <g key={i}><line x1={x} y1={y} x2={a[(i + 3) % 8][0]} y2={a[(i + 3) % 8][1]} /><circle cx={x} cy={y} r="4" className="solid" /></g>)}</>}
      {id === 'creative' && range(12).map((i) => <ellipse key={i} rx="48" ry="17" transform={`rotate(${i * 15})`} />)}
      {id === 'languages' && range(7).map((i) => <path key={i} d={`M-50 ${-36 + i * 12} C -25 ${-62 + i * 15}, 20 ${-8 + i * 7}, 50 ${-36 + i * 12}`} />)}
      {id === 'problems' && <><path d="M-48 48V-48H48V48H-30V-30H30V30H-12V-12H12V6" /><circle cx="12" cy="6" r="5" className="solid" /></>}
    </g>
  );
}
