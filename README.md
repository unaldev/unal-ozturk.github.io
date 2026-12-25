# Ünal Öztürk, portfolio

One-page portfolio built with React, Vite, Tailwind CSS and Motion.

## Run it on your computer

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

## Change the content

| What | Where |
|---|---|
| All text, links, projects, numbers and skills (the site is in Turkish) | `src/content.js` |
| Email and LinkedIn (their buttons appear once filled in) | `site` at the top of `src/content.js` |
| Colors and fonts | the `@theme` block in `src/index.css` |
| Your photos | `src/assets/unal-hero.webp` (small, next to the greeting) and `src/assets/unal.webp` (large, about section), both square |
| Project screenshots | the `.webp` files in `src/assets` |
| Drawings | `src/components/Doodles.jsx` |

## Publish it

**Vercel:** on vercel.com choose Add New, then Project, pick this repository and press Deploy. No settings need changing.

**GitHub Pages:** in the repository open Settings, then Pages, and set Source to "GitHub Actions". Every push to `main` then publishes the site. In a repository named `unal-ozturk.github.io` the address is `https://unal-ozturk.github.io`. The custom domain `unalozturk.com` is set under Settings, then Pages.

If the domain ever changes, update the addresses in `index.html` too. `public/og.jpg` is the picture shown when the link is shared.

## Credits

Layout based on [Meeko](https://www.framer.com/marketplace/templates/meeko/), a free Framer template by Elemis. The code and drawings were written for this site. Fonts: Host Grotesk and Caveat (SIL Open Font License). Icons: Lucide (ISC) and Simple Icons (CC0).
