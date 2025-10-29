import { createElement } from '../../utils.js';

export const createGameSelector = (games, onSelect) => {
  const container = createElement('div', { className: 'game-selector-buttons' });
  let activeIndex = 0;

  const focusButton = (index) => {
    activeIndex = (index + buttons.length) % buttons.length;
    buttons[activeIndex].focus();
  };

  const buttons = games.map((game, index) => {
    const button = createElement('button', {
      className: 'tab-button',
      text: game.name,
      attributes: {
        role: 'tab',
        'aria-selected': index === 0 ? 'true' : 'false',
        tabindex: index === 0 ? '0' : '-1',
        'data-key': game.key,
        title: game.description,
      },
    });

    button.addEventListener('click', () => onSelect(game));
    button.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        focusButton(activeIndex + 1);
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        focusButton(activeIndex - 1);
      }
    });

    return button;
  });

  buttons.forEach((btn) => container.appendChild(btn));

  const updateSelected = (gameKey) => {
    buttons.forEach((button) => {
      const isSelected = button.dataset.key === gameKey;
      button.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      button.tabIndex = isSelected ? 0 : -1;
      button.classList.toggle('active', isSelected);
    });
  };

  return { element: container, updateSelected };
};
