import { createElement } from '../../utils.js';

const createRouletteControls = () => {
  const container = createElement('div', { className: 'roulette-controls' });
  const select = createElement('select', {
    id: 'roulette-bet-type',
    children: [
      createElement('option', { value: 'color', text: 'Color' }),
      createElement('option', { value: 'number', text: 'Number' }),
    ],
  });
  const valueInput = createElement('input', {
    id: 'roulette-bet-value',
    type: 'text',
    value: 'red',
    ariaLabel: 'Roulette bet value',
  });

  select.addEventListener('change', () => {
    if (select.value === 'number') {
      valueInput.type = 'number';
      valueInput.value = '7';
    } else {
      valueInput.type = 'text';
      valueInput.value = 'red';
    }
  });

  container.append(select, valueInput);

  return {
    element: container,
    getConfig: () => ({ betType: select.value, betValue: valueInput.value }),
  };
};

const createSlotsControls = () => ({
  element: createElement('div', {
    className: 'slots-controls',
    text: 'Line up matching symbols to win more credits!',
  }),
  getConfig: () => ({}),
});

const createBlackjackControls = () => ({
  element: createElement('div', {
    className: 'blackjack-controls',
    text: 'Automatic hit until 17. Try your luck!',
  }),
  getConfig: () => ({}),
});

const CONTROL_FACTORIES = {
  roulette: createRouletteControls,
  slots: createSlotsControls,
  blackjack: createBlackjackControls,
};

export const createGameControls = ({ onPlay, getAutoplayRounds }) => {
  const form = createElement('form', {
    className: 'panel controls-panel',
    attributes: {
      role: 'form',
      'aria-label': 'Game controls',
    },
  });

  const betInput = createElement('input', {
    type: 'number',
    min: '1',
    value: '25',
    id: 'bet-input',
  });

  const betLabel = createElement('label', {
    attributes: { for: 'bet-input' },
    text: 'Bet amount',
  });

  const playButton = createElement('button', {
    type: 'submit',
    className: 'primary-button',
    text: 'Place Bet',
  });

  const fairnessNotice = createElement('p', {
    className: 'fairness-notice',
    text: 'Fairness: Seeded RNG with public preview.',
  });

  form.append(betLabel, betInput, playButton, fairnessNotice);

  let activeControl = null;
  let activeKey = null;

  const setGame = (gameKey) => {
    if (activeControl) {
      activeControl.element.remove();
    }
    activeKey = gameKey;
    const factory = CONTROL_FACTORIES[gameKey];
    activeControl = factory ? factory() : null;
    if (activeControl) {
      form.insertBefore(activeControl.element, fairnessNotice);
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const bet = Number(betInput.value);
    const config = activeControl?.getConfig?.() ?? {};
    onPlay?.({ bet, gameKey: activeKey, config, rounds: getAutoplayRounds?.() ?? 0 });
  });

  return { element: form, setGame };
};
