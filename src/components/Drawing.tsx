/** Temporary cover art: isometric drawings with built and drafted parts. Replaced when a cover image is set. */
type Block = [x: number, y: number, z: number, w: number, d: number, h: number, built: boolean];
const iso = (x: number, y: number, z: number) => `${(300 + (x - y) * 26).toFixed(1)},${(250 + (x + y) * 15 - z * 30).toFixed(1)}`;
const scenes: Block[][] = [
  [[-3, -3, 0, 6, 6, 0.4, true], [-2, -2, 0.4, 2, 2, 3, true], [0.5, -1, 0.4, 2, 3, 1.4, true], [-2, -2, 3.4, 2, 2, 2.4, false], [0.5, -1, 1.8, 2, 3, 2, false]],
  [[-3, -3, 0, 6, 6, 0.4, true], [-2.5, 0, 0.4, 1, 1, 4.5, true], [1.5, 0, 0.4, 1, 1, 4.5, true], [-2.5, 0, 4.9, 5, 1, 0.6, true], [-0.6, -2.4, 0.4, 1.2, 1.2, 1.2, true], [-2.5, -2.5, 5.5, 5, 4, 1.2, false]],
  [[-3, -3, 0, 6, 6, 0.4, true], [-2.4, -1, 0.4, 1.2, 2.4, 0.8, true], [-1.2, -1, 0.4, 1.2, 2.4, 1.7, true], [0, -1, 0.4, 1.2, 2.4, 2.6, true], [1.2, -1, 0.4, 1.2, 2.4, 3.5, false], [2.4, -1, 0.4, 1.2, 2.4, 4.4, false]],
];
export function Drawing({ figure, label }: { figure: 0 | 1 | 2; label: string }) {
  return (
    <svg viewBox="0 0 600 400" role="img" aria-label={label} preserveAspectRatio="xMidYMid meet" className="drawing">
      <circle cx={[440, 150, 450][figure]} cy={[105, 120, 95][figure]} r={[54, 40, 66][figure]} className="d-sun" />
      {scenes[figure].map(([x, y, z, w, d, h, built], i) => {
        const X = x + w, Y = y + d, Z = z + h;
        const faces = [
          [iso(x, Y, z), iso(X, Y, z), iso(X, Y, Z), iso(x, Y, Z)],
          [iso(X, y, z), iso(X, Y, z), iso(X, Y, Z), iso(X, y, Z)],
          [iso(x, y, Z), iso(X, y, Z), iso(X, Y, Z), iso(x, Y, Z)],
        ];
        return <g key={i} className={built ? 'd-built' : 'd-draft'}>{faces.map((f, j) => <polygon key={j} points={f.join(' ')} className={`d-f${j}`} />)}</g>;
      })}
    </svg>
  );
}
