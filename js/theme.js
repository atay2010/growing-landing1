// Переключение темы. Выбранная тема хранится в LocalStorage.
const themeButton = document.querySelector('.theme-toggle');

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);   // второй аргумент: true - добавить класс, false - убрать
  themeButton.textContent = dark ? '☀' : '☾';
  themeButton.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
  themeButton.setAttribute('aria-pressed', String(dark));
}

export function initTheme() {
  applyTheme(localStorage.getItem('theme') === 'dark');   // при загрузке берём сохранённую тему

  themeButton.addEventListener('click', function () {
    const dark = !document.body.classList.contains('dark');   // какой станет тема после клика
    applyTheme(dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  });
}
