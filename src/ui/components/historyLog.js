import { createElement, formatCurrency } from '../../utils.js';

const formatEntry = (entry) => {
  const date = new Date(entry.timestamp);
  const status = entry.outcome === 'win' ? '✅' : entry.outcome === 'lose' ? '❌' : '➖';
  return `${status} ${date.toLocaleTimeString()} - ${entry.game}: ${entry.detail} (Bet ${formatCurrency(entry.bet)}, Bankroll ${formatCurrency(entry.bankroll)})`;
};

export const createHistoryLog = () => {
  const list = createElement('ul', { className: 'history-list', attributes: { role: 'log' } });
  const container = createElement('div', {
    className: 'panel history-panel',
    children: [
      createElement('h2', { text: 'History', attributes: { tabindex: '0' } }),
      list,
    ],
  });

  const update = (history) => {
    list.innerHTML = '';
    history.slice().reverse().forEach((entry) => {
      const item = createElement('li', {
        text: formatEntry(entry),
        attributes: { tabindex: '0' },
      });
      list.appendChild(item);
    });
  };

  return { element: container, update };
};
