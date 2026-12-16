// Загрузка локальных данных (услуги, проекты, отзывы) и состояния секций.
import { loadJSON } from './api.js';
import { setServices } from './services.js';
import { setProjects } from './projects.js';
import { setReviews } from './reviews.js';

// Для каждой секции: где текст состояния, кнопка «Повторить» и блок с содержимым
const sections = {
  services: { status: '#services-status', retry: '#services-retry', box: '#services-list' },
  projects: { status: '#projects-status', retry: '#projects-retry', box: '#projects-content' },
  reviews: { status: '#reviews-status', retry: '#reviews-retry', box: '#reviews-slider' }
};

let loading = false;   // флаг: идёт ли загрузка прямо сейчас

// type: 'loading', 'error', 'empty' или 'success'
function showState(name, type, message = '') {
  const section = sections[name];
  const status = document.querySelector(section.status);
  const retry = document.querySelector(section.retry);
  const box = document.querySelector(section.box);

  status.textContent = message;
  status.classList.toggle('error', type === 'error');
  status.hidden = type === 'success';       // при успехе текст состояния не нужен
  retry.hidden = type !== 'error';          // «Повторить» только при ошибке
  box.hidden = type !== 'success';          // содержимое видно только при успехе
}

function showAll(type, message) {
  for (const name in sections) {
    showState(name, type, message);
  }
}

// Файл должен содержать массив, иначе считаем данные неверными
function checkArray(data) {
  if (!Array.isArray(data)) {
    throw new Error('Неверный формат данных');
  }
  return data;
}

// Загружаем три файла одновременно. Если упал хотя бы один, Promise.all отклоняется целиком.
async function loadContent() {
  const [projects, services, reviews] = await Promise.all([
    loadJSON('projects.json'),
    loadJSON('services.json'),
    loadJSON('reviews.json')
  ]);
  return {
    projects: checkArray(projects),
    services: checkArray(services),
    reviews: checkArray(reviews)
  };
}

// Показывает результат для одной секции: пустой массив это Empty, иначе Success
function applyList(name, list, setter, emptyText) {
  setter(list);
  if (list.length === 0) {
    showState(name, 'empty', emptyText);
  } else {
    showState(name, 'success');
  }
}

export async function reload() {
  if (loading) return;                      // загрузка уже идёт: второй запрос не создаём
  loading = true;
  showAll('loading', 'Загрузка...');

  try {
    const data = await loadContent();
    applyList('services', data.services, setServices, 'Услуг пока нет');
    applyList('projects', data.projects, setProjects, 'Проектов пока нет');
    applyList('reviews', data.reviews, setReviews, 'Отзывов пока нет');
  } catch (error) {
    showAll('error', 'Не удалось загрузить данные: ' + error.message);
  } finally {
    loading = false;
  }
}

// Одна функция на все кнопки «Повторить» этого блока
export function initContent() {
  const buttons = document.querySelectorAll('.retry-button:not(#blog-retry)');
  for (const button of buttons) {
    button.addEventListener('click', reload);
  }
}
