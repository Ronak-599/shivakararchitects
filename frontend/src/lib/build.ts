/* "Your Dream, Our Plan" scroll animation. Call after the section is in the DOM; returns a cleanup. */
export function mountBuild(): () => void {
  const $ = (id: string) => document.getElementById(id);
  const sec = $('build');
  const scene = $('bscene');
  const logo = $('bLogo');
  const cap = $('bCap');
  const num = $('bNum');
  const steps = $('bSteps');
  const items = Array.from(document.querySelectorAll<HTMLLIElement>('#bSteps li'));

  if (!sec || !scene || !cap || !num || !steps || !items.length) return () => {};

  const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const seg = (p: number, a: number, b: number) => ease(clamp((p - a) / (b - a)));
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  /* Stage 1 and stage 5 show the same logo render. It is one persistent <image>, in the same
     coordinate space as the drawings, so every stage lines up with it. */
  const PLACE = 'translate(500 545) scale(.92) translate(-768 -657)';
  const BOX = {
    light: { href: '/mark-light.png', x: '300', y: '95', width: '900', height: '567' },
    dark: { href: '/mark.png', x: '300', y: '95', width: '900', height: '567' },
  } as const;

  const photo = document.createElementNS('http://www.w3.org/2000/svg', 'image');
  photo.setAttribute('transform', PLACE);
  photo.setAttribute('preserveAspectRatio', 'none');
  scene.parentNode?.appendChild(photo);
  if (logo) logo.style.display = 'none';

  let theme: 'light' | 'dark' | '' = '';
  function setPhoto() {
    const t = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    if (t === theme) return;
    theme = t;
    Object.entries(BOX[t]).forEach(([k, v]) => photo.setAttribute(k, v));
  }

  /* ---------- drawing: the outlines of the logo building ---------- */
  const RING =
    'M474 377 C 505 220 635 108 783 108 C 950 108 1087 245 1087 412 C 1087 480 1068 540 1036 588';
  const OUTLINE = [
    'M300 657H1195',
    'M425 412 L933 192 L953 285 L953 650 L826 650',
    'M425 412 L520 470 L675 524 L737 548 L826 574 L826 650',
    'M560 408 L924 297 L924 530 Z',
    'M425 412 L560 408',
    'M372 655 L700 527 L737 548 L405 655',
    'M737 548 L826 574',
    ...[0, 1, 2, 3, 4, 5].map(i => `M${954 + i * 12.5} 650V${287 + i * 11}h8V650`),
  ];
  const DETAIL = [
    ...[675, 710, 796, 864].map(
      (x, i) => `M${x} ${[374, 364, 338, 317][i]}V${[444, 458, 490, 514][i]}`,
    ),
    ...[515, 562, 640, 684, 730].map((x, i) => `M${x} ${[612, 594, 577, 564, 550][i]}V648`),
    'M759 395a38 14 0 1 0 76 0a38 14 0 1 0 -76 0',
    'M640 632H780M660 632v-20M700 632v-20M740 632v-20',
    'M800 470H880V500H800Z',
  ];
  const stroke = (d: string, t: number, a: string) =>
    t <= 0
      ? ''
      : `<path d="${d}" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - t}" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;

  function drawing(p: number, INK: string, ACC: string) {
    const sketch = seg(p, 0.04, 0.115);
    const plan = seg(p, 0.17, 0.265);
    const fade = 1 - seg(p, 0.5, 0.66);
    if (sketch <= 0 || fade <= 0) return '';
    let o = '';

    if (plan > 0) {
      let g = '';
      for (let x = 240; x <= 1300; x += 53) g += `M${x} 70V660`;
      for (let y = 88; y <= 660; y += 52) g += `M230 ${y}H1310`;
      o += `<path d="${g}" stroke="${ACC}" stroke-width="1" fill="none" opacity="${0.16 * plan * (1 - seg(p, 0.34, 0.48))}"/>`;
    }

    o += stroke(RING, sketch, `stroke="${ACC}" stroke-width="3"`);
    OUTLINE.forEach((d, i) => {
      o += stroke(d, clamp(sketch * 2.2 - i * 0.09), `stroke="${INK}" stroke-width="2.6"`);
    });
    DETAIL.forEach(d => {
      o += stroke(d, plan, `stroke="${INK}" stroke-width="1.3" opacity=".7"`);
    });

    const lab = plan * (1 - seg(p, 0.32, 0.4));
    if (lab > 0) {
      const text = (x: number, y: number, t: string, a = 'middle') =>
        `<text x="${x}" y="${y}" font-size="17" letter-spacing="2" font-weight="600" fill="${INK}" text-anchor="${a}">${t}</text>`;
      o +=
        `<g transform="translate(0 42)" opacity="${lab}"><path d="M400 632H1012M400 622v20M1012 622v20M1250 178V615M1240 178h20M1240 615h20M778 70v22M768 92h20" stroke="${ACC}" stroke-width="2" fill="none"/>` +
        `<path d="M720 330H620M700 580H520M985 330H1110" stroke="${INK}" stroke-width="1" fill="none"/>` +
        text(706, 658, '3D ELEVATION · WIDTH') +
        text(1238, 205, 'CONSTRUCTION', 'end') +
        text(612, 326, 'COMMERCIAL', 'end') +
        text(512, 576, 'RESIDENTIAL', 'end') +
        text(1118, 326, 'FACADE', 'start') +
        text(1118, 348, 'TREATMENT', 'start') +
        text(900, 100, 'GEOMETRY', 'start') +
        '</g>';
    }
    return `<g transform="${PLACE}" opacity="${fade}">${o}</g>`;
  }

  function site(p: number, INK: string, ACC: string) {
    const t = seg(p, 0.34, 0.43) * (1 - seg(p, 0.68, 0.78));
    if (t <= 0) return '';
    let d = '';
    for (let x = 962; x <= 1070; x += 36) d += `M${x} 615V230`;
    for (let y = 615; y >= 230; y -= 55) d += `M962 ${y}H1070`;
    for (let y = 615; y > 230; y -= 55) d += `M962 ${y}L998 ${y - 55}M1034 ${y}L1070 ${y - 55}`;
    let c = 'M1180 615V90M1208 615V90';
    for (let y = 615; y > 90; y -= 40) c += `M1180 ${y}L1208 ${y - 40}`;
    c += 'M620 90H1280M620 90L1194 40L1280 90M1194 40V90';
    const hx = lerp(690, 860, seg(p, 0.4, 0.62));
    const hy = lerp(330, 160, seg(p, 0.4, 0.62));
    return (
      `<g transform="${PLACE} translate(0 42)" opacity="${t}"><path d="${d}" stroke="${INK}" stroke-width="1.5" fill="none" opacity=".45"/><path d="${c}" stroke="${ACC}" stroke-width="3" fill="none"/>` +
      `<path d="M${hx} 90V${hy}" stroke="${INK}" stroke-width="2"/><rect x="${hx - 45}" y="${hy}" width="90" height="12" fill="${ACC}"/></g>`
    );
  }

  function logoBuilding(p: number) {
    const slab = seg(p, 0.62, 0.75);
    const fin = seg(p, 0.7, 0.8);
    const glass = seg(p, 0.75, 0.84);
    const ring = seg(p, 0.8, 0.89);
    const lit = seg(p, 0.89, 0.96);
    if (slab <= 0) return '';

    const pg = (pts: string, a: string) => `<polygon points="${pts}" ${a}/>`;
    const rise = (t: number, body: string) =>
      t <= 0 ? '' : `<g opacity="${t}" transform="translate(0 ${(1 - t) * 60})">${body}</g>`;
    const glow = (d: string, t: number, w = 4) =>
      t <= 0
        ? ''
        : `<path d="${d}" fill="none" stroke="#ffd9a0" stroke-width="${w * 2.4}" opacity="${0.3 * t}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff1d6" stroke-width="${w}" opacity="${t}" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - t}"/>`;

    const UP = '560,408 924,297 924,530';
    const LO = '405,650 737,548 826,574 826,650';
    const EDGE = 'stroke="#b9b0a7" stroke-width="1.5" stroke-linejoin="round"';

    let o = '<g transform="translate(500 545) scale(.92) translate(-768 -657)">';
    o += `<defs><linearGradient id="cu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#efe9e4"/><stop offset="1" stop-color="#cfc5bc"/></linearGradient>
    <linearGradient id="rm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0d8"/><stop offset="1" stop-color="#a8855f"/></linearGradient>
    <linearGradient id="au" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f664b"/><stop offset=".5" stop-color="#b5c7b0"/><stop offset="1" stop-color="#6c8567"/></linearGradient>
    <clipPath id="cUp"><polygon points="${UP}"/></clipPath><clipPath id="cLo"><polygon points="${LO}"/></clipPath></defs>`;

    if (ring > 0)
      o += `<path d="${RING}" fill="none" stroke="#5b7457" stroke-width="9" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1 - ring}"/>`;
    o += `<rect x="300" y="655" width="${895 * slab}" height="4" fill="#5c625d"/>`;
    o += `<g opacity="${slab}">` + pg(UP, 'fill="#2a302d"') + pg(LO, 'fill="#2a302d"') + '</g>';

    if (glass > 0) {
      const warm = 0.35 + 0.65 * lit;
      let u = `<rect x="540" y="290" width="400" height="250" fill="url(#rm)" opacity="${warm}"/><rect x="560" y="370" width="115" height="90" fill="#6d805f"/>`;
      u += `<rect x="676" y="385" width="76" height="90" fill="#b9824c"/>`;
      for (const y of [405, 428, 451]) u += `<path d="M678 ${y}H750" stroke="#ffe0ab" stroke-width="3"/>`;
      for (const x of [820, 845, 870])
        u += `<path d="M${x} 335 l52 34" stroke="#fffaf0" stroke-width="4" opacity="${lit}"/>`;
      u += `<ellipse cx="797" cy="396" rx="38" ry="13" fill="none" stroke="#8a6a46" stroke-width="5"/><path d="M797 345v38" stroke="#4a4a46" stroke-width="2"/>`;
      u += `<rect x="800" y="470" width="80" height="30" fill="#56585a"/><rect x="822" y="455" width="24" height="15" fill="#34373b"/><circle cx="900" cy="470" r="13" fill="#5b7457"/><rect x="893" y="482" width="14" height="16" fill="#34373b"/>`;
      for (const x of [675, 710, 796, 864]) u += `<path d="M${x} 285V540" stroke="#202422" stroke-width="4"/>`;

      let l = `<rect x="400" y="540" width="430" height="112" fill="url(#rm)" opacity="${warm}"/><rect x="488" y="590" width="24" height="60" fill="#6d805f"/>`;
      for (const x of [704, 724, 744, 760])
        l += `<path d="M${x} 550V582" stroke="#4a4a46" stroke-width="2"/><circle cx="${x}" cy="585" r="6" fill="#c98a52"/>`;
      l += `<g fill="#3f4245"><rect x="648" y="618" width="128" height="8"/><rect x="640" y="602" width="22" height="34" rx="6"/><rect x="684" y="602" width="22" height="22" rx="6"/><rect x="722" y="602" width="22" height="22" rx="6"/><rect x="764" y="602" width="22" height="34" rx="6"/><rect x="700" y="626" width="8" height="24"/></g>`;
      for (const x of [515, 562, 640, 684, 730, 790])
        l += `<path d="M${x} 540V650" stroke="#202422" stroke-width="3.5"/>`;

      o += `<g opacity="${glass}"><g clip-path="url(#cUp)">${u}</g><g clip-path="url(#cLo)">${l}</g></g>`;
    }

    for (let i = 0; i < 6; i++) {
      const t = clamp(fin * 1.8 - i * 0.16);
      const x = 954 + i * 12.5;
      const top = 287 + i * 11;
      const h = (650 - top) * t;
      if (t > 0) o += `<rect x="${x}" y="${650 - h}" width="9" height="${h}" fill="url(#au)"/>`;
    }

    o += rise(clamp(slab * 1.6 - 0.6), pg('372,655 700,527 737,548 405,655', `fill="url(#cu)" ${EDGE}`));
    o += rise(
      clamp(slab * 1.6 - 0.3),
      pg(
        '425,412 560,408 924,530 953,545 953,650 826,650 826,574 737,548 675,524 520,470',
        `fill="url(#cu)" ${EDGE}`,
      ),
    );
    o += rise(
      clamp(slab * 1.6),
      pg('425,412 933,192 953,285 953,650 924,650 924,297 560,408', `fill="url(#cu)" ${EDGE}`),
    );

    const g = Math.max(glass * 0.6, lit);
    o += glow('M566 404 L920 294', g);
    return o + '</g>';
  }

  function render() {
    if (!sec || !scene || !steps || !num || !cap) return;
    const r = sec.getBoundingClientRect();
    if (r.bottom < -50 || r.top > window.innerHeight + 50) return;

    const mid = window.innerHeight * 0.5;
    const A = [0, 0.12, 0.27, 0.52, 0.9];
    const n = items.length;
    const cs = items.map(li => {
      const q = li.getBoundingClientRect();
      return q.top + q.height / 2;
    });

    let on = 0;
    cs.forEach((c, i) => {
      if (c <= mid) on = i;
    });

    let p = 0;
    if (cs[0] <= mid) {
      p =
        on >= n - 1
          ? lerp(A[n - 1], 1, clamp((mid - cs[n - 1]) / (window.innerHeight * 0.35)))
          : lerp(A[on], A[on + 1], clamp((mid - cs[on]) / (cs[on + 1] - cs[on])));
    }

    const css = getComputedStyle(document.documentElement);
    const INK = css.getPropertyValue('--fg').trim() || '#111';
    const ACC = css.getPropertyValue('--acc').trim() || '#52704c';
    setPhoto();

    const intro = 1 - seg(p, 0.02, 0.07);
    const done = seg(p, 0.74, 0.89);
    photo.setAttribute('opacity', String(Math.max(intro, done)));

    let o = drawing(p, INK, ACC);
    const keep = 1 - seg(p, 0.78, 0.89);
    if (p > 0.34 && keep > 0) {
      const model = logoBuilding(0.62 + clamp((p - 0.34) / 0.36) * 0.34);
      o += `<g opacity="${keep}">${model}</g>`;
    }
    o += site(p, INK, ACC);
    scene.innerHTML = o;

    items.forEach((li, i) => {
      li.classList.toggle('on', i === on);
      li.classList.toggle('done', i < on);
    });

    const sr = steps.getBoundingClientRect();
    steps.style.setProperty('--fill', `${clamp(mid - sr.top, 0, sr.height)}px`);
    num.textContent = items[on].dataset.n || '01';
    cap.textContent = `STAGE ${items[on].dataset.n || ''} · ${items[on].dataset.name || ''}`;
  }

  let raf = 0;
  const loop = () => {
    render();
    raf = requestAnimationFrame(loop);
  };
  loop();

  return () => {
    cancelAnimationFrame(raf);
    photo.remove();
  };
}
