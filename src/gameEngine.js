import { BettingSystem } from './bettingSystem.js';
import { SeededRNG, loadState, saveState } from './utils.js';
import { blackjack } from './games/blackjack.js';
import { slots } from './games/slots.js';
import { roulette } from './games/roulette.js';

const STORAGE_KEY = 'arcade-royale::session';

export class GameEngine {
  constructor({ initialBankroll = 2000, seed } = {}) {
    const saved = loadState(STORAGE_KEY, null);
    this.bankroll = saved?.bankroll ?? initialBankroll;
    this.history = saved?.history ?? [];
    this.seed = saved?.seed ?? seed ?? Date.now();
    this.rng = new SeededRNG(this.seed);
    this.bettingSystem = new BettingSystem();
    this.games = new Map();
    this.registerGames([blackjack, slots, roulette]);
    this.persist();
  }

  registerGames(gameList) {
    gameList.forEach((game) => {
      this.games.set(game.key, game);
    });
  }

  getGames() {
    return Array.from(this.games.values());
  }

  getState() {
    return {
      bankroll: this.bankroll,
      history: [...this.history],
      seed: this.seed,
      settings: { ...this.bettingSystem.settings },
    };
  }

  persist() {
    saveState(STORAGE_KEY, {
      bankroll: this.bankroll,
      history: this.history.slice(-20),
      seed: this.seed,
    });
  }

  resetSession() {
    this.bankroll = 2000;
    this.history = [];
    this.seed = Date.now();
    this.rng = new SeededRNG(this.seed);
    this.persist();
  }

  updateSettings(settings) {
    this.bettingSystem.updateSettings(settings);
  }

  placeBet(gameKey, amount, options = {}) {
    const game = this.games.get(gameKey);
    if (!game) {
      throw new Error('Unknown game.');
    }
    this.bettingSystem.validateBet(amount);
    if (amount > this.bankroll) {
      throw new Error('Insufficient funds.');
    }

    const result = game.playRound(this.rng, amount, options);
    this.seed = this.rng.seed;
    this.bankroll += result.payout;
    this.history.push({
      timestamp: Date.now(),
      ...result,
      bet: amount,
      bankroll: this.bankroll,
    });
    this.persist();
    return result;
  }

  getFairnessSignature() {
    const { seed, value } = this.rng.peek();
    return {
      seed: this.seed,
      algorithm: 'LCG 1664525/1013904223/2^32',
      nextSeed: seed,
      preview: value,
    };
  }
}
