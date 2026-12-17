// Artwork that CSS cannot animate: the train film and the Ajaia field. Both run only while they can be seen.
import { drawField } from './ajaia-field';

/** Starts the moving artwork under `root` and returns a function that stops it. */
export function mountMotion(root: HTMLElement, covered: () => boolean = () => false) {
  const videos = [...root.querySelectorAll<HTMLVideoElement>('video[data-film]')];
  const fields = [...root.querySelectorAll<HTMLCanvasElement>('canvas[data-field]')];
  if (!videos.length && !fields.length) return () => {};

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const seen = new Set<Element>();
  const start = performance.now();
  let frame = 0;

  function film() {
    for (const video of videos) {
      if (seen.has(video) && !reduced.matches && !document.hidden && !covered()) {
        video.muted = true; // a cloned element loses the property, and autoplay needs it
        // Low-power modes can refuse. The poster is already a blurred frame.
        if (video.paused) video.play().catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
    }
  }

  function paint(now: number) {
    frame = 0;
    const visible = fields.filter((canvas) => seen.has(canvas));
    if (!visible.length || document.hidden) return;
    if (covered()) return;
    for (const canvas of visible) drawField(canvas, (now - start) / 1000, reduced.matches);
    if (!reduced.matches) frame = requestAnimationFrame(paint);
  }

  function update() {
    film();
    if (!frame) frame = requestAnimationFrame(paint);
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) seen.add(target);
      else seen.delete(target);
    }
    update();
  });
  for (const element of [...videos, ...fields]) observer.observe(element);
  const resize = new ResizeObserver(update);
  for (const canvas of fields) resize.observe(canvas);
  const cover = new MutationObserver(update);
  cover.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', update);
  addEventListener('pointerdown', film);
  reduced.addEventListener('change', update);
  document.fonts?.ready.then(update);

  return () => {
    observer.disconnect();
    resize.disconnect();
    cover.disconnect();
    cancelAnimationFrame(frame);
    document.removeEventListener('visibilitychange', update);
    removeEventListener('pointerdown', film);
    reduced.removeEventListener('change', update);
    for (const video of videos) video.pause();
  };
}
