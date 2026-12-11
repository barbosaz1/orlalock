  const NS = 'http://www.w3.org/2000/svg';
  const add = (id, s) => { const g = document.getElementById(id); if (g) g.innerHTML = s; };
  let rnd = 11; const rand = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
  const free = new Set([1, 3, 4, 6, 9, 10, 11]);
  function door(x, y, w, hgt, n, led, small) {
    const s = small ? .8 : 1;
    let o = `<rect x="${x - 1.5}" y="${y - 1.5}" width="${w + 3}" height="${hgt + 3}" rx="2" fill="#5B656D"/>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${hgt}" rx="1.5" fill="url(#doorG)"/>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${hgt}" fill="#fff" filter="url(#brushH)" opacity=".3"/>` +
      `<path d="M${x} ${y + hgt} V${y} H${x + w}" fill="none" stroke="#fff" stroke-width="1"/>` +
      `<path d="M${x + w} ${y} V${y + hgt} H${x}" fill="none" stroke="#7E8A93" stroke-width="1"/>`;
    if (n) o += `<text x="${x + 6.6}" y="${y + 14.6}" font-family="JetBrains Mono, monospace" font-size="8" fill="#fff">${n}</text><text x="${x + 6}" y="${y + 14}" font-family="JetBrains Mono, monospace" font-size="8" fill="#66727C">${n}</text>`;
    for (let k = 0; k < 4; k++) o += `<rect x="${x + 7 + k * 10 * s}" y="${y + 22}" width="${7 * s}" height="2" rx="1" fill="#66717A"/><rect x="${x + 7 + k * 10 * s}" y="${y + 24.2}" width="${7 * s}" height=".7" fill="#fff" opacity=".7"/>`;
    o += `<rect x="${x + 6}" y="${y + 44}" width="7" height="28" rx="3.5" fill="#66717A"/><rect x="${x + 7}" y="${y + 45}" width="5" height="26" rx="2.5" fill="url(#metalV)"/>` +
      `<rect x="${x + w - 24}" y="${y + 42}" width="17" height="24" rx="3" fill="url(#padG)"/><rect x="${x + w - 23.5}" y="${y + 42.5}" width="16" height="6" rx="2" fill="#fff" opacity=".1"/>` +
      `<path d="M${x + w - 17} ${y + 51} a4 4 0 0 1 0 7 M${x + w - 14} ${y + 49} a7 7 0 0 1 0 11" fill="none" stroke="#CFE6F5" stroke-width=".9" opacity=".8"/>` +
      `<circle cx="${x + w - 15.5}" cy="${y + 74}" r="2.1" fill="${led}" filter="url(#glow)"/>`;
    if (!small) {
      o += `<rect x="${x + w - 26}" y="${y + 84}" width="20" height="20" fill="#fff"/>`;
      for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) { const f = (a < 2 && b < 2) || (a > 3 && b < 2) || (a < 2 && b > 3); if (f || rand() > .5) o += `<rect x="${x + w - 24.5 + a * 2.85}" y="${y + 85.5 + b * 2.85}" width="2.85" height="2.85" fill="#111"/>`; }
    }
    for (const [cx, cy] of [[x + 3, y + 3], [x + w - 3, y + 3], [x + 3, y + hgt - 3], [x + w - 3, y + hgt - 3]]) o += `<circle cx="${cx}" cy="${cy}" r="1.1" fill="#A7B0B8" stroke="#78838C" stroke-width=".4"/>`;
    return o;
  }
  let h = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const i = r * 4 + c; h += door(72 + c * 60, 126 + r * 118, 54, 110, String(i + 1).padStart(2, '0'), free.has(i) ? '#3DDC84' : '#FF5A1F'); }
  add('doors', h);
  h = ''; for (let k = 0; k < 24; k++) h += `<rect x="${74 + k * 9.6}" y="482" width="6" height="16" rx="1.5" fill="#6A757E"/><rect x="${74 + k * 9.6}" y="498.2" width="6" height=".7" fill="#fff" opacity=".6"/>`; add('kick', h);
  h = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = 331 + c * 16.5, y = 316 + r * 18; h += `<rect x="${x}" y="${y}" width="14" height="14" rx="2.5" fill="url(#keyG)"/><rect x="${x + .5}" y="${y + .5}" width="13" height="3" rx="1.5" fill="#fff" opacity=".14"/><text x="${x + 7}" y="${y + 10}" text-anchor="middle" font-family="Inter, Arial" font-size="6.5" fill="#C9D3DA">${'123456789*0#'[r * 3 + c]}</text>`; } add('keys', h);
  h = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) h += `<circle cx="${335 + c * 5}" cy="${472 + r * 5}" r="1.2"/>`; add('grille', h);
  const grid = (id, A, B, C, D, nu, nv) => { let s = ''; const L = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    for (let i = 1; i < nu; i++) { const a = L(A, B, i / nu), b = L(D, C, i / nu); s += `<path d="M${a} L${b}"/>`; }
    for (let j = 1; j < nv; j++) { const a = L(A, D, j / nv), b = L(B, C, j / nv); s += `<path d="M${a} L${b}"/>`; } add(id, s); };
  grid('cells', [70, 91], [388, 91], [452, 46], [150, 46], 10, 4);
  grid('xcells', [122, 149], [418, 149], [512, 90], [222, 90], 10, 4);
  h = ''; for (let k = 0; k < 4; k++) h += `<rect x="${47 + k * 26}" y="96" width="20" height="3" rx="1.5" fill="#66717A"/><rect x="${47 + k * 26}" y="99.5" width="20" height="1" fill="#fff" opacity=".7"/>`; add('dvents', h);
  h = ''; const M = 21, q = 72 / M; rnd = 5;
  const finder = (a, b) => a < 7 && b < 7 && (a === 0 || a === 6 || b === 0 || b === 6 || (a > 1 && a < 5 && b > 1 && b < 5));
  for (let a = 0; a < M; a++) for (let b = 0; b < M; b++) { const inF = (a < 8 && b < 8) || (a > M - 9 && b < 8) || (a < 8 && b > M - 9);
    const on = inF ? (finder(a, b) || finder(a - (M - 7), b) || finder(a, b - (M - 7))) : rand() > .52;
    if (on) h += `<rect x="${172 + a * q}" y="${266 + b * q}" width="${q + .1}" height="${q + .1}" fill="#0C1418"/>`; }
  add('qr', h);
  h = ''; for (let k = 0; k < 10; k++) h += `<rect x="${384 + k * 11}" y="198" width="5" height="4"/><rect x="${384 + k * 11}" y="262" width="5" height="4"/>`; add('pins', h);
  h = ''; for (let k = 0; k < 3; k++) h += door(126 + k * 96, 388, 88, 102, '', ['#3DDC84', '#FF5A1F', '#3DDC84'][k], true); add('xdoors', h);
