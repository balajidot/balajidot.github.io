# Balaji R

[balajidot.github.io](https://balajidot.github.io/) is a responsive portfolio built with React and Vite.

## Development

Use Node.js 22 or newer. Run `npm ci` and then `npm run dev`. Use `npm run build` and `npm run preview` to check the production site. The root of the `gh-pages` branch contains the published contents of `dist/`, including `.nojekyll`.

## Content and visuals

- Contact details are in `src/data/portfolioData.js`. Phone and WhatsApp links use the same number. Gmail opens a compose window with the recipient filled in.
- The MeenMart logo and app preview come from the [Google Play listing](https://play.google.com/store/apps/details?id=com.meenmart.app). The My Purse phone screen is an illustration.
- The build pre-renders the page into static HTML. React adds the navigation, dialogs, copy button and portrait interaction on load.
- The portrait uses layered CSS 3D transforms in response to pointer and touch input. It stays still for visitors who prefer reduced motion.
- Inter and Manrope are self-hosted via Fontsource. See `public/fonts-licenses.txt` for the font licenses.
