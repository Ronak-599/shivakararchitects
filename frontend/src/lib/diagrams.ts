/* Per-project isometric "design evolution" diagrams (6 steps each).
   DG[projectId] = a => [step1Items, ..., step6Items]; falls back to massing(). */

interface DiagramItem {
  d: number;
  s: string;
}

type Pt = [number, number, number?];
type ColorTriplet = [string, string, string];

function dgApi() {
  let X0 = 1e9;
  let X1 = -1e9;
  let Y0 = 1e9;
  let Y1 = -1e9;
  const S = 10;

  const iso = (x: number, y: number, z = 0) => {
    const X = 100 + (x - y) * 0.866 * S;
    const Y = 100 + (x + y) * 0.5 * S - z * S;
    X0 = Math.min(X0, X);
    X1 = Math.max(X1, X);
    Y0 = Math.min(Y0, Y);
    Y1 = Math.max(Y1, Y);
    return `${X.toFixed(1)},${Y.toFixed(1)}`;
  };

  const pg = (pts: Pt[], f: string, e = '') =>
    `<polygon points="${pts.map(p => iso(p[0], p[1], p[2] ?? 0)).join(' ')}" fill="${f}" stroke="#222" stroke-width="1" stroke-linejoin="round" ${e}/>`;

  const C: Record<string, ColorTriplet> = {
    W: ['#fff', '#fff', '#fff'],
    G: ['#f0f0f0', '#e2e2e2', '#d0d0d0'],
    T: ['#b9e0e3', '#a9d8dc', '#7bbccd'],
    T2: ['#a8d8dc', '#a8d8dc', '#7bbccd'],
    GR: ['#bfe3b8', '#aedcab', '#8cc88a'],
    TG: ['#aedcab', '#a8d8dc', '#7bbccd'],
    TIM: ['#f1dcb0', '#e6c88f', '#d2b06f'],
    TH: ['#e6d5a3', '#d3bd80', '#b9a266'],
    GL: ['rgba(185,224,227,.45)', 'rgba(169,216,220,.4)', 'rgba(123,188,205,.4)'],
    BL: ['#bfe0ef', '#a9d3e8', '#8fc3df'],
    SUN: ['#f9e3a0', '#f2d27a', '#e6c05d'],
  };

  const it = (d: number, s: string): DiagramItem => ({ d, s });

  const box = (
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    c: ColorTriplet = C.W,
  ): DiagramItem =>
    it(
      (x0 + x1 + y0 + y1) * 5 + z0 * 0.01,
      pg([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], c[1]) +
        pg([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], c[2]) +
        pg([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], c[0]),
    );

  const gable = (
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    zr: number,
    c: ColorTriplet = C.TH,
    w: ColorTriplet = C.W,
  ): DiagramItem => {
    const ym = (y0 + y1) / 2;
    return it(
      (x0 + x1 + y0 + y1) * 5 + z0 * 0.01,
      pg([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], w[1]) +
        pg([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], w[2]) +
        pg([[x0, y0, z1], [x1, y0, z1], [x1, ym, zr], [x0, ym, zr]], c[0]) +
        pg([[x0, ym, zr], [x1, ym, zr], [x1, y1, z1], [x0, y1, z1]], c[1]) +
        pg([[x1, y0, z1], [x1, y1, z1], [x1, ym, zr]], c[2]),
    );
  };

  const patch = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    f = 'none',
    z = 0,
    dash = false,
  ): DiagramItem =>
    it(
      -1e6 + z,
      pg(
        [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]],
        f,
        dash ? 'stroke-dasharray="3 3" stroke="#999"' : '',
      ),
    );

  const site = (x0: number, y0: number, x1: number, y1: number) =>
    patch(x0, y0, x1, y1, 'none', 0, true);

  const cols = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    z0: number,
    z1: number,
    n = 3,
  ): DiagramItem => {
    let s = '';
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const xx = x0 + (x1 - x0) * t;
      for (const yy of [y0, y1]) {
        const a = iso(xx, yy, z0);
        const b = iso(xx, yy, z1);
        s += `<line x1="${a.split(',')[0]}" y1="${a.split(',')[1]}" x2="${b.split(',')[0]}" y2="${b.split(',')[1]}" stroke="#222" stroke-width="1"/>`;
      }
    }
    return it((x0 + x1 + y0 + y1) * 5 + z0 * 0.01 - 0.005, s);
  };

  const arrow = (a: [number, number, number], b: [number, number, number], col = '#1f9bbd') => {
    const [x1, y1] = iso(...a).split(',').map(Number);
    const [x2, y2] = iso(...b).split(',').map(Number);
    const an = Math.atan2(y2 - y1, x2 - x1);
    const hd = 5;
    const p = (k: number) =>
      `${(x2 - hd * Math.cos(an + k)).toFixed(1)},${(y2 - hd * Math.sin(an + k)).toFixed(1)}`;
    return it(
      1e6,
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="1.6"/><polygon points="${x2},${y2} ${p(0.45)} ${p(-0.45)}" fill="${col}"/>`,
    );
  };

  const text = (x: number, y: number, z: number, t: string, size = 20) => {
    const [a, b] = iso(x, y, z).split(',');
    return it(1e6, `<text x="${a}" y="${b}" font-size="${size}">${t}</text>`);
  };

  const tiers = (
    n: number,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    h0: number,
    dh: number,
    c: ColorTriplet,
    axis: 'x' | 'y' = 'x',
  ) => {
    const o: DiagramItem[] = [];
    for (let i = 0; i < n; i++) {
      const t0 = i / n;
      const t1 = (i + 1) / n;
      o.push(
        axis === 'x'
          ? box(x0 + (x1 - x0) * t0, y0, 0, x0 + (x1 - x0) * t1, y1, h0 - i * dh, c)
          : box(x0, y0 + (y1 - y0) * t0, 0, x1, y0 + (y1 - y0) * t1, h0 - i * dh, c),
      );
    }
    return o;
  };

  const draw = (items: (DiagramItem | DiagramItem[])[]) =>
    items
      .flat()
      .sort((a, b) => a.d - b.d)
      .map(i => i.s)
      .join('');

  const vb = () => {
    const p = 10;
    return `${(X0 - p).toFixed(0)} ${(Y0 - p).toFixed(0)} ${(X1 - X0 + 2 * p).toFixed(0)} ${(Y1 - Y0 + 2 * p).toFixed(0)}`;
  };

  return { C, box, gable, patch, site, cols, arrow, text, tiers, draw, vb };
}

type DgBuilder = (a: ReturnType<typeof dgApi>) => DiagramItem[][];
const DG: Record<string, DgBuilder> = {};

DG['raigad-residency'] = a => {
  const { C, box, site, arrow, patch, cols } = a;
  const S0 = site(-1, -1, 14, 9);
  const stilt = [cols(0.5, 1, 5.5, 6, 0, 1.1, 4), cols(7.5, 1, 12.5, 6, 0, 1.1, 4)];
  const tw = (c: ColorTriplet) => [box(0.5, 1, 1.1, 5.5, 6, 5.2, c), box(7.5, 1, 1.1, 12.5, 6, 5.2, c)];
  const cores = [box(2.5, 1, 1.1, 3.5, 6, 6.0, C.TIM), box(9.5, 1, 1.1, 10.5, 6, 6.0, C.TIM)];
  const frames = [
    box(0.3, 5.8, 1.2, 2.2, 6.3, 5.1, C.W),
    box(3.8, 5.8, 1.2, 5.7, 6.3, 5.1, C.W),
    box(7.3, 5.8, 1.2, 9.2, 6.3, 5.1, C.W),
    box(10.8, 5.8, 1.2, 12.7, 6.3, 5.1, C.W),
  ];
  return [
    [S0, patch(0, 0.5, 13, 6.5, '#fafafa')],
    [S0, patch(0.5, 1, 5.5, 6, '#e8e8e8'), patch(7.5, 1, 12.5, 6, '#e8e8e8'), arrow([5.8, 3.5, 0.4], [7.2, 3.5, 0.4])],
    [S0, ...stilt, ...tw(C.T), arrow([3, 3.5, 5.4], [3, 3.5, 6.8]), arrow([10, 3.5, 5.4], [10, 3.5, 6.8])],
    [S0, ...stilt, ...tw(C.T2), ...cores],
    [S0, ...stilt, ...tw(C.T2), ...cores, ...frames],
    [S0, patch(-1, 6.6, 14, 9, '#e9f5e5'), ...stilt, ...tw(C.T2), ...cores, ...frames, box(1, 7.2, 0, 1.8, 8, 1.2, C.GR), box(11.5, 7.2, 0, 12.3, 8, 1.2, C.GR)],
  ];
};

DG['prafula-shelke-villa'] = a => {
  const { C, box, gable, site, arrow, patch, cols } = a;
  const S0 = site(-1, -1, 13, 12);
  const court = patch(1, 5.5, 11, 11, '#f0ece3');
  const main = (roof: boolean) => gable(2, 1, 0, 10, 5, 2.8, 4.2, roof ? C.TH : C.T2, C.W);
  const portico = gable(4.2, 5, 0, 7.8, 7.2, 2.4, 3.4, C.TH, C.W);
  const fnt = box(5.3, 8.2, 0, 6.7, 9.6, 0.35, C.BL);
  return [
    [S0, court],
    [S0, court, box(2, 1, 0, 10, 5, 2.6, C.T), arrow([6, 3, 2.8], [6, 3, 4.3])],
    [S0, court, main(false), box(4.2, 5, 0, 7.8, 7.2, 2.4, C.T), arrow([6, 7.4, 1.2], [6, 5.4, 1.2])],
    [S0, court, main(true), portico, cols(4.4, 5.2, 7.6, 7.0, 0, 2.4, 2)],
    [S0, court, patch(3.5, 7.6, 8.5, 10.4, '#bfe3b8', 0.01), main(true), portico, cols(4.4, 5.2, 7.6, 7.0, 0, 2.4, 2), fnt],
    [S0, court, patch(3.5, 7.6, 8.5, 10.4, '#bfe3b8', 0.01), main(true), portico, cols(4.4, 5.2, 7.6, 7.0, 0, 2.4, 2), fnt, box(10, 2, 0, 11.4, 4.5, 0.5, C.TIM), box(0.6, 9.8, 0, 1.2, 10.4, 1.3, C.GR), box(10.8, 9.8, 0, 11.4, 10.4, 1.3, C.GR)],
  ];
};

DG['gade-complex'] = a => {
  const { C, box, site, arrow, patch } = a;
  const S0 = site(-1, -1, 13, 9);
  const plinth = box(0.5, 1, 0, 12, 6.5, 0.4, C.G);
  const retail = box(0.8, 1.2, 0.4, 11.7, 6.0, 1.9, C.GL);
  const upper = (c: ColorTriplet) => [box(0.8, 1.2, 1.9, 5.2, 6.0, 4.6, c), box(6.8, 1.2, 1.9, 11.7, 6.0, 4.6, c)];
  const core = box(5.2, 1.2, 0.4, 6.8, 6.0, 5.3, C.TIM);
  return [
    [S0, patch(0.5, 1, 12, 6.5, '#fafafa')],
    [S0, plinth, box(0.8, 1.2, 0.4, 11.7, 6.0, 1.9, C.T), arrow([6, 6.4, 1], [6, 5.4, 1])],
    [S0, plinth, retail, ...upper(C.T), arrow([6, 3.5, 4.8], [6, 3.5, 6.2])],
    [S0, plinth, retail, ...upper(C.T2), core],
    [S0, plinth, retail, ...upper(C.TIM), core, box(0.6, 5.8, 1.9, 2.6, 6.4, 4.7, C.W), box(7.4, 5.8, 1.9, 10.2, 6.4, 4.7, C.W)],
    [S0, patch(-1, 6.8, 13, 9, '#e9f5e5'), plinth, retail, ...upper(C.TIM), core, box(0.6, 5.8, 1.9, 2.6, 6.4, 4.7, C.W), box(7.4, 5.8, 1.9, 10.2, 6.4, 4.7, C.W)],
  ];
};

DG['harade-nalakar-complex'] = a => {
  const { C, box, site, arrow, patch, cols } = a;
  const S0 = site(-1, -1, 14, 9);
  const podium = box(0.5, 1, 0, 13, 6.5, 1.8, C.G);
  const apts = (c: ColorTriplet) => box(0.8, 1.2, 1.8, 12.7, 6.0, 4.4, c);
  const portals = [box(2.2, 1.0, 1.8, 4.6, 6.2, 5.4, C.BL), box(9.4, 1.0, 1.8, 11.4, 6.2, 5.4, C.BL)];
  return [
    [S0, patch(0.5, 1, 13, 6.5, '#fafafa')],
    [S0, podium, cols(0.8, 1.2, 12.7, 6.2, 0, 1.8, 6), arrow([6.5, 6.8, 0.8], [6.5, 5.6, 0.8])],
    [S0, podium, cols(0.8, 1.2, 12.7, 6.2, 0, 1.8, 6), apts(C.T)],
    [S0, podium, apts(C.T2), ...portals],
    [S0, podium, apts(C.T2), ...portals, box(5.4, 5.6, 1.8, 8.2, 6.4, 4.6, C.W), arrow([3.4, 3.5, 5.6], [3.4, 3.5, 6.8])],
    [S0, patch(-1, 6.8, 14, 9, '#e9f5e5'), podium, apts(C.T2), ...portals, box(5.4, 5.6, 1.8, 8.2, 6.4, 4.6, C.W), box(1.2, 7.2, 0, 2, 8, 1.1, C.GR)],
  ];
};

DG['vijay-karpe-complex'] = a => {
  const { C, box, site, arrow, patch } = a;
  const S0 = site(-1, -1, 13, 9);
  const base = box(0.5, 1, 0, 12, 6, 1.7, C.GL);
  const upper = (c: ColorTriplet) => box(0.5, 1, 1.7, 12, 6, 4.1, c);
  const fin = box(5.2, 1, 1.7, 6.8, 6.2, 4.6, C.TIM);
  const bals = [box(1.5, 5.8, 1.9, 4.0, 6.6, 3.9, C.W), box(8.5, 5.8, 1.9, 11.0, 6.6, 3.9, C.W)];
  return [
    [S0, patch(0.5, 1, 12, 6, '#fafafa')],
    [S0, box(0.5, 1, 0, 12, 6, 0.4, C.G), base],
    [S0, base, upper(C.T), arrow([6, 3.5, 4.3], [6, 3.5, 5.7])],
    [S0, base, upper(C.T2), fin],
    [S0, base, upper(C.TIM), fin, ...bals],
    [S0, patch(-1, 6.6, 13, 9, '#e9f5e5'), base, upper(C.TIM), fin, ...bals, box(1, 7.2, 0, 1.6, 7.8, 1.1, C.GR)],
  ];
};

DG['pawar-brothers-residence'] = a => {
  const { C, box, site, arrow, patch } = a;
  const S0 = site(-1, -1, 11, 10);
  const gf = (c: ColorTriplet) => box(1, 1.5, 0, 9.5, 6.5, 1.8, c);
  const ff = (c: ColorTriplet) => [box(1, 1.5, 1.8, 5.2, 5.8, 3.6, c), box(5.2, 1.5, 1.8, 9.5, 4.5, 3.6, c)];
  const perg = [box(5.0, 4.5, 3.5, 9.5, 6.5, 3.7, C.W), box(5.2, 4.5, 1.8, 9.5, 6.5, 2.0, C.TIM)];
  return [
    [S0, patch(1, 1.5, 9.5, 6.5, '#fafafa')],
    [S0, gf(C.T), arrow([5.2, 4, 2], [5.2, 4, 3.4])],
    [S0, gf(C.TIM), ...ff(C.T)],
    [S0, gf(C.TIM), ...ff(C.W), ...perg, arrow([7.2, 5.5, 4.6], [7.2, 5.5, 3.6], '#e0a63a')],
    [S0, gf(C.TIM), ...ff(C.W), ...perg, box(1.8, 1.2, 0, 3.0, 6.7, 4.1, C.G)],
    [S0, patch(0, 7, 10.5, 9, '#e9f5e5'), gf(C.TIM), ...ff(C.W), ...perg, box(1.8, 1.2, 0, 3.0, 6.7, 4.1, C.G), box(0.5, 7.4, 0, 1.2, 8.1, 1.2, C.GR)],
  ];
};

DG['vane-ramanna-bungalow'] = a => {
  const { C, box, site, arrow, patch } = a;
  const S0 = site(-1, -1, 11, 10);
  const main = (c: ColorTriplet) => [box(1, 1.5, 0, 9, 6, 1.8, c), box(4.5, 1.5, 1.8, 9, 5.5, 3.6, c)];
  const porch = box(4.2, 5.5, 1.6, 8.2, 7.6, 1.9, C.TIM);
  const frame = box(0.8, 1.5, 0, 4.2, 6.2, 3.8, C.G);
  return [
    [S0, patch(1, 1.5, 9, 7.6, '#fafafa')],
    [S0, ...main(C.T)],
    [S0, ...main(C.TIM), porch, box(7.8, 7.2, 0, 8.2, 7.6, 1.6, C.W), arrow([6.2, 6.5, 2], [6.2, 6.5, 3.2])],
    [S0, ...main(C.TIM), porch, box(7.8, 7.2, 0, 8.2, 7.6, 1.6, C.W), frame],
    [S0, ...main(C.TIM), porch, box(7.8, 7.2, 0, 8.2, 7.6, 1.6, C.W), frame, box(5.5, 1.5, 3.6, 7.6, 5.5, 4.2, C.W)],
    [S0, patch(0, 8, 10, 9.5, '#e9f5e5'), ...main(C.TIM), porch, box(7.8, 7.2, 0, 8.2, 7.6, 1.6, C.W), frame, box(5.5, 1.5, 3.6, 7.6, 5.5, 4.2, C.W)],
  ];
};

DG['kharat-bungalow'] = a => {
  const { C, box, site, arrow, patch } = a;
  const S0 = site(-1, -1, 11, 10);
  const gf = box(1, 1.5, 0, 9.5, 6.5, 1.8, C.TIM);
  const ff = box(4.8, 1.5, 1.8, 9.5, 5.2, 3.5, C.T2);
  const porch = box(1, 5.2, 1.7, 4.8, 7.4, 2.0, C.W);
  const perg = box(1, 1.5, 3.4, 9.5, 6.2, 3.65, C.W);
  return [
    [S0, patch(1, 1.5, 9.5, 7.4, '#fafafa')],
    [S0, gf, arrow([5, 4, 2], [5, 4, 3.2])],
    [S0, gf, ff, porch, box(1, 7.0, 0, 1.4, 7.4, 1.7, C.W)],
    [S0, gf, ff, porch, box(1, 7.0, 0, 1.4, 7.4, 1.7, C.W), perg],
    [S0, gf, ff, porch, box(1, 7.0, 0, 1.4, 7.4, 1.7, C.W), perg, arrow([3, 4, 4.8], [3, 4, 3.7], '#e0a63a')],
    [S0, patch(0, 7.8, 10.5, 9.4, '#e9f5e5'), gf, ff, porch, box(1, 7.0, 0, 1.4, 7.4, 1.7, C.W), perg, box(0.5, 8, 0, 1.2, 8.7, 1.2, C.GR)],
  ];
};

DG['angarkhe-residence'] = a => {
  const { C, box, site, arrow, patch } = a;
  const S0 = site(-1, -1, 11, 10);
  const body = (c: ColorTriplet) => [box(1, 1.5, 0, 9.5, 6, 1.8, c), box(1, 1.5, 1.8, 9.5, 5.6, 3.6, c)];
  const spine = box(4.4, 5.2, 0, 5.4, 6.2, 4.2, C.TH);
  const porch = box(1.2, 5.6, 1.7, 4.4, 7.2, 1.95, C.G);
  return [
    [S0, patch(1, 1.5, 9.5, 7.2, '#fafafa')],
    [S0, ...body(C.G), arrow([5, 4, 3.8], [5, 4, 5])],
    [S0, ...body(C.T), spine],
    [S0, ...body(C.T2), spine, porch, box(1.2, 5.6, 3.5, 4.4, 7.2, 3.75, C.W)],
    [S0, ...body(C.G), spine, porch, box(1.2, 5.6, 3.5, 4.4, 7.2, 3.75, C.W), box(5.4, 5.6, 1.8, 9.5, 6.2, 2.6, C.GL)],
    [S0, patch(0, 7.5, 10.5, 9.2, '#e9f5e5'), ...body(C.G), spine, porch, box(1.2, 5.6, 3.5, 4.4, 7.2, 3.75, C.W), box(5.4, 5.6, 1.8, 9.5, 6.2, 2.6, C.GL), box(0.5, 7.8, 0, 1.2, 8.5, 1.2, C.GR)],
  ];
};

DG['tanpure-complex'] = a => {
  const { C, box, site, arrow, patch } = a;
  const S0 = site(-1, -1, 14, 9);
  const shops = box(0.5, 1.5, 0, 13, 6, 1.6, C.GL);
  const res = (c: ColorTriplet) => box(0.5, 1.5, 1.6, 13, 6, 4.0, c);
  const wings = [box(0.3, 1.3, 1.6, 2.4, 6.3, 4.4, C.BL), box(11.1, 1.3, 1.6, 13.2, 6.3, 4.4, C.BL)];
  const perg = box(3.2, 1.5, 4.0, 10.3, 6.0, 4.7, C.SUN);
  return [
    [S0, patch(0.5, 1.5, 13, 6, '#fafafa')],
    [S0, shops, arrow([6.8, 6.5, 0.8], [6.8, 5.5, 0.8])],
    [S0, shops, res(C.T)],
    [S0, shops, res(C.W), ...wings],
    [S0, shops, res(C.W), ...wings, perg],
    [S0, patch(-1, 6.6, 14, 8.8, '#e9f5e5'), shops, res(C.W), ...wings, perg, box(1.2, 7.0, 0, 1.9, 7.7, 1.0, C.GR)],
  ];
};

DG['rahuri-boulevard-plaza'] = a => {
  const { C, box, site, arrow, patch, cols } = a;
  const S0 = site(-1, -1, 15, 9);
  const arc = box(0.5, 1.5, 0, 14, 6, 1.6, C.G);
  const res = (c: ColorTriplet) => box(0.5, 1.5, 1.6, 14, 5.8, 4.0, c);
  const towers = [box(5.0, 1.5, 0, 6.2, 6.2, 4.8, C.BL), box(10.8, 1.5, 0, 12.0, 6.2, 4.8, C.BL)];
  return [
    [S0, patch(0.5, 1.5, 14, 6, '#fafafa')],
    [S0, arc, cols(0.5, 1.5, 14, 6.2, 0, 1.6, 7)],
    [S0, arc, cols(0.5, 1.5, 14, 6.2, 0, 1.6, 7), res(C.T)],
    [S0, arc, res(C.TIM), ...towers],
    [S0, arc, res(C.TIM), ...towers, box(0.3, 5.6, 2.8, 2.8, 6.5, 4.2, C.W), arrow([5.6, 3.8, 5], [5.6, 3.8, 6.2])],
    [S0, patch(-1, 6.6, 15, 8.8, '#e9f5e5'), arc, res(C.TIM), ...towers, box(0.3, 5.6, 2.8, 2.8, 6.5, 4.2, C.W)],
  ];
};

DG['shelke-jr-residence'] = a => {
  const { C, box, site, arrow, patch } = a;
  const S0 = site(-1, -1, 11, 10);
  const wings = (c: ColorTriplet) => [box(1, 1.5, 0, 4.5, 6, 4.2, c), box(6, 1.5, 0, 9.5, 6, 4.2, c)];
  const tower = box(4.5, 1.5, 0, 6, 6.4, 5.2, C.BL);
  const bals = [box(1, 5.8, 1.4, 4.5, 6.5, 3.8, C.W), box(6, 5.8, 1.4, 9.5, 6.5, 3.8, C.W)];
  return [
    [S0, patch(1, 1.5, 9.5, 6, '#fafafa')],
    [S0, ...wings(C.G), arrow([5.2, 3.8, 0.5], [5.2, 3.8, 4.8])],
    [S0, ...wings(C.T), tower],
    [S0, ...wings(C.TIM), tower],
    [S0, ...wings(C.TIM), tower, ...bals],
    [S0, patch(0, 6.8, 10.5, 9, '#e9f5e5'), ...wings(C.TIM), tower, ...bals, box(0.6, 7.2, 0, 1.3, 7.9, 1.2, C.GR)],
  ];
};

DG['jali-courtyard-residence'] = a => {
  const { C, box, site, arrow, patch } = a;
  const S0 = site(-1, -1, 10, 10);
  const vol = (c: ColorTriplet) => box(1.5, 1.5, 0, 8.5, 6, 4.4, c);
  const jali = [box(2.5, 5.9, 1.2, 4.0, 6.3, 4.2, C.W), box(5.5, 5.9, 2.4, 7.0, 6.3, 4.2, C.W)];
  const green = [box(4.4, 5.9, 0.4, 5.0, 6.2, 4.0, C.GR)];
  return [
    [S0, patch(1.5, 1.5, 8.5, 6, '#fafafa')],
    [S0, vol(C.T), arrow([5, 3.8, 4.6], [5, 3.8, 6])],
    [S0, vol(C.TIM), box(5.5, 1.5, 4.4, 8.5, 5.5, 5.2, C.TIM)],
    [S0, vol(C.TIM), box(5.5, 1.5, 4.4, 8.5, 5.5, 5.2, C.TIM), ...jali, arrow([3.2, 7.4, 2.8], [3.2, 6.4, 2.8], '#e0a63a')],
    [S0, vol(C.TIM), box(5.5, 1.5, 4.4, 8.5, 5.5, 5.2, C.TIM), ...jali, ...green],
    [S0, patch(0.5, 6.6, 9.5, 8.8, '#e9f5e5'), vol(C.TIM), box(5.5, 1.5, 4.4, 8.5, 5.5, 5.2, C.TIM), ...jali, ...green],
  ];
};

DG['triplex-row-houses'] = a => {
  const { C, box, site, arrow, patch } = a;
  const S0 = site(-1, -1, 14, 9);
  const units = (c: ColorTriplet) => [0, 1, 2].map(i => box(0.8 + i * 4.2, 1.5, 0, 4.4 + i * 4.2, 6, 3.0, c));
  const piers = [box(4.4, 1.5, 0, 5.0, 6.3, 3.3, C.TH), box(8.6, 1.5, 0, 9.2, 6.3, 3.3, C.TH)];
  const bals = [0, 1, 2].map(i => box(1.2 + i * 4.2, 5.8, 1.4, 3.6 + i * 4.2, 6.8, 1.7, C.W));
  return [
    [S0, patch(0.8, 1.5, 13.4, 6, '#fafafa')],
    [S0, ...units(C.G), arrow([2.6, 3.8, 3.2], [6.8, 3.8, 3.2]), arrow([6.8, 3.8, 3.2], [11.0, 3.8, 3.2])],
    [S0, ...units(C.T)],
    [S0, ...units(C.T2), ...piers],
    [S0, ...units(C.G), ...piers, ...bals],
    [S0, patch(-1, 6.8, 14, 8.8, '#e9f5e5'), ...units(C.G), ...piers, ...bals],
  ];
};

export function dgRender(id: string): string {
  if (!DG[id]) return '';
  const a = dgApi();
  const steps = DG[id](a).map(s => a.draw([s]));
  const vb = a.vb();
  return steps
    .map((s, i) => `<svg viewBox="${vb}" role="img" aria-label="Design step ${i + 1}">${s}</svg>`)
    .join('');
}
