import { resolveBet } from '../src/games/roulette.js';

describe('roulette odds', () => {
  it('pays 1:1 for correct color', () => {
    const outcome = resolveBet('color', 'red', { value: 5, color: 'red' }, 100);
    expect(outcome).toEqual({ outcome: 'win', payout: 100 });
  });

  it('pays 35:1 for correct number', () => {
    const outcome = resolveBet('number', '7', { value: 7, color: 'red' }, 10);
    expect(outcome).toEqual({ outcome: 'win', payout: 350 });
  });

  it('loses when color mismatches', () => {
    const outcome = resolveBet('color', 'black', { value: 3, color: 'red' }, 40);
    expect(outcome).toEqual({ outcome: 'lose', payout: -40 });
  });
});
