// QR meramente ilustrativo (padrão determinístico), só para o protótipo.
export function QrIlustrativo({ semente = 7, className }: { semente?: number; className?: string }) {
  const n = 25;
  const celulas: [number, number][] = [];
  let s = semente;
  const finder = (x: number, y: number) =>
    [[0, 0], [n - 7, 0], [0, n - 7]].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      s = (s * 1103515245 + 12345) % 2147483648;
      if (!finder(x, y) && s % 100 < 46) celulas.push([x, y]);
    }
  return (
    <svg viewBox={`-2 -2 ${n + 4} ${n + 4}`} className={className} shapeRendering="crispEdges" aria-label="QR Code Pix ilustrativo">
      <rect x={-2} y={-2} width={n + 4} height={n + 4} fill="#fff" />
      {[[0, 0], [n - 7, 0], [0, n - 7]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={7} height={7} fill="#0B0710" />
          <rect x={x + 1} y={y + 1} width={5} height={5} fill="#fff" />
          <rect x={x + 2} y={y + 2} width={3} height={3} fill="#3B0142" />
        </g>
      ))}
      {celulas.map(([x, y]) => (
        <rect key={`${x}.${y}`} x={x} y={y} width={1} height={1} fill="#0B0710" />
      ))}
    </svg>
  );
}
