// Drawings used across the site, as functions that return SVG strings.

const dark = (hex, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const lum = (hex) => [1, 3, 5].reduce((s, i, n) => s + parseInt(hex.slice(i, i + 2), 16) * [0.299, 0.587, 0.114][n], 0);

const SHELL = 'M31 118C17 97 14 68 28 45 44 19 76 8 108 11c36 3 62 25 69 57 1 6 1 10-3 11l-44 5c-7 1-10 5-9 12l4 25c1 7-3 11-9 11H62c-13 0-24-4-31-14Z';
let uid = 0;
/** A football helmet facing right (or left with flip). */
export function helmet(t, { flip = false, cls = 'helmet' } = {}) {
  const id = 'h' + uid++;
  const shade = dark(t.shell, lum(t.shell) > 170 ? 0.84 : 0.72);
  const ink = t.stripe;
  const size = t.decal.length > 1 ? 50 : 60;
  return `<svg class="${cls}" viewBox="0 0 220 160" aria-hidden="true"${flip ? ' style="transform:scaleX(-1)"' : ''}>
<clipPath id="${id}"><path d="${SHELL}"/></clipPath>
<path d="M118 90l10 30c3 9 9 13 18 13h20" fill="none" style="stroke:var(--mask-back,${dark(t.mask, 0.6)})" stroke-width="7" stroke-linecap="round"/>
<path d="${SHELL}" fill="${t.shell}"/>
<g clip-path="url(#${id})">
<path d="M10 84c20 30 66 44 122 32v40H10Z" fill="${shade}"/>
<path d="M26 74C32 42 66 17 110 18c30 1 56 18 66 47l-9 3C157 43 136 30 109 29 70 28 42 48 36 78Z" fill="${t.stripe}"/>
</g>
<circle cx="104" cy="103" r="8.5" fill="${dark(t.shell, 0.45)}"/><circle cx="104" cy="103" r="3.5" fill="${t.stripe}"/>
<g fill="none" style="stroke:var(--mask,${t.mask})" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round">
<path d="M134 84l62 2c6 0 9 4 8 10l-6 30c-1 7-6 11-13 11h-24"/><path d="M128 108h72"/><path d="M168 86l-4 50"/></g>
<text x="${flip ? -72 : 72}" y="${t.decal.length > 1 ? 92 : 96}" ${flip ? 'transform="scale(-1 1)"' : ''} text-anchor="middle" font-size="${size}" fill="${ink}" class="decal">${t.decal}</text>
</svg>`;
}

/** The back of a jersey. Name, number and colours are changed live by shop.js. */
export const jersey = () => `<svg id="jersey" viewBox="0 0 400 440" role="img" aria-label="Preview of your jersey">
<path class="j-sleeve" d="M116 44 46 92 8 190l62 30 46-62ZM284 44l70 48 38 98-62 30-46-62Z"/>
<path class="j-stripe" d="M21 156l64 32-8 14-62-31ZM379 156l-64 32 8 14 62-31Z"/>
<path class="j-body" d="M112 46l44-20c26 20 62 20 88 0l44 20-6 120 14 250c-60 16-132 16-192 0l14-250Z"/>
<path class="j-shade" d="M282 166l14 250c-22 6-46 9-70 11 30-70 44-160 36-270l24-96Z"/>
<path class="j-stripe" d="M156 26c26 20 62 20 88 0l12 6c-32 27-80 27-112 0Z"/>
<text class="j-name" x="200" y="122" text-anchor="middle" font-size="46" id="j-name">YOUR NAME</text>
<text class="j-num" x="200" y="330" text-anchor="middle" font-size="226" id="j-num">58</text></svg>`;

/** A football field drawn to scale: 1 unit = 1/10 yard, 120 x 53.3 yards. */
export function field({ left, right, a, b, shield, vertical = false }) {
  const W = 1200, H = 533, out = [];
  const grass = ['#2c7a43', '#2f8248'];
  for (let i = 0; i < 10; i++) out.push(`<rect x="${100 + i * 100}" width="100.5" height="${H}" fill="${grass[i % 2]}"/>`);
  out.push(`<rect width="100" height="${H}" fill="${left.fill}"/><rect x="1100" width="100" height="${H}" fill="${right.fill}"/>`);
  let hash = '';
  for (let y = 11; y < 110; y++) if (y % 5) hash += `M${y * 10} 8v9M${y * 10} 197v9M${y * 10} 327v9M${y * 10} 516v9`;
  out.push(`<path d="${hash}" stroke="#fff" stroke-width="1.6"/>`);
  let lines = '';
  for (let y = 10; y <= 110; y += 5) lines += `M${y * 10} 5V528`;
  out.push(`<path d="${lines}" stroke="#fff" stroke-width="2.6"/>`);
  out.push(`<path d="M100 5V528M1100 5V528" stroke="#fff" stroke-width="5"/><rect x="3" y="3" width="1194" height="527" fill="none" stroke="#fff" stroke-width="6"/>`);
  const num = (x, y, n, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})"><text x="-15" text-anchor="middle" y="14">${n[0]}</text><text x="15" text-anchor="middle" y="14">${n[1]}</text></g>`;
  let nums = '';
  for (let y = 20; y <= 100; y += 10) { const n = String(50 - Math.abs(60 - y)); nums += num(y * 10, 470, n, 0) + num(y * 10, 63, n, 180); }
  out.push(`<g class="f" font-size="42" fill="#fff">${nums}</g>`);
  // Scores are upright for the reader whichever way the field is turned.
  const up = vertical ? -90 : 0;
  const score = (x, s) => `<text class="f" transform="translate(${x} 266) rotate(${up})" text-anchor="middle" y="${vertical ? 104 : 122}" font-size="${vertical ? 290 : 340}" fill="#fff">${s}</text>`;
  out.push(score(vertical ? 335 : 350, a), score(vertical ? 865 : 850, b));
  out.push(`<image href="${shield}" x="-66" y="-82" width="132" height="164" transform="translate(600 266) rotate(${up})"/>`);
  const zone = (x, t, r) => `<text class="f" transform="translate(${x} 266) rotate(${r})" text-anchor="middle" y="30" font-size="86" letter-spacing="${t.name.length > 4 ? 22 : 34}" fill="${t.ink}">${t.name}</text>`;
  out.push(zone(50, left, -90), zone(1150, right, vertical ? -90 : 90));
  const body = out.join('');
  return vertical
    ? `<svg class="field tall" viewBox="0 0 533 1200" aria-hidden="true"><g transform="translate(533 0) rotate(90)">${body}</g></svg>`
    : `<svg class="field wide" viewBox="0 0 1200 533" aria-hidden="true">${body}</svg>`;
}

/** The stadium map. Dots are links to the matching row in the team list. */
export const stadiumMap = (map, teams) => `<svg class="map" viewBox="0 0 975 610" role="img" aria-label="Map of the United States with a dot for each of the 31 stadiums">
<path d="${map.nation}" class="land"/><path d="${map.borders}" class="borders"/>
${teams.map((t) => { const [x, y] = map.pts[t.id]; return `<g class="pin" data-team="${t.id}" transform="translate(${x} ${y})"><circle r="20" class="hit"/><circle r="8" fill="${t.shell}"/><circle r="3" fill="${t.stripe}"/></g>`; }).join('\n')}</svg>`;
