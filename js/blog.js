// Блог: статьи и авторы приходят с JSONPlaceholder, комментарии подгружаются по кнопке.
import { requestJSON } from './api.js';

const API = 'https://jsonplaceholder.typicode.com';
const STEP = 6;                  // сколько статей показываем за раз

let posts = [];
let users = [];
let query = '';
let authorId = 'all';
let limit = STEP;
let loading = false;             // идёт ли загрузка статей и авторов

const list = document.querySelector('#blog-list');
const status = document.querySelector('#blog-status');
const retryButton = document.querySelector('#blog-retry');
const moreButton = document.querySelector('#blog-more');
const searchInput = document.querySelector('#blog-search');
const authorSelect = document.querySelector('#blog-author');

// Состояние только блока блога: ошибка здесь не прячет остальные секции
function showState(type, message = '') {
  status.textContent = message;
  status.classList.toggle('error', type === 'error');
  status.hidden = type === 'success';
  retryButton.hidden = type !== 'error';
  list.hidden = type !== 'success';
  if (type !== 'success') moreButton.hidden = true;
}

// Поиск по заголовку и тексту + фильтр по автору
export function filterPosts(items, text = '', author = 'all') {
  const search = text.trim().toLowerCase();
  return items.filter(function (post) {
    const byAuthor = author === 'all' || post.userId === Number(author);
    const byText = post.title.toLowerCase().includes(search) ||
      post.body.toLowerCase().includes(search);
    return byAuthor && byText;
  });
}

function findAuthorName(id) {
  const user = users.find(function (item) {
    return item.id === id;
  });
  return user ? user.name : 'Неизвестный автор';
}

// ===== Комментарии к одной статье =====
function createCommentItem(comment) {
  const item = document.createElement('li');
  const name = document.createElement('strong');
  name.textContent = comment.name;
  const email = document.createElement('span');
  email.textContent = comment.email;
  const body = document.createElement('p');
  body.textContent = comment.body;
  item.append(name, email, body);
  return item;
}

function createBlogCard(post) {
  const card = document.createElement('article');
  card.classList.add('blog-card');

  const title = document.createElement('h3');
  title.textContent = post.title;

  const author = document.createElement('p');
  author.classList.add('blog-author');
  author.textContent = findAuthorName(post.userId);

  const body = document.createElement('p');
  body.textContent = post.body;

  const button = document.createElement('button');
  button.type = 'button';
  button.classList.add('button', 'button-outline');
  button.textContent = 'Читать подробнее';

  // у каждой карточки своё место для состояний и своего списка комментариев
  const commentStatus = document.createElement('p');
  commentStatus.classList.add('content-status');
  commentStatus.hidden = true;

  const commentRetry = document.createElement('button');
  commentRetry.type = 'button';
  commentRetry.classList.add('button', 'button-outline');
  commentRetry.textContent = 'Повторить';
  commentRetry.hidden = true;

  const comments = document.createElement('ul');
  comments.classList.add('comments');

  let commentsLoading = false;    // защита от параллельных запросов для этой карточки
  let commentsLoaded = false;

  async function loadComments() {
    if (commentsLoading) return;
    commentsLoading = true;
    commentStatus.hidden = false;
    commentStatus.classList.remove('error');
    commentStatus.textContent = 'Загрузка комментариев...';
    commentRetry.hidden = true;
    button.disabled = true;

    try {
      const data = await requestJSON(API + '/posts/' + post.id + '/comments');
      comments.replaceChildren();
      if (data.length === 0) {
        commentStatus.textContent = 'Комментариев пока нет';
      } else {
        for (const comment of data) {
          comments.appendChild(createCommentItem(comment));
        }
        commentStatus.hidden = true;
      }
      commentsLoaded = true;
      button.textContent = 'Скрыть комментарии';
    } catch (error) {
      commentStatus.classList.add('error');
      commentStatus.textContent = 'Не удалось загрузить комментарии: ' + error.message;
      commentRetry.hidden = false;
    } finally {
      commentsLoading = false;
      button.disabled = false;
    }
  }

  button.addEventListener('click', function () {
    if (commentsLoaded) {
      // комментарии уже есть: просто прячем или показываем, без нового запроса
      const hide = !comments.hidden;
      comments.hidden = hide;
      commentStatus.hidden = true;
      button.textContent = hide ? 'Читать подробнее' : 'Скрыть комментарии';
    } else {
      loadComments();
    }
  });
  commentRetry.addEventListener('click', loadComments);

  card.append(title, author, body, button, commentStatus, commentRetry, comments);
  return card;
}

// ===== Вывод списка =====
function renderBlog() {
  const filtered = filterPosts(posts, query, authorId);
  list.replaceChildren();                      // очищаем, чтобы карточки не дублировались

  if (filtered.length === 0) {
    status.textContent = 'Статей не найдено';
    status.classList.remove('error');
    status.hidden = false;
    moreButton.hidden = true;
    return;
  }

  status.hidden = true;
  for (const post of filtered.slice(0, limit)) {
    list.appendChild(createBlogCard(post));
  }
  moreButton.hidden = limit >= filtered.length;
}

// Список авторов для select берём из загруженных пользователей
function fillAuthors() {
  authorSelect.replaceChildren();
  const all = document.createElement('option');
  all.value = 'all';
  all.textContent = 'Все авторы';
  authorSelect.appendChild(all);
  for (const user of users) {
    const option = document.createElement('option');
    option.value = user.id;
    option.textContent = user.name;
    authorSelect.appendChild(option);
  }
  authorSelect.value = authorId;
}

export async function loadBlog() {
  if (loading) return;
  loading = true;
  showState('loading', 'Загрузка статей...');

  try {
    // статьи и авторы нужны вместе, поэтому грузим одновременно
    const [postsData, usersData] = await Promise.all([
      requestJSON(API + '/posts'),
      requestJSON(API + '/users')
    ]);
    posts = postsData;
    users = usersData;
    limit = STEP;
    fillAuthors();

    if (posts.length === 0) {
      showState('empty', 'Статей пока нет');
    } else {
      showState('success');
      renderBlog();
    }
  } catch (error) {
    showState('error', 'Не удалось загрузить блог: ' + error.message);
  } finally {
    loading = false;
  }
}

export function initBlog() {
  searchInput.addEventListener('input', function () {
    query = searchInput.value;
    limit = STEP;
    if (posts.length > 0) renderBlog();
  });
  authorSelect.addEventListener('change', function () {
    authorId = authorSelect.value;
    limit = STEP;
    if (posts.length > 0) renderBlog();
  });
  moreButton.addEventListener('click', function () {
    limit = limit + STEP;
    renderBlog();
  });
  retryButton.addEventListener('click', loadBlog);
}
