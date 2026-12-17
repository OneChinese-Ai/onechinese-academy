/**
 * Layered mountain ridges in the manner of an ink-wash painting, used as a quiet
 * backdrop on light sections. The ridges are generated from fixed seeds, so the
 * picture is identical on every build.
 */
function ridge(seed: number, base: number, amp: number, step: number): string {
  let s = seed;
  const rand = () => (s = (s * 16807) % 2147483647) / 2147483647;
  // alternate valley, peak, valley, …
  const pts: [number, number][] = [];
  for (let x = -step, i = 0; x <= 1600 + step * 2; x += step * (0.6 + rand() * 0.8), i++) {
    const peak = i % 2 === 1;
    pts.push([Math.round(x), Math.round(peak ? base - amp * (0.35 + 0.65 * rand()) : base - amp * 0.12 * rand())]);
  }
  // slopes leave the valleys gently and meet at a point, like a brushed peak
  let d = `M${pts[0][0]} 420L${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const dx = x1 - x0;
    const rising = i % 2 === 1;
    d += rising
      ? `C${Math.round(x0 + dx * 0.55)} ${y0} ${Math.round(x1 - dx * 0.18)} ${Math.round(y1 + (y0 - y1) * 0.3)} ${x1} ${y1}`
      : `C${Math.round(x0 + dx * 0.18)} ${Math.round(y0 + (y1 - y0) * 0.3)} ${Math.round(x1 - dx * 0.55)} ${y1} ${x1} ${y1}`;
  }
  return `${d}L${pts[pts.length - 1][0]} 420Z`;
}

const layers = [
  { d: ridge(11, 300, 250, 170), top: 0.12 },
  { d: ridge(47, 345, 190, 130), top: 0.16 },
  { d: ridge(83, 390, 120, 100), top: 0.2 },
];

export function InkMountains({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" aria-hidden className={className}>
      <defs>
        {layers.map((l, i) => (
          <linearGradient key={i} id={`ink-ridge-${i}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5b3f36" stopOpacity={l.top} />
            <stop offset="0.8" stopColor="#5b3f36" stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>
      {layers.map((l, i) => (
        <path key={i} d={l.d} fill={`url(#ink-ridge-${i})`} />
      ))}
    </svg>
  );
}
