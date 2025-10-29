import { formatCurrency } from '../utils.js';

const SUITS = ['♠', '♥', '♦', '♣'];
const RANKS = ['A', 'K', 'Q', 'J', '10', '9', '8', '7', '6', '5', '4', '3', '2'];

const valueOf = (card) => {
  const rank = card.rank;
  if (rank === 'A') return 11;
  if (['K', 'Q', 'J'].includes(rank)) return 10;
  return Number(rank);
};

const calculateScore = (hand) => {
  let score = hand.reduce((sum, card) => sum + valueOf(card), 0);
  let aces = hand.filter((card) => card.rank === 'A').length;
  while (score > 21 && aces > 0) {
    score -= 10;
    aces -= 1;
  }
  return score;
};

const drawCard = (rng, deck) => {
  if (!deck.length) {
    throw new Error('Deck is empty.');
  }
  const index = Math.floor(rng.range(0, deck.length));
  const [card] = deck.splice(index, 1);
  return card;
};

const createDeck = () =>
  SUITS.flatMap((suit) => RANKS.map((rank) => ({ suit, rank })));

export const blackjack = {
  key: 'blackjack',
  name: 'Blackjack',
  description: 'Beat the dealer without busting.',
  playRound: (rng, bet) => {
    const deck = createDeck();
    const playerHand = [drawCard(rng, deck), drawCard(rng, deck)];
    const dealerHand = [drawCard(rng, deck), drawCard(rng, deck)];

    while (calculateScore(playerHand) < 17) {
      playerHand.push(drawCard(rng, deck));
    }

    while (calculateScore(dealerHand) < 17) {
      dealerHand.push(drawCard(rng, deck));
    }

    const playerScore = calculateScore(playerHand);
    const dealerScore = calculateScore(dealerHand);

    let outcome = 'push';
    let payout = 0;
    if (playerScore > 21) {
      outcome = 'lose';
      payout = -bet;
    } else if (dealerScore > 21 || playerScore > dealerScore) {
      outcome = 'win';
      payout = bet;
    } else if (playerScore < dealerScore) {
      outcome = 'lose';
      payout = -bet;
    }

    const detail = `Player ${playerScore} vs Dealer ${dealerScore}.`;

    return {
      game: 'Blackjack',
      outcome,
      payout,
      detail,
      playerHand,
      dealerHand,
      summary: `${outcome === 'win' ? 'Won' : outcome === 'lose' ? 'Lost' : 'Pushed'} ${formatCurrency(Math.abs(payout))}`,
    };
  },
};
