import { isCloudSync, loadState, saveState, resetState } from './firebase-service.js';
import {
  renderGrid,
  markCardOpened,
  renderProgress,
  openLetter,
  initDialog,
  showToast,
  initSnow,
} from './ui.js';

const params = new URLSearchParams(location.search);
const rawKey = (params.get('key') ?? '').trim();
const userKey = /^[A-Za-z0-9_-]{1,64}$/.test(rawKey) ? rawKey : 'default-user';
const isAdmin = params.get('admin') === 'true';

const grid = document.getElementById('grid');
const progress = document.getElementById('progress');
const dialog = document.getElementById('letter');
const toasts = document.getElementById('toasts');
const resetButton = document.getElementById('reset-progress');
const syncStatus = document.getElementById('sync-status');

let messages = [];
let state = { openedDays: [], lastOpenedDate: null };
let saving = false;

function todayISO() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

async function handleCardClick(day) {
  const message = messages.find((item) => item.day === day);
  if (!message) return;

  if (state.openedDays.includes(day)) {
    openLetter(dialog, message);
    return;
  }

  const today = todayISO();
  if (!isAdmin && state.lastOpenedDate === today) {
    showToast(toasts, 'На сегодня огонёк уже зажжён. Возвращайся за новым теплом завтра');
    return;
  }

  if (saving) return;
  saving = true;
  const next = { openedDays: [...state.openedDays, day], lastOpenedDate: today };
  try {
    await saveState(userKey, next);
  } catch (error) {
    console.error('Не удалось сохранить прогресс:', error);
    showToast(toasts, 'Не удалось сохранить прогресс. Проверь соединение и попробуй ещё раз.');
    return;
  } finally {
    saving = false;
  }

  state = next;
  markCardOpened(grid, day);
  renderProgress(progress, state.openedDays.length, messages.length);
  openLetter(dialog, message);
}

async function handleReset() {
  if (!confirm('Сбросить весь прогресс? Все огоньки погаснут.')) return;
  try {
    await resetState(userKey);
  } catch (error) {
    console.error('Не удалось сбросить прогресс:', error);
    showToast(toasts, 'Не удалось сбросить прогресс. Попробуй ещё раз.');
    return;
  }
  state = { openedDays: [], lastOpenedDate: null };
  renderGrid(grid, messages, state.openedDays, handleCardClick);
  renderProgress(progress, 0, messages.length);
  showToast(toasts, 'Прогресс сброшен. Лес снова ждёт твоих огоньков.');
}

initSnow(document.getElementById('snow'));
initDialog(dialog, document.getElementById('letter-close'));
resetButton.hidden = !isAdmin;
resetButton.addEventListener('click', handleReset);
syncStatus.textContent = isCloudSync
  ? 'Прогресс синхронизируется между устройствами через Firebase.'
  : 'Firebase не настроен — прогресс хранится только в этом браузере.';

try {
  const [loadedMessages, loadedState] = await Promise.all([
    fetch('data/messages.json').then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    }),
    loadState(userKey).catch((error) => {
      console.error('Не удалось загрузить прогресс:', error);
      showToast(toasts, 'Не удалось загрузить прогресс из облака. Начинаем с чистого листа.');
      return { openedDays: [], lastOpenedDate: null };
    }),
  ]);
  messages = loadedMessages;
  state = loadedState;
  renderGrid(grid, messages, state.openedDays, handleCardClick);
  renderProgress(progress, state.openedDays.length, messages.length);
} catch (error) {
  console.error('Не удалось загрузить письма:', error);
  const notice = document.createElement('p');
  notice.className = 'grid__error';
  notice.textContent = 'Не удалось загрузить письма. Обнови страницу или проверь, что сайт открыт через веб-сервер.';
  grid.replaceChildren(notice);
}