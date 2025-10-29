import { GameEngine } from './gameEngine.js';
import { createGameSelector } from './ui/components/gameSelector.js';
import { createBankrollDisplay } from './ui/components/bankrollDisplay.js';
import { createHistoryLog } from './ui/components/historyLog.js';
import { createSettingsPanel } from './ui/components/settingsPanel.js';
import { createGameControls } from './ui/components/gameControls.js';
import { AudioManager } from './ui/audioManager.js';
import { formatCurrency } from './utils.js';

const engine = new GameEngine();
const audioManager = new AudioManager();

const gameSelectorHost = document.querySelector('.game-selector');
const controlsHost = document.querySelector('#game-controls');
const bankrollHost = document.querySelector('#bankroll-display');
const historyHost = document.querySelector('#history-log');
const settingsHost = document.querySelector('#settings-panel');
const canvas = document.querySelector('#game-canvas');
const ctx = canvas.getContext('2d');
const audioToggle = document.getElementById('audio-toggle');

document.getElementById('current-year').textContent = new Date().getFullYear();

audioToggle.addEventListener('click', () => {
  const enabled = audioManager.toggle();
  audioToggle.textContent = enabled ? '🔊' : '🔇';
  audioToggle.setAttribute('aria-pressed', enabled ? 'true' : 'false');
});

const autoplayState = {
  remaining: 0,
};

const games = engine.getGames();
const gameSelector = createGameSelector(games, (game) => selectGame(game.key));
const controls = createGameControls({
  onPlay: ({ bet, gameKey, config, rounds }) => handlePlay({ bet, gameKey, config, rounds }),
  getAutoplayRounds: () => engine.bettingSystem.settings.autoplayRounds,
});
const bankrollDisplay = createBankrollDisplay();
const historyLog = createHistoryLog();
const settingsPanel = createSettingsPanel(engine.getState().settings, {
  onUpdate: (settings) => {
    engine.updateSettings(settings);
    announce(`Settings saved. Min bet ${settings.minBet}, max bet ${settings.maxBet}.`);
  },
  onReset: () => {
    engine.resetSession();
    updateUI();
    announce('Session reset. Bankroll restored.');
  },
  onShowStats: () => showStatistics(),
});

gameSelectorHost.appendChild(gameSelector.element);
controlsHost.appendChild(controls.element);
bankrollHost.appendChild(bankrollDisplay.element);
historyHost.appendChild(historyLog.element);
settingsHost.appendChild(settingsPanel.element);

let currentGameKey = games[0].key;
gameSelector.updateSelected(currentGameKey);
controls.setGame(currentGameKey);
updateUI();
renderCanvas();

function selectGame(gameKey) {
  currentGameKey = gameKey;
  gameSelector.updateSelected(gameKey);
  controls.setGame(gameKey);
  announce(`Selected ${games.find((game) => game.key === gameKey)?.name ?? 'game'}.`);
}

function renderCanvas(result) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#1b1f38';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#00ffc6';
  ctx.font = 'bold 32px "Segoe UI", sans-serif';
  ctx.fillText('Arcade Royale', 30, 60);

  if (!result) {
    ctx.fillStyle = '#f0f4ff';
    ctx.font = '24px "Segoe UI", sans-serif';
    ctx.fillText('Select a game and place your first bet!', 30, 120);
    return;
  }

  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, result.outcome === 'win' ? '#72ffb6' : result.outcome === 'lose' ? '#ff6f91' : '#ffd66b');
  gradient.addColorStop(1, '#1b1f38');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 120, canvas.width - 60, 180);

  ctx.fillStyle = '#0b1026';
  ctx.font = '28px "Segoe UI", sans-serif';
  ctx.fillText(result.game, 40, 170);
  ctx.fillText(result.detail, 40, 210);
  ctx.fillText(`Payout: ${formatCurrency(result.payout)}`, 40, 250);
}

async function handlePlay({ bet, gameKey, config, rounds }) {
  try {
    autoplayState.remaining = rounds;
    do {
      const result = engine.placeBet(gameKey || currentGameKey, bet, config);
      updateUI(result);
      renderCanvas(result);
      audioManager.playTone(result.outcome);
      if (engine.bettingSystem.settings.responsibleReminders && engine.history.length % 5 === 0) {
        announce('Reminder: Take a short break and play responsibly.');
      }
      if (autoplayState.remaining > 0) {
        autoplayState.remaining -= 1;
        await wait(800);
      }
    } while (autoplayState.remaining > 0 && engine.bankroll >= bet);
  } catch (error) {
    announce(error.message);
  }
}

function updateUI(lastResult) {
  const state = engine.getState();
  bankrollDisplay.update(state.bankroll, lastResult);
  historyLog.update(state.history);
}

function showStatistics() {
  const state = engine.getState();
  const totals = state.history.reduce(
    (acc, entry) => {
      acc[entry.outcome] = (acc[entry.outcome] || 0) + 1;
      acc.payout += entry.payout;
      return acc;
    },
    { win: 0, lose: 0, push: 0, payout: 0 }
  );
  const message = `Wins: ${totals.win}, Losses: ${totals.lose}, Pushes: ${totals.push}, Net: ${formatCurrency(
    totals.payout
  )}`;
  announce(message);
  alert(message);
}

function announce(message) {
  const politeRegion = document.querySelector('[aria-live="polite"]');
  if (politeRegion) {
    politeRegion.textContent = message;
  }
}

const fairness = engine.getFairnessSignature();
const fairnessNotice = document.querySelector('.fairness-notice');
if (fairnessNotice) {
  fairnessNotice.textContent = `Fairness seed: ${fairness.seed}. Preview: ${fairness.preview.toFixed(6)}`;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
