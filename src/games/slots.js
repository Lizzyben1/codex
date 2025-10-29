import { formatCurrency } from '../utils.js';

const REELS = [
  ['🍒', '🍋', '🔔', '🍀', '💎'],
  ['🍒', '🍋', '🔔', '🍀', '💎'],
  ['🍒', '🍋', '🔔', '🍀', '💎'],
];

const PAYOUTS = {
  '🍒🍒🍒': 2,
  '🍋🍋🍋': 3,
  '🔔🔔🔔': 5,
  '🍀🍀🍀': 8,
  '💎💎💎': 12,
};

export const slots = {
  key: 'slots',
  name: 'Lucky Slots',
  description: 'Spin the reels and line up symbols to win!',
  playRound: (rng, bet) => {
    const result = REELS.map((reel) => reel[Math.floor(rng.range(0, reel.length))]);
    const joined = result.join('');
    const multiplier = PAYOUTS[joined] || (new Set(result).size === 2 ? 1 : 0);
    let outcome = 'lose';
    let payout = -bet;
    if (multiplier > 0) {
      outcome = multiplier === 1 ? 'push' : 'win';
      payout = bet * multiplier - bet;
    }
    return {
      game: 'Lucky Slots',
      outcome,
      payout,
      detail: `Reels landed on ${result.join(' | ')} with multiplier x${multiplier}.`,
      reels: result,
      summary: `${outcome === 'win' ? 'Won' : outcome === 'push' ? 'Broke even' : 'Lost'} ${formatCurrency(Math.abs(payout))}`,
    };
  },
};
