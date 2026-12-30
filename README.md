# Balaji R

[balajidot.github.io](https://balajidot.github.io/) is a responsive portfolio built with React and Vite.

## Development

Use Node.js 22 or newer. Run `npm ci` and then `npm run dev`. Use `npm run build` and `npm run preview` to check the production site. The root of the `gh-pages` branch contains the published contents of `dist/`, including `.nojekyll`.

## Content and visuals

- Contact links are in `src/data/portfolioData.js`. Project descriptions and illustrative phone mockups are in `src/components/Projects.jsx`.
- The code sculpture uses a WebGL 2 fragment shader in `src/components/stack.frag`. Its still render, `public/stack.webp`, is used while idle, when reduced motion is requested and when WebGL is unavailable.
- Inter and Manrope are self-hosted via Fontsource. See `public/fonts-licenses.txt` for the font licenses.
