// Точка входа: подключает модули и запускает приложение.
import { initTheme } from './theme.js';
import { initFAQ } from './faq.js';
import { initProfile } from './profile.js';
import { initForm } from './form.js';
import { initProjects } from './projects.js';
import { initReviews } from './reviews.js';
import { initContent, reload } from './content.js';
import { initBlog, loadBlog } from './blog.js';

// Счётчик загрузок страницы в этой вкладке (sessionStorage)
function initVisits() {
  const visits = Number(sessionStorage.getItem('visits') ?? 0) + 1;
  sessionStorage.setItem('visits', String(visits));
  document.querySelector('#visits').textContent = visits;
}

async function init() {
  // 1. Обработчики и данные, которым сеть не нужна. Каждый init вызывается один раз.
  initTheme();
  initFAQ();
  initProfile();
  initForm();
  initVisits();
  initProjects();      // фильтры восстанавливаются до первой отрисовки
  initReviews();
  initContent();
  initBlog();

  // 2. Загрузка данных. allSettled ждёт оба запроса, даже если один из них упал.
  await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);
