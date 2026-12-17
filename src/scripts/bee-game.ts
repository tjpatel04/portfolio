// Browser port of TJ's first project: https://github.com/tjpatel04/Flying-Bees
// Movement, spawning and pollination follow beeproject.py, including its floor divisions.
// The bee is redrawn here because the original used a third-party image.

const SIZE = 400;
const STEP = 1000 / 30; // cmu_graphics runs at 30 steps a second
const COLORS = ['purple', 'pink', 'mediumslateblue', 'blue'];
const LEVELS = [
  { background: 'lightgreen', every: 80, speed: 1, sway: 1.5 },
  { background: 'orange', every: 30, speed: 2, sway: 2 },
  { background: 'red', every: 15, speed: 3, sway: 2.5 },
];

interface Flower {
  x: number;
  y: number;
  radius: number;
  color: string;
  pollinator: boolean;
  gathered: boolean;
}

interface Bee {
  x: number;
  y: number;
  player: boolean;
  pollen: string[];
  target: Flower | null;
  rotation: number;
  flipped: boolean;
}

const newFlower = (): Flower => ({
  x: 10 + Math.random() * (SIZE - 20),
  y: SIZE + 15,
  radius: 20,
  color: COLORS[Math.floor(Math.random() * COLORS.length)],
  pollinator: Math.random() < 0.5,
  gathered: false,
});

export function mountBeeGame(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const score = root.querySelector<HTMLElement>('.score')!;
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-level]')];
  const g = canvas.getContext('2d')!;
  g.scale(canvas.width / SIZE, canvas.height / SIZE);

  const makeBee = (x: number, y: number, player = false): Bee => ({ x, y, player, pollen: [], target: null, rotation: 45, flipped: false });
  const bees = [makeBee(20, 20), makeBee(200, 200), makeBee(40, 40, true)];
  let flowers: Flower[] = [
    { x: 260, y: 290, radius: 20, color: 'pink', pollinator: false, gathered: false },
    { x: 133, y: 230, radius: 20, color: 'mediumslateblue', pollinator: true, gathered: false },
  ];
  const pointer = { x: 200, y: 200 };
  let level: number | null = null;
  let count = 0;
  let grown = 0;
  let frame = 0;
  let last = performance.now();
  let owed = 0;

  function moveHelper(bee: Bee) {
    if (bee.target && (bee.target.gathered || bee.target.y < 15 || !flowers.includes(bee.target))) bee.target = null;
    let best = Infinity;
    for (const flower of flowers) {
      if (flower.gathered || !(flower.pollinator || bee.pollen.includes(flower.color))) continue;
      const away = Math.hypot(bee.x - flower.x, bee.y - flower.y);
      if (away < best) {
        best = away;
        bee.target = flower;
      }
    }
    if (!bee.target) return;
    const dx = Math.abs(bee.x - bee.target.x);
    const dy = Math.abs(bee.y - bee.target.y);
    bee.flipped = bee.x < bee.target.x;
    bee.x += (bee.flipped ? 1 : -1) * (0.5 + Math.floor(dx / 30));
    bee.y += (bee.y < bee.target.y ? 1 : -1) * (0.5 + Math.floor(dy / 30));
  }

  function movePlayer(bee: Bee) {
    const dx = Math.abs(bee.x - pointer.x);
    const dy = Math.abs(bee.y - pointer.y);
    if (bee.x <= pointer.x) {
      bee.x += 2 + Math.floor(dx / 30);
      bee.flipped = true;
    } else {
      bee.x -= 2 + Math.floor(dx / 30);
      if (dx > 5) bee.flipped = false;
    }
    bee.y += (bee.y < pointer.y ? 1 : -1) * (2 + Math.floor(dy / 30));
  }

  function step() {
    count = (count + 1) % 120;
    const { every, speed, sway } = LEVELS[level ?? 0];
    if (count % (level === null ? 40 : every) === 0) flowers.push(newFlower());
    for (const flower of flowers) {
      if (level !== null && count % 5 === 0 && !flower.pollinator && flower.gathered && flower.radius < 30) flower.radius += 5;
      flower.y -= speed;
      flower.x += Math.sin(Math.floor(flower.y / 30)) * sway;
    }
    flowers = flowers.filter((flower) => flower.y >= 20);
    if (level === null) return;

    for (const bee of bees) {
      if (bee.player) movePlayer(bee);
      else moveHelper(bee);
      bee.rotation += 2 * (45 + Math.floor(Math.hypot(bee.x - pointer.x, bee.y - pointer.y) / 90));
      for (const flower of flowers) {
        if (flower.gathered || Math.hypot(flower.x - bee.x, flower.y - bee.y) >= 30) continue;
        if (flower.pollinator) {
          bee.pollen.push(flower.color);
          flower.gathered = true;
        } else if (bee.pollen.includes(flower.color)) {
          bee.pollen.splice(bee.pollen.indexOf(flower.color), 1);
          flower.gathered = true;
          grown++;
          score.textContent = `${grown} flower${grown === 1 ? '' : 's'} pollinated`;
        }
      }
    }
  }

  function circle(x: number, y: number, r: number, fill: string, stroke?: string) {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fillStyle = fill;
    g.fill();
    if (stroke) {
      g.lineWidth = 2;
      g.strokeStyle = stroke;
      g.stroke();
    }
  }

  function drawBee(bee: Bee) {
    const scale = bee.player ? 1.3 : 1;
    g.save();
    g.translate(bee.x, bee.y);
    g.scale(bee.flipped ? scale : -scale, scale);
    g.fillStyle = '#f5c32c';
    g.beginPath();
    g.ellipse(0, 0, 21, 15, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#26272b';
    g.fillRect(-9, -13, 5, 26);
    g.fillRect(2, -14, 5, 28);
    circle(20, -2, 9, '#26272b');
    circle(23, -4, 2.5, '#fff');
    g.fillStyle = '#e6f4faee';
    for (const x of [-8, 6]) {
      g.beginPath();
      g.ellipse(x, -15, 10, 5, (-bee.rotation * Math.PI) / 180, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
    bee.pollen.slice(-8).forEach((color, i) => circle(bee.x - 10 + i * 10, bee.y + 22, 5, color, '#000'));
  }

  function draw() {
    g.fillStyle = level === null ? '#fff' : LEVELS[level].background;
    g.fillRect(0, 0, SIZE, SIZE);
    for (const flower of flowers) {
      circle(flower.x, flower.y, flower.radius, flower.color);
      for (const [dx, dy] of [[0, -15], [15, 2.5], [0, 15], [-15, 2.5]]) circle(flower.x + dx, flower.y + dy, flower.radius / 1.5, flower.color);
      if (flower.pollinator) circle(flower.x, flower.y, 10, flower.gathered ? '#fff' : 'yellow', flower.gathered ? undefined : '#000');
    }
    if (level === null) {
      g.textAlign = 'center';
      g.fillStyle = '#26272b';
      g.font = '700 22px "Funnel Display Variable", sans-serif';
      g.fillText('Welcome to the Bee Game!', 200, 62);
      g.font = '15px "Funnel Display Variable", sans-serif';
      g.fillText('Grab yellow pollen, then find a flower that matches.', 200, 92, 380);
      return;
    }
    bees.forEach(drawBee);
    bees[2].pollen.forEach((color, i) => circle(12 + i * 12, 12, 5, color, '#000'));
  }

  function tick(now: number) {
    owed = Math.min(owed + now - last, STEP * 4);
    last = now;
    // The title screen respects reduced motion. Choosing a level is a request to play.
    const idle = level === null && matchMedia('(prefers-reduced-motion: reduce)').matches;
    while (owed >= STEP) {
      if (!idle) step();
      owed -= STEP;
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  function aim(event: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * SIZE;
    pointer.y = ((event.clientY - rect.top) / rect.height) * SIZE;
  }
  canvas.addEventListener('pointermove', aim);
  canvas.addEventListener('pointerdown', aim);
  canvas.addEventListener('keydown', (event) => {
    const delta = ({ ArrowUp: [0, -30], ArrowDown: [0, 30], ArrowLeft: [-30, 0], ArrowRight: [30, 0] } as Record<string, number[]>)[event.key];
    if (!delta) return;
    event.preventDefault();
    event.stopPropagation();
    pointer.x = Math.min(SIZE, Math.max(0, pointer.x + delta[0]));
    pointer.y = Math.min(SIZE, Math.max(0, pointer.y + delta[1]));
  });

  buttons.forEach((button) => button.addEventListener('click', () => {
    level = Number(button.dataset.level);
    grown = 0;
    flowers = [];
    bees.forEach((bee) => {
      bee.pollen = [];
      bee.target = null;
    });
    buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
    score.textContent = 'Find a yellow center first';
    canvas.focus({ preventScroll: true });
  }));

  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}
