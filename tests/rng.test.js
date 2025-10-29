import { SeededRNG } from '../src/utils.js';

describe('SeededRNG', () => {
  it('produces deterministic sequences for the same seed', () => {
    const a = new SeededRNG(12345);
    const b = new SeededRNG(12345);
    const seqA = Array.from({ length: 3 }, () => a.next());
    const seqB = Array.from({ length: 3 }, () => b.next());
    expect(seqA).toEqual(seqB);
  });

  it('peek does not advance the sequence', () => {
    const rng = new SeededRNG(999);
    const peeked = rng.peek();
    const next = rng.next();
    expect(peeked.value).toBeCloseTo(next);
  });
});
