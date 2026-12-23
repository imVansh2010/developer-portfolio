# vanshagarwal.is-a.dev

My personal website, with the projects I've built, competitions I've done, and how to reach me.

**[vanshagarwal.is-a.dev](https://vanshagarwal.is-a.dev)**

![The top of the site, with a short introduction above three project cards](docs/screenshot.png)

## The cube

I average just under 12 seconds on a 3x3, so the cube in the Hobbies section solves itself in 11.9 when you scroll to it. It goes through the same steps I would: cross, first two layers (F2L), then the last layer (OLL and PLL). You can drag it to see the other sides.

I didn't write a solver. The solve is a fixed list of moves, and the scramble is that same list run backwards from a solved cube, so it always ends up solved. The tests check that the cross and the first two layers are finished when they should be.

The code is split in two. [`src/lib/cube.js`](src/lib/cube.js) keeps track of where every piece is, and [`src/lib/cubeScene.js`](src/lib/cubeScene.js) draws them with three.js. three.js only loads once you scroll near the cube, and the cube only redraws while something is moving.

If your device is set to reduce motion, the cube starts out solved and only moves if you press the button.

## Built with

- [React](https://react.dev) and [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [three.js](https://threejs.org) for the cube
- [Framer Motion](https://motion.dev) for the other animations
- [Host Grotesk](https://fonts.google.com/specimen/Host+Grotesk), served from the site itself
- [Vercel](https://vercel.com) for hosting

## Running it locally

You'll need [Node.js](https://nodejs.org) 22.13 or newer.

```bash
git clone https://github.com/imVansh2010/developer-portfolio.git
cd developer-portfolio
npm install
npm run dev
```

Then open http://localhost:5173.

| Command           | What it does                     |
| ----------------- | -------------------------------- |
| `npm run build`   | Builds the site into `dist/`     |
| `npm run preview` | Serves the built version         |
| `npm test`        | Runs the cube tests              |
| `npm run lint`    | Checks the code with ESLint      |
| `npm run format`  | Formats everything with Prettier |

## Where things are

```
src/
  data/content.js   almost all of the text and links on the page
  components/       the page sections and the pieces they use
  lib/              the cube model and its 3D scene
  assets/           project clips and their still images
tests/              tests for the cube
```

To change a project, result, or score, edit `src/data/content.js`. The page title and link preview text are in `index.html`.

There's also a passcode screen for when I'm in the middle of changing things. To turn it on, set `GATE_ENABLED` to `true` in `src/App.jsx`. The passcode is in the site's code, so it only keeps out casual visitors.
