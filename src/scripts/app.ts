// The URL hash is the open sheet.
import { mountBeeGame } from './bee-game';
import { createDeck } from './deck';
import { mountMotion } from './motion';

const $ = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;

const sheet = $<HTMLDialogElement>('#sheet');
const body = $('#sheet-body');
const captionLine = $('#caption-line');
const captionRole = $('#caption-role');
const captionCount = $('#caption-count');
const deckRoot = $('#deck');
// Detach the source sections so ids are never duplicated.
const sources = new Map([...document.querySelectorAll<HTMLElement>('#sheets > section')].map((section) => [section.id, section]));
$('#sheets').remove();

let stopGame: (() => void) | null = null;
let stopMotion: (() => void) | null = null;
mountMotion(deckRoot, () => document.documentElement.classList.contains('sheet-open'));

const tabs = [...document.querySelectorAll<HTMLButtonElement>('.filters [data-jump]')];
const cards = [...deckRoot.querySelectorAll<HTMLElement>('.card')];
const open = (card: HTMLElement) => { location.hash = card.dataset.id!; };

const deck = createDeck(deckRoot, open, (card, index) => {
  captionRole.textContent = card.dataset.role!;
  captionLine.textContent = card.dataset.line!;
  captionCount.textContent = `${index + 1} of ${cards.length}`;
  for (const button of tabs) button.setAttribute('aria-current', String(button.dataset.jump === card.dataset.chapter));
});

$('#read').addEventListener('click', () => open(deck.front()));
const jump = (chapter: string) => deck.jump(cards.findIndex((card) => card.dataset.chapter === chapter));
// From inside a panel the slide waits for the panel to close, so it can be seen.
let next = '';
document.addEventListener('click', (event) => {
  const link = (event.target as Element).closest<HTMLElement>('[data-jump]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  if (!shown) return jump(link.dataset.jump!);
  next = link.dataset.jump!;
  close();
});

// Each history entry records how many sheets deep it is, so Close can step back to the deck
// and the Back button never reopens what was just closed.
let depth = 0;
let shown = '';
let closing = false;

function route() {
  // Experience used to be a panel. Links to it land on the Work cards.
  if (location.hash === '#experience') {
    history.replaceState(null, '', location.pathname + location.search);
    next = 'work';
  }
  const id = location.hash.slice(1);
  const source = sources.get(id);
  if (source) {
    if (typeof history.state?.depth !== 'number') history.replaceState({ depth: depth + 1 }, '');
    depth = history.state.depth;
  } else {
    depth = 0;
  }
  closing = false;
  if (!source && next) {
    jump(next);
    next = '';
  }
  const panel = source ? id : '';
  if (panel === shown) return; // popstate and hashchange both fire for one navigation
  shown = panel;
  stopGame?.();
  stopGame = null;
  stopMotion?.();
  stopMotion = null;
  document.documentElement.classList.toggle('sheet-open', !!source);
  if (!source) {
    if (sheet.open) sheet.close();
    body.replaceChildren();
    deckRoot.querySelector<HTMLButtonElement>('.is-front button')?.focus({ preventScroll: true });
    return;
  }

  const content = source.cloneNode(true) as HTMLElement;
  content.removeAttribute('id');
  content.querySelector('.title')!.id = 'sheet-title';
  body.replaceChildren(content);
  if (!sheet.open) sheet.showModal();
  body.scrollTop = 0;
  body.focus({ preventScroll: true });
  stopMotion = mountMotion(content);
  content.querySelector('[data-play]')?.addEventListener('click', (event) => {
    const video = content.querySelector<HTMLVideoElement>('.media video')!;
    event.preventDefault();
    video.scrollIntoView({ block: 'center' });
    video.muted = true;
    video.play().catch(() => {});
  });
  const game = content.querySelector<HTMLElement>('[data-game]');
  if (game) stopGame = mountBeeGame(game);
}

function close() {
  if (closing || !shown) return;
  closing = true;
  history.go(-depth);
}

$('#close').addEventListener('click', close);
sheet.addEventListener('cancel', (event) => {
  event.preventDefault();
  close();
});
// Browsers may close a dialog on a repeated Escape without asking.
sheet.addEventListener('close', () => {
  if (!sheet.open && sources.has(location.hash.slice(1))) close();
});
// A click on the backdrop lands on the dialog itself.
sheet.addEventListener('click', (event) => {
  if (event.target === sheet) close();
});

addEventListener('keydown', (event) => {
  if (sheet.open || event.metaKey || event.ctrlKey || event.altKey) return;
  const step = ({ ArrowDown: 1, ArrowRight: 1, j: 1, ArrowUp: -1, ArrowLeft: -1, k: -1 } as Record<string, number>)[event.key];
  if (!step) return;
  event.preventDefault();
  // Keep keyboard focus on whichever card is in front.
  const inDeck = deckRoot.contains(document.activeElement);
  deck.move(step);
  if (inDeck) requestAnimationFrame(() => deckRoot.querySelector<HTMLButtonElement>('.is-front button')?.focus({ preventScroll: true }));
});

addEventListener('popstate', route);
addEventListener('hashchange', route);
// A shared link to a panel gets the deck underneath it, for Back and for Close.
if (sources.has(location.hash.slice(1)) && typeof history.state?.depth !== 'number') {
  const panel = location.hash;
  history.replaceState(null, '', location.pathname + location.search);
  history.pushState({ depth: 1 }, '', panel);
}
route();
