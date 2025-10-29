import { createElement, formatCurrency } from '../../utils.js';

export const createBankrollDisplay = () => {
  const valueEl = createElement('div', { className: 'bankroll-value', text: formatCurrency(0) });
  const statusEl = createElement('div', { className: 'bankroll-status', text: 'Ready to play!' });
  const container = createElement('div', {
    className: 'panel bankroll-panel',
    children: [
      createElement('h2', { text: 'Bankroll', attributes: { tabindex: '0' } }),
      valueEl,
      statusEl,
    ],
  });

  const update = (bankroll, lastResult = null) => {
    valueEl.textContent = formatCurrency(bankroll);
    if (!lastResult) {
      statusEl.textContent = 'Place a bet to begin!';
      container.dataset.state = 'neutral';
      return;
    }
    const { outcome, payout, game } = lastResult;
    if (outcome === 'win') {
      statusEl.textContent = `You won ${formatCurrency(payout)} playing ${game}!`;
      container.dataset.state = 'win';
    } else if (outcome === 'lose') {
      statusEl.textContent = `You lost ${formatCurrency(Math.abs(payout))} on ${game}.`;
      container.dataset.state = 'lose';
    } else {
      statusEl.textContent = `Push on ${game}. No change to bankroll.`;
      container.dataset.state = 'neutral';
    }
  };

  return { element: container, update };
};
