// A looping deck seen head on: one card in front, the ones still to come receding behind it.
// `position` is measured in cards. Increasing it lifts the front card away and brings the next one forward.

const BEHIND = 5;
const SHRINK = 0.1; // scale lost per card of depth
const RISE = 1.66; // height of the receding part, in card heights
const CURVE = 1.72;
const ENTER_MS = 850;

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
const mod = (value: number, n: number) => ((value % n) + n) % n;
const easeOut = (t: number) => 1 - (1 - t) ** 4;
/** 0 for the front card, 1 for the furthest one. */
const recede = (depth: number) => (1 - (1 - depth / (BEHIND + 0.6)) ** CURVE) / (1 - (1 - BEHIND / (BEHIND + 0.6)) ** CURVE);

export function createDeck(root: HTMLElement, onActivate: (card: HTMLElement) => void, onFront: (card: HTMLElement, index: number) => void) {
  const all = [...root.querySelectorAll<HTMLElement>('.card')];
  const buttons = new Map(all.map((card) => [card, card.querySelector('button')!]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const count = all.length;
  let position = 0;
  let target = 0;
  let front: HTMLElement | null = null;
  let entered = performance.now();
  let last = entered;
  let frame = 0;
  let snapTimer = 0;
  let gestureFrom: number | null = null;
  let screenHeight = 0;
  let cardHeight = 0;
  let top = 0;

  function measure() {
    const width = root.clientWidth;
    screenHeight = root.clientHeight;
    const short = screenHeight < 520;
    const compact = width < 760 && screenHeight < 700;
    const above = short ? 56 : compact ? 82 : width < 760 ? 104 : 92;
    const below = short ? 92 : compact ? 172 : width < 760 ? 208 : 178;
    // The stack is never wider than the screen and always fits between the mark and the filters.
    cardHeight = Math.min((screenHeight - above - below) / (1 + RISE), (width - 32) / 1.5, 360);
    const space = screenHeight - above - below - cardHeight * (1 + RISE);
    top = above + Math.max(0, space / 2);
    root.style.setProperty('--card-w', `${cardHeight * 1.5}px`);
    root.style.setProperty('--card-h', `${cardHeight}px`);
    root.parentElement!.style.setProperty('--deck-end', `${top + cardHeight * (1 + RISE)}px`);
    request();
  }

  function request() {
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(update);
    }
  }

  function setFront() {
    const index = mod(Math.round(target), count);
    if (all[index] === front) return;
    front = all[index];
    for (const card of all) {
      const isFront = card === front;
      card.classList.toggle('is-front', isFront);
      buttons.get(card)!.tabIndex = isFront ? 0 : -1;
      card.setAttribute('aria-hidden', String(!isFront));
    }
    onFront(front, index);
  }

  function update(now: number) {
    frame = 0;
    const still = reduced.matches;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    position += (target - position) * (still ? 1 : 1 - Math.exp(-9 * dt));
    if (Math.abs(target - position) < 0.0005) position = target;

    const frontY = top + cardHeight * RISE;
    let entering = false;

    all.forEach((card, index) => {
      let depth = mod(index - position, count);
      // The last slot of the loop is the card lifting away from the front.
      if (depth > count - 1) depth -= count;
      const visible = depth < BEHIND + 1;
      card.style.visibility = visible ? 'visible' : 'hidden';
      card.style.display = visible ? '' : 'none';
      if (!visible) return;

      let y: number;
      let scale: number;
      let opacity = 1;
      if (depth < 0) {
        y = frontY + depth * cardHeight * 0.8;
        scale = 1 - depth * 0.08;
        opacity = Math.max(0, 1 + depth * 1.7);
      } else if (depth <= BEHIND) {
        y = frontY - recede(depth) * cardHeight * RISE;
        scale = 1 - depth * SHRINK;
      } else {
        y = top + (depth - BEHIND) * cardHeight * 0.12; // tucks in behind the furthest card
        scale = 1 - depth * SHRINK;
        opacity = 1 - (depth - BEHIND);
      }

      if (!still) {
        const wait = (BEHIND - clamp(depth, 0, BEHIND)) * 75;
        const progress = clamp((now - entered - wait) / ENTER_MS, 0, 1);
        if (progress < 1) {
          entering = true;
          y += (1 - easeOut(progress)) * (screenHeight - y + 20);
        }
      }

      card.style.setProperty('--scale', String(scale));
      card.style.transform = `translate3d(0, ${y}px, 0) scale(${scale})`;
      card.style.opacity = String(opacity);
      card.style.zIndex = String(100 - Math.floor(depth * 10));
    });

    if (entering || position !== target) frame = requestAnimationFrame(update);
    root.dataset.ready = 'true';
  }

  function goTo(value: number) {
    clearTimeout(snapTimer);
    gestureFrom = null;
    target = value;
    setFront();
    request();
  }

  function scrollBy(amount: number) {
    gestureFrom ??= Math.round(target);
    target += amount;
    setFront();
    request();
    clearTimeout(snapTimer);
    snapTimer = window.setTimeout(() => {
      const from = gestureFrom!;
      const moved = target - from;
      const nearest = Math.round(target);
      // Even one small notch should move a card.
      goTo(nearest === from && Math.abs(moved) > 0.005 ? from + Math.sign(moved) : nearest);
    }, 160);
  }

  // One swipe or notch is one card, however much momentum follows it.
  // Scrolling that keeps its strength, or a fresh push during the glide, moves on again.
  const wheel = { at: 0, stepped: 0, peak: 0, size: 0, direction: 0 };
  root.addEventListener('wheel', (event) => {
    if (event.ctrlKey) return; // pinch zoom
    event.preventDefault();
    const pixels = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
    if (!pixels) return;
    const now = performance.now();
    const size = Math.abs(pixels);
    const direction = Math.sign(pixels);
    const since = now - wheel.stepped;
    const fresh = now - wheel.at > 160;
    const turned = direction !== wheel.direction && size > 4;
    const held = since > 450 && size > 20 && size >= wheel.peak * 0.85;
    const pushed = since > 300 && size > 30 && size > wheel.size * 1.8;
    if (fresh || turned || held || pushed) {
      goTo(Math.round(target) + direction);
      Object.assign(wheel, { stepped: now, peak: size, direction });
    } else {
      wheel.peak = Math.max(wheel.peak, size);
    }
    wheel.at = now;
    wheel.size = size;
  }, { passive: false });

  /** Travels the shortest way round the loop. */
  function bringForward(index: number) {
    const steps = mod(index - Math.round(target), count);
    goTo(Math.round(target) + (steps > count / 2 ? steps - count : steps));
  }

  let drag: { y: number; startY: number; moved: boolean } | null = null;
  let dragged = false;
  root.addEventListener('pointerdown', (event) => {
    drag = { y: event.clientY, startY: event.clientY, moved: false };
    dragged = false;
  });
  root.addEventListener('pointermove', (event) => {
    if (!drag) return;
    if (!drag.moved && Math.abs(event.clientY - drag.startY) > 7) {
      drag.moved = true;
      dragged = true;
      root.setPointerCapture(event.pointerId);
    }
    if (drag.moved) scrollBy((drag.y - event.clientY) / (cardHeight * 0.65));
    drag.y = event.clientY;
  });
  for (const type of ['pointerup', 'pointercancel'] as const) root.addEventListener(type, () => { drag = null; });

  for (const card of all) {
    const button = buttons.get(card)!;
    button.addEventListener('click', (event) => {
      if (dragged && event.detail) {
        dragged = false;
        return;
      }
      if (card === front) {
        onActivate(card);
      } else {
        bringForward(all.indexOf(card));
      }
    });
  }

  new ResizeObserver(measure).observe(root);
  measure();
  setFront();

  return {
    move: (by: number) => goTo(Math.round(target) + by),
    jump: bringForward,
    front: () => front!,
  };
}
