import { GameEngine } from '../src/gameEngine.js';

describe('GameEngine bankroll management', () => {
  it('updates bankroll after a winning round', () => {
    const engine = new GameEngine({ initialBankroll: 1000, seed: 123 });
    engine.registerGames([
      {
        key: 'test',
        name: 'Test Game',
        playRound: () => ({
          game: 'Test Game',
          outcome: 'win',
          payout: 50,
          detail: 'Fixed win',
          summary: 'Win 50',
        }),
      },
    ]);

    const result = engine.placeBet('test', 20);

    expect(result.payout).toBe(50);
    expect(engine.getState().bankroll).toBe(1050);
    expect(engine.getState().history).toHaveLength(1);
  });

  it('prevents betting more than bankroll', () => {
    const engine = new GameEngine({ initialBankroll: 30, seed: 42 });
    expect(() => engine.placeBet('blackjack', 100)).toThrow('Insufficient funds.');
  });
});
