import { loadState, saveState } from './utils.js';

const DEFAULT_SETTINGS = {
  minBet: 5,
  maxBet: 500,
  autoplayRounds: 0,
  responsibleReminders: true,
};

export class BettingSystem {
  constructor(storageKey = 'arcade-royale::settings') {
    this.storageKey = storageKey;
    this.settings = {
      ...DEFAULT_SETTINGS,
      ...loadState(this.storageKey, {}),
    };
  }

  updateSettings(partial) {
    this.settings = { ...this.settings, ...partial };
    saveState(this.storageKey, this.settings);
  }

  validateBet(amount) {
    const { minBet, maxBet } = this.settings;
    if (Number.isNaN(amount)) {
      throw new Error('Bet must be a number.');
    }
    if (amount < minBet) {
      throw new Error(`Bet must be at least ${minBet}.`);
    }
    if (amount > maxBet) {
      throw new Error(`Bet cannot exceed ${maxBet}.`);
    }
    return true;
  }
}

export const getDefaultSettings = () => ({ ...DEFAULT_SETTINGS });
