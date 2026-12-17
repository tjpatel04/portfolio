# TJ Patel portfolio

### [tj-patel.vercel.app](https://tj-patel.vercel.app)

My work and career as a deck of cards. Scroll, swipe or use the arrow keys, then open a card for the short version of each job and project.

[![The portfolio: a stack of animated cards, with TJ Patel, software engineer at the front](docs/preview.png)](https://tj-patel.vercel.app)

**Software engineer**, working as a forward deployed engineer at Ajaia. Carnegie Mellon '26, Statistics and Machine Learning.

[LinkedIn](https://www.linkedin.com/in/tejas-patel-3aa7b0254/) | [Resume](public/tj-patel-resume.pdf) | [Email](mailto:tpatel@alumni.cmu.edu)

## Inside

The deck has three groups: About, Work and Projects.

- **About:** me, Carnegie Mellon, and SigEp, with a [montage of my three Buggy races](public/media/buggy.mp4).
- **Work:** client AI products at Ajaia, health-data tools at Telemetrix, a fantasy football backend at Mok Sports and corporate affairs research at Viatris.
- **Landed:** a [platform that finds the fastest drop](https://landed.dropcalc.workers.dev/) in competitive Fortnite, using game physics and terrain data.
- **Seamtell:** an AI platform that helps spot unsafe events on camera, with a [27-second demo](public/media/seamtell-demo.mp4).
- **Flying Bees:** my [first program](https://github.com/tjpatel04/Flying-Bees), playable in the browser.

## How it's built

- Static [Astro](https://astro.build) and TypeScript, with no UI framework or animation library.
- Hand-written card motion, SVG, canvas and film artwork, and a browser port of my first Python game.
- Works by keyboard, touch and trackpad, respects reduced motion, and reads as one page without JavaScript.
- A Content-Security-Policy and no third-party scripts.

## Run it

```bash
npm ci
npm run dev      # local site
npm run check    # types
npm run build    # writes dist/
```

| To change | Edit |
|---|---|
| Words in any panel | `src/data/layers.ts` |
| Card order, labels and colors | `src/data/cards.ts` |
| Card artwork | `src/data/art.ts` |
| Tab icon | `public/favicon.svg`, with `favicon.ico` and `apple-touch-icon.png` rendered from it |
| Resume | `public/tj-patel-resume.pdf` (no phone number) |
| Security headers | `vercel.json` |

Media sources and licenses are in `MEDIA.md`.
