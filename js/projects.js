// Проекты: данные приходят из data/projects.json, дальше поиск, фильтры, сортировка, избранное.
import { readStorage, saveStorage } from './storage.js';
import { debounce } from './utils.js';

let projects = [];            // сюда попадают данные после загрузки
let query = '';               // текст из поля поиска
let category = 'all';
let technology = 'all';
let sortBy = 'default';
let limit = 4;
let onlyFavorites = false;    // показывать только избранные
let favorites = readStorage('favorites', []);   // id избранных проектов

const allowedCategories = ['all', 'landing', 'shop', 'app'];
const allowedTechnologies = ['all', 'HTML', 'CSS', 'JavaScript', 'React'];
const allowedSorts = ['default', 'title-asc', 'title-desc', 'rating', 'year'];

const projectsList = document.querySelector('#projects-list');
const countElement = document.querySelector('#count');
const showMoreButton = document.querySelector('#show-more');
const emptyState = document.querySelector('#empty-state');
const searchInput = document.querySelector('#project-search');
const clearSearchButton = document.querySelector('#clear-search');
const categoryButtons = document.querySelectorAll('.category');

function createProjectCard(project) {
  const card = document.createElement('article');
  card.classList.add('project-card');

  const image = document.createElement('img');
  image.classList.add('project-image');
  image.src = project.image;
  image.alt = 'Проект ' + project.title;

  const info = document.createElement('div');
  info.classList.add('project-info');

  const title = document.createElement('h3');
  title.textContent = project.title;

  const description = document.createElement('p');
  description.textContent = project.description;

  const tags = document.createElement('div');
  tags.classList.add('project-tags');
  project.technologies.forEach(function (tech) {
    const tag = document.createElement('span');
    tag.textContent = tech;
    tags.appendChild(tag);
  });

  const footer = document.createElement('div');
  footer.classList.add('project-footer');

  const rating = document.createElement('span');
  rating.classList.add('project-rating');
  rating.textContent = '★'.repeat(project.rating) + '☆'.repeat(5 - project.rating);

  const year = document.createElement('span');
  year.textContent = project.year;

  footer.appendChild(rating);
  footer.appendChild(year);

  info.appendChild(title);
  info.appendChild(description);
  info.appendChild(tags);
  info.appendChild(footer);

  card.appendChild(image);
  card.appendChild(info);

  // лаб. 14: кнопка-сердечко (хранится только id проекта)
  const isFavorite = favorites.includes(project.id);
  const heart = document.createElement('button');
  heart.type = 'button';
  heart.classList.add('favorite-button');
  heart.textContent = isFavorite ? '♥' : '♡';
  heart.setAttribute('aria-pressed', String(isFavorite));
  heart.setAttribute('aria-label', 'Избранное: ' + project.title);
  heart.addEventListener('click', function () {
    toggleFavorite(project.id);
  });
  card.appendChild(heart);

  return card;
}

function renderProjects(list, limit = 4) {
  projectsList.textContent = '';               // очищаем контейнер, чтобы карточки не дублировались
  const visible = list.slice(0, limit);        // берём первые limit проектов
  visible.forEach(function (project) {
    projectsList.appendChild(createProjectCard(project));
  });
}

function filterProjects(list, category = 'all') {
  if (category === 'all') {
    return list;
  }
  return list.filter(function (project) {
    return project.category === category;
  });
}

function filterByTechnology(list, technology = 'all') {
  if (technology === 'all') {
    return list;
  }
  return list.filter(function (project) {
    return project.technologies.includes(technology);
  });
}

function sortProjects(list, sortBy = 'default') {
  const copy = [...list];                      // Spread: исходный массив не меняем
  if (sortBy === 'title-asc') {
    copy.sort(function (a, b) { return a.title.localeCompare(b.title); });
  } else if (sortBy === 'title-desc') {
    copy.sort(function (a, b) { return b.title.localeCompare(a.title); });
  } else if (sortBy === 'rating') {
    copy.sort(function (a, b) { return b.rating - a.rating; });
  } else if (sortBy === 'year') {
    copy.sort(function (a, b) { return b.year - a.year; });
  }
  return copy;
}

function searchProjects(list, query = '') {
  const text = query.trim().toLowerCase();   // убираем пробелы и приводим к нижнему регистру
  return list.filter(function (project) {
    return project.title.toLowerCase().includes(text) ||
      project.description.toLowerCase().includes(text) ||
      project.technologies.some(function (tech) {
        return tech.toLowerCase().includes(text);
      });
  });
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(function (item) {   // убираем этот id
      return item !== id;
    });
  } else {
    favorites.push(id);                              // добавляем id
  }
  saveStorage('favorites', favorites);
  updateProjects();                                  // перерисовываем карточки и счётчик
}

function filterFavorites(list) {
  return onlyFavorites
    ? list.filter(function (project) {
        return favorites.includes(project.id);
      })
    : list;
}

// Счётчик показывает ВСЕ избранные (не только те, что прошли фильтры)
function updateFavoritesButton() {
  const button = document.querySelector('#favorites-toggle');
  document.querySelector('#favorites-count').textContent = favorites.length;
  button.classList.toggle('active', onlyFavorites);
  button.setAttribute('aria-pressed', String(onlyFavorites));
}


function updateCounter(count) {
  const shown = Math.min(count, limit);        // показано не больше, чем limit
  countElement.textContent = 'Найдено: ' + count + ' из ' + projects.length + ' · Показано: ' + shown;
}

function updateEmptyState(list) {
  emptyState.classList.toggle('hidden', list.length !== 0);        // сообщение только при 0 проектов
  showMoreButton.classList.toggle('hidden', limit >= list.length); // кнопка скрыта, если показано всё
}

// Единое обновление: поиск, категория, технология, избранное, сортировка, вывод
function updateProjects() {
  const bySearch = searchProjects(projects, query);
  const byCategory = filterProjects(bySearch, category);
  const byTechnology = filterByTechnology(byCategory, technology);
  const byFavorites = filterFavorites(byTechnology);
  const sorted = sortProjects(byFavorites, sortBy);
  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
  updateFavoritesButton();
}

function saveFilters() {
  saveStorage('filters', { category: category, technology: technology, sortBy: sortBy });
}

// Показываем на странице то, что лежит в переменных состояния
function showFiltersOnPage() {
  categoryButtons.forEach(function (button) {
    button.classList.toggle('active', button.dataset.category === category);
  });
  document.querySelector('#tech').value = technology;
  document.querySelector('#sort').value = sortBy;
}

// Восстановление фильтров делаем до первой отрисовки
function restoreFilters() {
  const savedFilters = readStorage('filters', {});
  if (allowedCategories.includes(savedFilters.category)) {
    category = savedFilters.category;
  }
  if (allowedTechnologies.includes(savedFilters.technology)) {
    technology = savedFilters.technology;
  }
  if (allowedSorts.includes(savedFilters.sortBy)) {
    sortBy = savedFilters.sortBy;
  }
  showFiltersOnPage();
}

// Получает новый массив проектов и перерисовывает список
export function setProjects(list) {
  projects = list;
  limit = 4;
  updateProjects();
}

// Обработчики ставим один раз при запуске приложения
export function initProjects() {
  restoreFilters();                  // фильтры восстановлены до первой отрисовки

  categoryButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      category = button.dataset.category;
      limit = 4;
      showFiltersOnPage();
      saveFilters();
      updateProjects();
    });
  });

  document.querySelector('#tech').addEventListener('change', function (event) {
    technology = event.target.value;
    limit = 4;
    saveFilters();
    updateProjects();
  });

  document.querySelector('#sort').addEventListener('change', function (event) {
    sortBy = event.target.value;
    limit = 4;
    saveFilters();
    updateProjects();
  });

  showMoreButton.addEventListener('click', function () {
    limit = limit + 4;
    updateProjects();
  });

  document.querySelector('#favorites-toggle').addEventListener('click', function () {
    onlyFavorites = !onlyFavorites;
    limit = 4;                       // при смене режима снова показываем первые 4
    updateProjects();
  });

  // Поиск с Debounce: состояние меняем сразу, рендер откладываем на 300 мс
  const delayedUpdate = debounce(updateProjects, 300);
  searchInput.addEventListener('input', function () {
    query = searchInput.value;
    limit = 4;
    delayedUpdate();
  });

  clearSearchButton.addEventListener('click', function () {
    searchInput.value = '';
    query = '';
    limit = 4;
    updateProjects();                // сразу, без задержки
    searchInput.focus();
  });
}
