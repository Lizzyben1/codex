# Arcade Royale

Arcade Royale is a browser-based collection of casino-inspired mini games designed to run entirely from a static host such as GitHub Pages. The experience features seeded randomness for fairness validation, persistent sessions, and accessibility-minded controls.

## Features

- **Multiple games**: Blackjack, Lucky Slots, and Roulette, each using a shared virtual bankroll.
- **Seeded RNG**: Deterministic linear congruential generator with preview to support fairness checks.
- **Session persistence**: Bankroll, history, and settings saved in `localStorage`.
- **Responsive UI**: Flexible layout, animations, and status indicators for wins/losses across desktop and mobile viewports.
- **Accessibility**: Keyboard navigable game selector, ARIA live regions, and audio/visual feedback cues.
- **Responsible play tools**: Adjustable bet limits, autoplay controls, statistics, and reminders.

## Getting started

Install dependencies (Jest for unit testing):

```bash
npm install
```

### Local development

Serve the static site locally with any HTTP server. For example:

```bash
npx http-server .
```

Then visit the printed URL (typically <http://127.0.0.1:8080>) to interact with the games.

### Running tests

Unit tests validate core probability and bankroll logic. Execute them with:

```bash
npm test
```

The test suite covers roulette payout odds, deterministic RNG behavior, and bankroll updates after simulated rounds.

### Deployment

Because the project is entirely static, deploy by pushing the repository contents to a static host such as GitHub Pages. Ensure that the `index.html`, `styles/`, and `src/` directories are published.

## Project structure

```
├── index.html
├── src/
│   ├── main.js
│   ├── utils.js
│   ├── bettingSystem.js
│   ├── gameEngine.js
│   ├── games/
│   │   ├── blackjack.js
│   │   ├── roulette.js
│   │   └── slots.js
│   └── ui/
│       ├── audioManager.js
│       └── components/
│           ├── bankrollDisplay.js
│           ├── gameControls.js
│           ├── gameSelector.js
│           ├── historyLog.js
│           └── settingsPanel.js
├── styles/
│   └── main.css
├── tests/
│   ├── gameEngine.test.js
│   ├── odds.test.js
│   └── rng.test.js
├── jest.config.js
└── package.json
```

## Responsible gaming reminder

Arcade Royale is intended for entertainment. It uses virtual currency with no monetary value, but please take regular breaks and set limits that feel comfortable.
