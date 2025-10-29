export class SeededRNG {
  constructor(seed = Date.now()) {
    this.initialSeed = seed >>> 0;
    this.seed = this.initialSeed;
  }

  reseed(seed) {
    this.seed = (seed >>> 0) || this.initialSeed;
  }

  peek() {
    const nextSeed = (1664525 * this.seed + 1013904223) % 2 ** 32;
    return { seed: nextSeed, value: nextSeed / 2 ** 32 };
  }

  next() {
    // LCG constants from Numerical Recipes
    const { seed, value } = this.peek();
    this.seed = seed;
    return value;
  }

  range(min = 0, max = 1) {
    return min + this.next() * (max - min);
  }

  pick(array) {
    if (!array.length) return undefined;
    const index = Math.floor(this.range(0, array.length));
    return array[index];
  }
}

export const formatCurrency = (value) =>
  new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(value);

export const loadState = (key, fallback) => {
  if (typeof localStorage === 'undefined') {
    return fallback;
  }
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.warn('Unable to load state', error);
    return fallback;
  }
};

export const saveState = (key, value) => {
  if (typeof localStorage === 'undefined') {
    return;
  }
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn('Unable to persist state', error);
  }
};

export const createElement = (tag, options = {}) => {
  const el = document.createElement(tag);
  Object.entries(options).forEach(([key, val]) => {
    if (key === 'className') {
      el.className = val;
    } else if (key === 'text') {
      el.textContent = val;
    } else if (key === 'html') {
      el.innerHTML = val;
    } else if (key === 'children') {
      val.forEach((child) => child && el.appendChild(child));
    } else if (key === 'attributes') {
      Object.entries(val).forEach(([attr, attrVal]) => {
        el.setAttribute(attr, attrVal);
      });
    } else if (key in el) {
      el[key] = val;
    } else {
      el.setAttribute(key, val);
    }
  });
  return el;
};
