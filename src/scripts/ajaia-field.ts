// The Ajaia card: one swarm of particles that becomes each step of forward deployed work.
// Discover is loose dust, Prototype a wireframe, Deploy a rocket, Measure adoption a climbing surface.
type Point = [x: number, y: number, z: number];

const N = 1800;
const HOLD = 2.5;
const MORPH = 1.2;
const STEPS = ['Discover', 'Prototype', 'Deploy', 'Measure adoption'];
const CX = 300;
const CY = 234;

// Seeded, so every visit and every copy of the card draws the same thing.
let seed = 7;
const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const seeds = Array.from({ length: N }, () => [random(), random(), random()]);

const corners = Array.from({ length: 8 }, (_, i): Point => [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]);
const edges = corners.flatMap((a, i) => [1, 2, 4].filter((bit) => !(i & bit)).map((bit) => [a, corners[i | bit]]));

function inRocket(x: number, y: number) {
  const ay = Math.abs(y);
  if (Math.hypot(x - 32, y) < 13) return false; // window
  if (x >= -70 && x <= 55) return ay <= 30 || (x < -22 && ay <= 30 + (-22 - x) * 0.72); // body and fins
  return x > 55 && x < 118 && ay <= 30 * Math.sqrt(1 - (x - 55) / 63); // nose
}
const hull: Point[] = [];
while (hull.length < N) {
  const x = random() * 192 - 72;
  const y = random() * 136 - 68;
  if (inRocket(x, y)) hull.push([x, y, random() * 8]);
}

const shapes: ((i: number, t: number) => Point)[] = [
  (i, t) => {
    const [a, b, c] = seeds[i];
    return [
      (a - 0.5) * 570 + Math.sin(t * 0.7 + b * 9) * 22,
      (b - 0.5) * 132 + Math.cos(t * 0.9 + c * 9) * 16,
      (c - 0.5) * 220,
    ];
  },
  (i, t) => {
    const [from, to] = edges[i % edges.length];
    const along = seeds[i][0];
    const inner = Math.floor(i / edges.length) % 4 === 0 ? 0.5 : 1; // a smaller cube inside
    const [x, y, z] = from.map((value, axis) => (value + (to[axis] - value) * along) * 51 * inner);
    const yaw = t * 0.75;
    const x2 = x * Math.cos(yaw) - z * Math.sin(yaw);
    const z2 = x * Math.sin(yaw) + z * Math.cos(yaw);
    return [x2, y * Math.cos(0.48) - z2 * Math.sin(0.48) - 5, y * Math.sin(0.48) + z2 * Math.cos(0.48)];
  },
  (i, t) => {
    const [a, b, c] = seeds[i];
    let [x, y, z] = hull[i];
    if (i % 3 === 0) {
      const along = (a + t * (0.7 + c * 0.6)) % 1; // exhaust
      x = -76 - along * 230;
      y = (b - 0.5) * (22 + along * 66);
    }
    y += Math.sin(t * 17) * 1.2;
    const tilt = -0.2;
    return [x * Math.cos(tilt) - y * Math.sin(tilt) + 28, x * Math.sin(tilt) + y * Math.cos(tilt), z];
  },
  (i, t) => {
    const u = (i % 60) / 59;
    const v = Math.floor(i / 60) / 29;
    return [(u - 0.5) * 530, 72 - u ** 1.7 * 95 + Math.sin(u * 13 - t * 2.6 + v * 4) * 9 - v * 58, (v - 0.5) * 190];
  },
];

const smooth = (value: number) => {
  const x = Math.min(1, Math.max(0, value));
  return x * x * (3 - 2 * x);
};

export function drawField(canvas: HTMLCanvasElement, seconds: number, still: boolean) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const context = canvas.getContext('2d');
  if (!width || !height || !context) return;
  const dpr = Math.min(devicePixelRatio, 2);
  if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, canvas.width, canvas.height);
  // Same fit as the artwork: a 600 x 400 drawing covering the face.
  const scale = Math.max(canvas.width / 600, canvas.height / 400);
  context.setTransform(scale, 0, 0, scale, (canvas.width - 600 * scale) / 2, (canvas.height - 400 * scale) / 2);

  const t = still ? 0 : seconds;
  const step = still ? 2 : Math.floor(t / (HOLD + MORPH)) % shapes.length;
  const next = (step + 1) % shapes.length;
  const turning = still ? 0 : Math.max(0, (t % (HOLD + MORPH)) - HOLD) / MORPH;

  for (const bright of [false, true]) {
    context.fillStyle = bright ? '#fff' : '#97c2f8';
    for (let i = bright ? 0 : 1; i < N; i++) {
      if ((i % 5 === 0) !== bright) continue;
      let [x, y, z] = shapes[step](i, t);
      if (turning) {
        const [a, b] = seeds[i];
        const k = smooth(turning * 1.45 - a * 0.45);
        const to = shapes[next](i, t);
        const arc = Math.sin(k * Math.PI);
        x += (to[0] - x) * k + arc * (b - 0.5) * 120;
        y += (to[1] - y) * k + arc * (a - 0.5) * 70;
        z += (to[2] - z) * k;
      }
      const depth = 520 / (520 + z);
      const size = (bright ? 3.4 : 2.7) * depth;
      context.fillRect(CX + x * depth - size / 2, CY + y * depth - size / 2, size, size);
    }
  }

  context.globalAlpha = Math.abs(1 - turning * 2);
  context.fillStyle = '#97c2f8';
  context.font = '500 25px Poppins, sans-serif';
  context.textAlign = 'center';
  context.fillText(STEPS[turning > 0.5 ? next : step], CX, 344);
  context.globalAlpha = 1;
}
