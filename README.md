# Medici Builder

Florence, 1397. You are the Medici: no title, no army, no official position whatsoever. Build the city, keep its favour, and put a roof on that cathedral.

**Play:** https://mwottx-a11y.github.io/MediciBuilder/ (phone or desktop; add it to your home screen to play full screen and offline)

## How it plays

- **Build** where the ground is greenest. There is one rule: every building reacts to its neighbours within two tiles.
- Your **masons** can raise only a few buildings a turn, so choose.
- **Turn the hourglass.** You are paid, a year or two passes, and somebody knocks at the door wanting something.
- **Favour** is a tug-of-war with your rivals. Lose it all and you are exiled.
- Five chapters, five generations (Giovanni, Cosimo, Contessina, Lorenzo, Lucrezia), three **laurels** in each.
- Along the way: 28 buildings, 30 inventions, 10 artists and their masterpieces, 54 visitors, 12 hidden city patterns, and Brunelleschi's Dome in five stages.
- **The Ideal City** is a free-build mode with everything unlocked and no bills.

## History

The visitors are based on real events and people, and each ends with a "True story?" note. A few characters are invented to stand in for ordinary Florentines: Tessa, Beppe and Ser Agnolo. Prices, dates of commissions and the size of everything bend to suit the game.

## Code

Plain ES modules and a vendored three.js; no build step. Serve the folder with any static server, for example `python3 -m http.server`.

| File | What it holds |
| --- | --- |
| `src/data.js` | Buildings, inventions, artists, deeds, patterns, chapters |
| `src/story.js` | Characters, visitors, gossip |
| `src/game.js` | The rules. No DOM, no three.js |
| `src/models.js`, `src/render.js` | Procedural buildings and the 3D world |
| `src/art.js` | Portraits, icons and the Medici arms, drawn as SVG |
| `src/ui.js`, `src/main.js` | Interface, touch controls, game flow |
| `src/audio.js` | Synthesised sounds and the lute |
| `src/cloud.js` | Optional save sync when hosted as a Claude artifact |
