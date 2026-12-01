import { getScene } from './scenes.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

const WIDE_DAYS = new Set([1, 12, 20, 27]);
const TALL_DAYS = new Set([6, 18, 25]);

function makeIcon(symbolId, className) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', className);
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', `#${symbolId}`);
  svg.append(use);
  return svg;
}

function setCardState(button, isOpened) {
  const day = button.dataset.day;
  button.classList.toggle('card--open', isOpened);
  button.setAttribute(
    'aria-label',
    isOpened
      ? `День ${day}, огонёк зажжён. Перечитать письмо`
      : `День ${day}, закрыто. Открыть письмо`,
  );
}

export function renderGrid(container, messages, openedDays, onCardClick) {
  const opened = new Set(openedDays);
  const fragment = document.createDocumentFragment();

  for (const message of messages) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'card';
    if (WIDE_DAYS.has(message.day)) button.classList.add('card--wide');
    if (TALL_DAYS.has(message.day)) button.classList.add('card--tall');
    button.dataset.day = String(message.day);

    const number = document.createElement('span');
    number.className = 'card__day';
    number.textContent = message.day;

    button.append(number, makeIcon('icon-flame', 'card__flame'));
    setCardState(button, opened.has(message.day));
    button.addEventListener('click', () => onCardClick(message.day));
    fragment.append(button);
  }

  container.replaceChildren(fragment);
}

export function markCardOpened(container, day) {
  const button = container.querySelector(`[data-day="${day}"]`);
  if (button) setCardState(button, true);
}

export function renderProgress(element, count, total) {
  element.textContent = `Зажжено огоньков: ${count} из ${total}`;
}

export function openLetter(dialog, message) {
  dialog.querySelector('#letter-scene').innerHTML = getScene(message.day);
  dialog.querySelector('#letter-day').textContent = `День ${message.day} декабря`;
  dialog.querySelector('#letter-title').textContent = message.title;

  const paragraphs = Array.isArray(message.text)
    ? message.text
    : String(message.text).split(/\n{2,}/);
  const body = dialog.querySelector('#letter-body');
  body.replaceChildren(
    ...paragraphs.map((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      return p;
    }),
  );

  const link = dialog.querySelector('#letter-link');
  const url = typeof message.link === 'string' ? message.link.trim() : '';
  if (url && /^https?:\/\//i.test(url)) {
    link.href = url;
    link.textContent = (message.linkText || '').trim() || 'Открыть ссылку';
    link.hidden = false;
  } else {
    link.hidden = true;
    link.removeAttribute('href');
  }

  dialog.showModal();
}

export function initDialog(dialog, closeButton) {
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

export function showToast(container, message) {
  while (container.children.length >= 3) {
    container.firstElementChild.remove();
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.append(toast);

  setTimeout(() => toast.classList.add('toast--out'), 3600);
  setTimeout(() => toast.remove(), 4000);
}

export function initSnow(canvas) {
  const ctx = canvas.getContext('2d');
  const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
  let flakes = [];
  let rafId = null;
  let width = 0;
  let height = 0;

  function spawn(anywhere) {
    return {
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -6,
      r: 0.8 + Math.random() * 2.2,
      speed: 0.25 + Math.random() * 0.7,
      drift: Math.random() * Math.PI * 2,
      driftSpeed: 0.002 + Math.random() * 0.004,
      alpha: 0.25 + Math.random() * 0.5,
    };
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(140, (width * height) / 14000));
    flakes = Array.from({ length: count }, () => spawn(true));
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#EAEFEA';
    for (const flake of flakes) {
      flake.y += flake.speed;
      flake.drift += flake.driftSpeed;
      flake.x += Math.sin(flake.drift) * 0.3;
      if (flake.y > height + 6) Object.assign(flake, spawn(false));
      if (flake.x > width + 6) flake.x = -6;
      else if (flake.x < -6) flake.x = width + 6;
      ctx.globalAlpha = flake.alpha;
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(tick);
  }

  function start() {
    if (rafId === null && !motionQuery.matches && !document.hidden) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    ctx.clearRect(0, 0, width, height);
  }

  resize();
  start();
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  motionQuery.addEventListener('change', () => (motionQuery.matches ? stop() : start()));
}