// Artwork for every card face, 600 x 400. SVG and CSS, except the train film (see MEDIA.md) and the Ajaia particle canvas.
// Each card has its own kind of motion. Check the others before reusing one.
import { seamtell } from './seamtell-logo';

const W = '#f7f5ef';
const K = '#151515';

// Employer palettes. Ajaia and Viatris are the values their own stylesheets declare (Dec 2026).
// Telemetrix and Mok Sports are sampled from the company logos.
const AJAIA = { night: '#001244', navy: '#001d6b', sky: '#97c2f8' };
const VIATRIS = { blue: '#2a276e', purple: '#703e97', gold: '#f1cb14' };
const TELEMETRIX = { teal: '#59c1cd', navy: '#071b7e' };
const MOK = { purple: '#ab67d6' };
const CMU = { red: '#c41230' };
// One blue getting lighter as it comes toward you, furthest first.
const TRAIL = ['#0b1f99', '#2747d9', '#4d72f5', '#82a2ff', '#b9ccff'];
const logo = (file: string, x: number, y: number, w: number, h: number) =>
  `<image href="/brands/${file}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;

const svg = (bg: string, body: string) =>
  `<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false" style="background:${bg}">${body}</svg>`;
const text = (value: string, x: number, y: number, size: number, fill: string, font = 'sans', extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" class="f-${font}" text-anchor="middle" ${extra}>${value}</text>`;

const beeShape = `<g class="a-flap"><ellipse cx="-12" cy="-43" rx="22" ry="34" fill="${W}" transform="rotate(-18 -12 -43)"/><ellipse cx="20" cy="-41" rx="18" ry="30" fill="${W}" transform="rotate(20 20 -41)"/></g><ellipse rx="62" ry="43" fill="#ffd12e"/><path d="M-27-38q-14 38 0 76l17 5q-14-42 0-86zM12-42q-14 42 0 84l17-6q-12-36 0-72z" fill="${K}"/><circle cx="61" cy="-7" r="27" fill="${K}"/><circle cx="69" cy="-14" r="7" fill="${W}"/><path d="M-61-5l-20 5 20 6z" fill="${K}"/>`;
const bee = (x: number, y: number, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${beeShape}</g>`;
const person = (x: number, y: number, color: string, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${color}"><circle cy="-92" r="27"/><path d="M-38 0v-27a38 38 0 0 1 76 0V0z"/></g>`;

// Telemetrix: a monitor that never stops. The trace repeats every 600 units, so sliding it by 600 loops cleanly.
const READINGS = [300, 286, 262, 270, 310, 338, 330, 296, 258, 250, 276, 298];
const trace = () => {
  const at = Array.from({ length: 25 }, (_, i) => [i * 50, READINGS[i % 12]]);
  const d = at.slice(1).map(([x, y], i) => `C${x - 25} ${at[i][1]} ${x - 25} ${y} ${x} ${y}`).join('');
  return `<g class="a-scroll"><path d="M0 ${READINGS[0]}${d}" fill="none" stroke="${TELEMETRIX.navy}" stroke-width="9" stroke-linecap="round"/>${at.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="${TELEMETRIX.navy}" stroke-width="5"/>`).join('')}</g>`;
};
const monitor = () => {
  const grid = Array.from({ length: 17 }, (_, i) => `M${i * 40} 0V400`).join('') + Array.from({ length: 10 }, (_, i) => `M0 ${i * 44}H680`).join('');
  const rings = [0, 1, 2].map((i) => `<circle class="a-ripple" style="--delay:${i * -1.2}s" cx="300" cy="166" r="${130 + i * 36}" fill="none" stroke="#fff" stroke-width="5" opacity=".25"/>`).join('');
  const bars = [38, 62, 46, 76].map((h, i) => `<rect class="a-bar" style="--delay:${i * -0.45}s" x="${46 + i * 25}" y="${158 - h}" width="16" height="${h}" rx="5" fill="${TELEMETRIX.navy}"/>`).join('');
  return `<path class="a-grid" d="${grid}" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/>${rings}<path d="M0 262H600v54H0z" fill="#fff" opacity=".2"/>`
    + `<g transform="translate(99 80) scale(.7) translate(-30 -64)"><rect x="30" y="64" width="123" height="108" rx="22" fill="#fff" opacity=".45"/>${bars}</g>`
    + `<g transform="translate(411 80) scale(.7) translate(-447 -64)"><rect x="447" y="64" width="123" height="108" rx="22" fill="${TELEMETRIX.navy}"/><g class="a-beat"><path d="M508 112c-8-20-38-16-35 7 2 17 22 27 35 36 13-9 33-19 35-36 3-23-27-27-35-7z" fill="${TELEMETRIX.teal}"/></g>`
    + `<path class="a-ecg" d="M460 128h26l9-16 14 34 12-26 7 8h30" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100"/></g>`;
};

// Viatris: medicines and molecules in orbit, with a leaf for the sustainability work.
const orbit = (seconds: number, body: string, back = false) => `<g class="a-orbit${back ? ' a-back' : ''}" style="--time:${seconds}s">${body}</g>`;
const capsule = (x: number, y: number, turn: number) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})"><g class="a-tumble"><path d="M0-15h-19a15 15 0 0 0 0 30H0z" fill="${VIATRIS.gold}"/><path d="M0-15h19a15 15 0 0 1 0 30H0z" fill="#fff"/></g></g>`;
const molecule = (x: number, y: number) =>
  `<g transform="translate(${x} ${y})"><g class="a-tumble"><path d="M-22 12L0-14 24 10" fill="none" stroke="#fff" stroke-width="5"/><circle cx="-22" cy="12" r="10" fill="${VIATRIS.gold}"/><circle cy="-14" r="13" fill="#fff"/><circle cx="24" cy="10" r="9" fill="${VIATRIS.gold}"/></g></g>`;
const lab = () => {
  const leaf = (x: number, y: number, turn: number, color: string) => `<path transform="translate(${x} ${y}) rotate(${turn})" d="M0 0C-30-18-26-52 0-74 26-52 30-18 0 0z" fill="${color}"/>`;
  return orbit(26, `<circle cx="300" cy="200" r="154" fill="none" stroke="${VIATRIS.purple}" stroke-width="18" stroke-dasharray="150 43"/>`, true)
    + orbit(9, `<path d="M300 46A154 154 0 0 1 454 200" fill="none" stroke="${VIATRIS.gold}" stroke-width="18" stroke-linecap="round"/>`)
    + `<circle cx="300" cy="200" r="198" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 12" opacity=".4"/>`
    + orbit(18, capsule(440, 60, 40) + capsule(160, 340, 40) + molecule(108, 144) + molecule(492, 256))
    + orbit(32, capsule(561, 133, -20) + molecule(39, 267), true)
    + `<g class="a-sway">${leaf(540, 372, -32, VIATRIS.purple)}${leaf(548, 372, 26, VIATRIS.gold)}</g>`;
};

// Seamtell: its own mark over moving footage, with the detector finding things.
const LIME = '#c8f55a';
const reticle = (x: number, y: number, w: number, h: number, delay: number) =>
  `<path class="a-find" style="--delay:${delay}ms" d="M${x} ${y + 18}v-18h18M${x + w - 18} ${y}h18v18M${x + w} ${y + h - 18}v18h-18M${x + 18} ${y + h}h-18v-18" fill="none" stroke="${LIME}" stroke-width="4"/>`;
const watch = () => `<svg class="over" viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">`
  + reticle(38, 112, 96, 158, 0) + reticle(454, 82, 108, 124, -1100) + reticle(430, 268, 132, 84, -2100)
  + `<g transform="translate(234 78)"><rect width="132" height="132" rx="37" fill="${LIME}"/><g transform="translate(16 16)"><path d="${seamtell.left}" fill="#101410"/><path d="${seamtell.leftStripe}" fill="${LIME}"/><path d="${seamtell.right}" fill="#101410"/><path d="${seamtell.rightStripe}" fill="${LIME}"/></g></g>`
  + `<path transform="translate(171 294) scale(.8)" d="${seamtell.word}" fill="#fff"/></svg>`;

// Landed: the bus crosses, you jump, you land. Its mark and two neons, with none of the game's artwork.
const drop = () => `<path d="M-20 98L620 34" stroke="#22d8ff" stroke-width="4" stroke-dasharray="3 13" stroke-linecap="round"/>`
  + `<g class="a-ride"><path d="M-22 88L10 85L-12 100Z" fill="#22d8ff"/></g>`
  + `<path class="a-dash" d="M402 56Q510 170 462 318" fill="none" stroke="#ff2e93" stroke-width="5" stroke-dasharray="4 18" stroke-linecap="round"/><circle cx="402" cy="56" r="11" fill="#ff2e93"/>`
  + [0, 1].map((i) => `<circle class="a-ripple" style="--delay:${i * -1800}ms" cx="462" cy="318" r="48" fill="none" stroke="#ff2e93" stroke-width="3"/>`).join('')
  + `<circle cx="462" cy="318" r="13" fill="#ff2e93"/>`
  + `<g transform="translate(64 150) scale(1.75)"><path fill="#fff" d="M7 5H25V36L7 54Z"/><path fill="#ff2e93" d="M14 60L34 40H60L50 60Z"/></g>`
  + `<text x="184" y="242" font-size="76" fill="#fff" class="f-sans">landed</text>`;

export const art: Record<string, string> = {
  name: svg('#1636ff', `${TRAIL.map((color, i) => {
    const step = TRAIL.length - i; // painted from the back
    return `<g class="a-trail" style="--drop:${step * 13}px;--delay:${step * -90}ms">${text('TJ PATEL', 300, 262 - step * 27, 138 - step * 13, color, 'tall')}</g>`;
  }).join('')}${text('TJ PATEL', 300, 262, 138, W, 'tall')}${text('software engineer', 292, 322, 30, W, 'mono')}<rect class="a-blink" x="452" y="297" width="15" height="30" fill="${W}"/>`),
  portal: svg('#12b886', `<path d="M170 400V190a130 130 0 0 1 260 0v210z" fill="#06392d"/><path d="M214 400V198a86 86 0 0 1 172 0v202z" fill="#b9f5d8"/>${person(300, 400, '#06392d', 1.15)}`),
  seamtell: `<span class="film"><video data-film muted loop playsinline preload="none" disablepictureinpicture poster="/media/train.jpg" src="/media/train.mp4" aria-hidden="true" tabindex="-1"></video>${watch()}</span>`,
  landed: svg('#0b0c0e', drop()),
  telemetrix: svg(TELEMETRIX.teal, `${monitor()}${trace()}<g class="a-breathe"><rect x="205" y="72" width="190" height="190" rx="46" fill="#fff"/><svg x="226" y="93" width="148" height="148" viewBox="34 34 132 132">${logo('telemetrix.jpg', 0, 0, 200, 200)}</svg></g>`),
  mok: svg(MOK.purple, `<g class="a-bounce"><svg x="196" y="56" width="208" height="208" viewBox="5 5 190 190">${logo('mok.jpg', 0, 0, 200, 200)}</svg></g>${text('Lock in.', 300, 338, 76, W, 'brand')}`),
  viatris: svg(VIATRIS.blue, `${lab()}<circle cx="300" cy="200" r="134" fill="#fff"/>${logo('viatris.png', 198, 120.5, 204, 159)}`),
  // Navy, sky, Poppins and the arc over a horizon all come from ajaia.ai.
  ajaia: `<span class="field">${svg(AJAIA.night, `<circle cx="300" cy="765" r="470" fill="${AJAIA.navy}"/><circle cx="300" cy="765" r="470" fill="none" stroke="${AJAIA.sky}" stroke-width="2" opacity=".35"/>${logo('ajaia.png', 162, 78, 276, 66.1)}`)}<canvas data-field aria-hidden="true"></canvas></span>`,
  bee: svg('#63c7ff', `<path class="a-dash" d="M20 330C100 390 190 300 140 250S120 120 250 190" fill="none" stroke="${W}" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/><g class="a-float">${bee(335, 210, 1.8)}</g>`),
  buggy: svg('#ffd12e', `<path d="M0 330L600 250v150H0z" fill="${K}"/><g transform="rotate(-7.6 300 280)"><path d="M188 258q10-74 122-74 138 0 160 74z" fill="#ff3b1f"/><path d="M330 200q52 2 70 34h-70z" fill="${K}"/><path d="M196 250l-80-88" stroke="${K}" stroke-width="9"/>${[234, 426].map((x) => `<circle cx="${x}" cy="260" r="27" fill="${K}"/><circle cx="${x}" cy="260" r="10" fill="${W}"/>`).join('')}</g>`),
  chair: svg('#b3122f', ['HEAD', 'BUGGY', 'CHAIR'].map((word, i) => text(word, 300, 136 + i * 112, 124, '#ffd9df', 'tall')).join('')),
  baseball: svg('#f7f5ef', `<circle cx="300" cy="200" r="150" fill="#fff" stroke="#ddd8cc" stroke-width="4"/><g fill="none" stroke="#d92b2b" stroke-width="7"><path d="M205 84q105 116 0 232M395 84q-105 116 0 232"/><g stroke-dasharray="5 14" stroke-width="30"><path d="M205 84q105 116 0 232M395 84q-105 116 0 232"/></g></g>`),
  hoops: svg('#ff7a1a', `<circle cx="300" cy="200" r="178" fill="none" stroke="${K}" stroke-width="10"/><path d="M122 200h356M300 22v356M174 74q104 126 0 252M426 74q-104 126 0 252" fill="none" stroke="${K}" stroke-width="10"/>`),
  golf: svg('#8bd17c', `<ellipse cx="300" cy="410" rx="390" ry="150" fill="#3d9652"/><ellipse cx="318" cy="305" rx="34" ry="10" fill="${K}"/><path d="M318 305V70" stroke="${W}" stroke-width="8"/><path d="M318 72l108 36-108 36z" fill="#ff3b1f"/><circle cx="204" cy="326" r="17" fill="${W}"/>`),
  vinyl: svg('#8f7cff', `<g class="a-spin"><circle cx="300" cy="200" r="164" fill="${K}"/>${[140, 118, 96].map((r) => `<circle cx="300" cy="200" r="${r}" fill="none" stroke="#333" stroke-width="3"/>`).join('')}<circle cx="300" cy="200" r="58" fill="#ff3b1f"/><circle cx="300" cy="170" r="9" fill="${W}"/><circle cx="300" cy="200" r="6" fill="${W}"/></g>`),
  warriors: svg('#1d428a', `${text('GOLDEN', 300, 186, 152, '#ffc72c', 'tall')}${text('STATE', 300, 336, 152, '#ffc72c', 'tall')}`),
  // The official stacked wordmark in white on Carnegie Red, per brand.cmu.edu: unaltered, with nothing paired to it.
  cmu: svg(CMU.red, logo('cmu.svg', 168, 118, 264, 168.2)),
  envelope: svg('#ff3b1f', `<path d="M135 170L300 64 465 170z" fill="#c92710"/><g class="a-letter"><rect x="170" y="96" width="260" height="190" rx="10" fill="#fff"/>${text('hi!', 300, 176, 76, '#ff3b1f', 'serif')}</g><path d="M135 170L300 270 465 170V334a12 12 0 0 1-12 12H147a12 12 0 0 1-12-12z" fill="${W}"/><path d="M142 342L270 252M458 342L330 252" fill="none" stroke="#ff3b1f" stroke-width="5" opacity=".35"/>`),
};
