/* ---- isometric massing diagram (6 steps), varied per project ---- */
type ColorTriplet = [string, string, string];
type Pt = [number, number, number?];

export function massing(seedStr: string): string {
  let h = 0;
  for (const c of seedStr) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const r = (n: number, k: number) => (h >> (k * 3)) % n;
  const L = 6 + r(3, 0);
  const D = 4 + r(2, 1);
  const TW = 3 + r(2, 2);
  const TD = 2 + r(2, 3);
  const TH = 4 + r(4, 4);
  const ST = 2 + r(2, 5);
  const S = 9;

  const iso = (x: number, y: number, z = 0): [string, string] => [
    (100 + (x - y) * 0.866 * S).toFixed(1),
    (96 + (x + y) * 0.5 * S - z * S).toFixed(1),
  ];

  const pl = (pts: Pt[], f: string, extra = '') =>
    `<polygon points="${pts.map(p => iso(p[0], p[1], p[2] ?? 0)).join(' ')}" fill="${f}" stroke="#222" stroke-width="1" stroke-linejoin="round" ${extra}/>`;

  const W: ColorTriplet = ['#fff', '#fff', '#fff'];
  const G: ColorTriplet = ['#eee', '#ddd', '#cfcfcf'];
  const T: ColorTriplet = ['#b9e0e3', '#a9d8dc', '#7bbccd'];
  const T2: ColorTriplet = ['#a8d8dc', '#a8d8dc', '#7bbccd'];

  const box = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, c: ColorTriplet = W) =>
    pl([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], c[1]) +
    pl([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], c[2]) +
    pl([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], c[0]);

  const arrow = (a: [number, number, number], b: [number, number, number]) => {
    const [x1, y1] = iso(...a).map(Number);
    const [x2, y2] = iso(...b).map(Number);
    const an = Math.atan2(y2 - y1, x2 - x1);
    const hd = 5;
    const p = (k: number) =>
      `${(x2 - hd * Math.cos(an + k)).toFixed(1)},${(y2 - hd * Math.sin(an + k)).toFixed(1)}`;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1f9bbd" stroke-width="1.6"/><polygon points="${x2},${y2} ${p(0.45)} ${p(-0.45)}" fill="#1f9bbd"/>`;
  };

  const site = `<polyline points="${[[L + 1, -1, 0], [L + 1, D + 1.5, 0]].map(p => iso(p[0], p[1], p[2])).join(' ')}" fill="none" stroke="#222" stroke-width="1"/><polyline points="${[[L + 1, D + 1.5, 0], [L - 3, D + 3.5, 0]].map(p => iso(p[0], p[1], p[2])).join(' ')}" fill="none" stroke="#999" stroke-dasharray="3 3"/>`;
  const tri = `<polygon points="${[[L - 1, D + 1, 0], [L + 1, D + 1, 0], [L + 1, D - 1.2, 0]].map(p => iso(p[0], p[1], p[2])).join(' ')}" fill="#aedcab" stroke="#222" stroke-width="1"/>`;
  const base = (c: ColorTriplet = W) => box(0, 0, 0, L, D, 1, c);
  const tx = L - TW - 1;
  const ty = 0.5;
  const tower = (hh: number, c: ColorTriplet) => box(tx, ty, 1, tx + TW, ty + TD + 1, hh + 1, c);
  const core = (hh: number) => box(tx + TW, ty, 1, tx + TW + 1, ty + TD + 1, hh + 2, T);
  const steps = (hh: number) => {
    let o = '';
    for (let i = 0; i < ST + 1; i++) {
      o += box(tx - ST + i, ty, 1, tx + TW, ty + TD + 1, 1 + (hh * (i + 1)) / (ST + 1), T2);
    }
    return o;
  };

  const cells = [
    base() + box(L - 2, D, 0, L, D + 1.5, 0.6),
    box(0, 0, 0, L - 3, D, 1) +
      box(L - 3, 0, 0, L - 2.2, D, 1) +
      arrow([L - 1, 1, 1.5], [L + 1, -0.5, 3]) +
      box(L, D + 2, 0, L + 3, D + 4.5, 1.2, G) +
      arrow([L - 2, D + 1, 0], [L + 0.5, D + 2.2, 0]) +
      `<text x="${iso(0, D + 3, 0)[0]}" y="${iso(0, D + 3, 0)[1]}" font-size="22">✂</text>`,
    base() + tower(TH, T) + arrow([tx + TW / 2, ty + TD / 2, TH + 1], [tx + TW / 2, ty + TD / 2, TH + 3]),
    base() + tower(TH, T2) + core(TH),
    base() + steps(TH) + core(TH) + tri + arrow([tx - ST - 1, ty + 1, 3], [tx - ST + 0.6, ty + 1, 2.2]),
    base() + steps(TH) + core(TH) + tri,
  ];

  return cells
    .map((c, i) => `<svg viewBox="0 0 200 190" role="img" aria-label="Massing step ${i + 1}">${site}${c}</svg>`)
    .join('');
}
