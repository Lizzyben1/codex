import { createElement } from '../../utils.js';

export const createSettingsPanel = (initialSettings, { onUpdate, onReset, onShowStats }) => {
  const minBetInput = createElement('input', {
    type: 'number',
    min: '1',
    value: initialSettings.minBet,
    id: 'min-bet-input',
  });
  const maxBetInput = createElement('input', {
    type: 'number',
    min: '1',
    value: initialSettings.maxBet,
    id: 'max-bet-input',
  });
  const autoplayInput = createElement('input', {
    type: 'number',
    min: '0',
    max: '50',
    value: initialSettings.autoplayRounds,
    id: 'autoplay-input',
  });
  const responsibleToggle = createElement('input', {
    type: 'checkbox',
    checked: initialSettings.responsibleReminders,
    id: 'responsible-toggle',
  });

  const form = createElement('form', {
    className: 'settings-form',
    children: [
      createElement('h2', { text: 'Settings', attributes: { tabindex: '0' } }),
      createElement('label', {
        attributes: { for: 'min-bet-input' },
        text: 'Minimum Bet',
      }),
      minBetInput,
      createElement('label', {
        attributes: { for: 'max-bet-input' },
        text: 'Maximum Bet',
      }),
      maxBetInput,
      createElement('label', {
        attributes: { for: 'autoplay-input' },
        text: 'Autoplay Rounds',
      }),
      autoplayInput,
      createElement('label', {
        className: 'toggle',
        children: [
          responsibleToggle,
          createElement('span', { text: 'Responsible reminders' }),
        ],
      }),
      createElement('div', {
        className: 'settings-actions',
        children: [
          createElement('button', { type: 'submit', className: 'primary-button', text: 'Save' }),
          createElement('button', {
            type: 'button',
            className: 'ghost-button',
            text: 'Reset Session',
            onClick: () => onReset?.(),
          }),
          createElement('button', {
            type: 'button',
            className: 'ghost-button',
            text: 'Show Stats',
            onClick: () => onShowStats?.(),
          }),
        ],
      }),
      createElement('p', {
        className: 'responsible-reminder',
        text: 'Remember to take breaks. Gambling should remain fun and within your limits.',
      }),
    ],
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const updated = {
      minBet: Number(minBetInput.value),
      maxBet: Number(maxBetInput.value),
      autoplayRounds: Number(autoplayInput.value),
      responsibleReminders: responsibleToggle.checked,
    };
    onUpdate?.(updated);
  });

  return { element: form };
};
