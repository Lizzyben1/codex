import { formatCurrency } from '../utils.js';

const RED_NUMBERS = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);

export const spinWheel = (rng) => {
  const value = Math.floor(rng.range(0, 37));
  const color = value === 0 ? 'green' : RED_NUMBERS.has(value) ? 'red' : 'black';
  return { value, color };
};

export const resolveBet = (betType, betValue, spinResult, wager) => {
  if (betType === 'color') {
    if (spinResult.value === 0) return { outcome: 'lose', payout: -wager };
    const win = spinResult.color === betValue;
    return { outcome: win ? 'win' : 'lose', payout: win ? wager : -wager };
  }
  if (betType === 'number') {
    const win = Number(betValue) === spinResult.value;
    return { outcome: win ? 'win' : 'lose', payout: win ? wager * 35 : -wager };
  }
  return { outcome: 'lose', payout: -wager };
};

export const roulette = {
  key: 'roulette',
  name: 'Roulette',
  description: 'Bet on numbers or colors and watch the wheel spin!',
  playRound: (rng, bet, config = { betType: 'color', betValue: 'red' }) => {
    const spinResult = spinWheel(rng);
    const { outcome, payout } = resolveBet(config.betType, config.betValue, spinResult, bet);
    return {
      game: 'Roulette',
      outcome,
      payout,
      detail: `Wheel landed on ${spinResult.value} (${spinResult.color}).`,
      spinResult,
      config,
      summary: `${outcome === 'win' ? 'Won' : 'Lost'} ${formatCurrency(Math.abs(payout))}`,
    };
  },
};
