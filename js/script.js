// ===== Задание 1. Что есть на странице =====
// Блоки страницы: .hero (первый экран), #about (обо мне),
// #statistics (статистика), #contact (форма обратной связи).
// Свойства разработчика: name, position, age, projectCount,
// monthsLearning, isAvailable.

// ===== Задание 2. Объект developer =====
const developer = {
  name: 'Атай',
  position: 'Начинающий веб-разработчик',
  age: 19,
  projectCount: 5,
  monthsLearning: 8,
  isAvailable: true
};
console.log('Имя: ' + developer.name);
console.log('Профессия: ' + developer.position);

// ===== Задание 3. typeof =====
console.log('typeof name: ' + typeof developer.name);                 // string
console.log('typeof age: ' + typeof developer.age);                   // number
console.log('typeof projectCount: ' + typeof developer.projectCount); // number
console.log('typeof isAvailable: ' + typeof developer.isAvailable);   // boolean
// typeof показывает тип значения: строка, число или логическое значение.

// ===== Задание 4. Вложенный объект contacts =====
developer.contacts = {
  email: 'student@example.com',
  phone: '+996700123456',
  city: 'Бишкек'
};
console.log('Email: ' + developer.contacts.email);
console.log('Телефон: ' + developer.contacts.phone);
console.log('Город: ' + developer.contacts.city);

// ===== Задание 5. Квадратные скобки =====
console.log(developer['name']);
console.log(developer['contacts']['city']);
// developer["name"] - ключ написан строкой, берётся свойство name.
// developer[name] - без кавычек JS ищет переменную name, её нет,
// поэтому будет ошибка (а в браузере name - это что-то другое).

// ===== Задание 6. Изменение значений =====
console.log('Было: ' + developer['position'] + ', проектов ' + developer['projectCount'] + ', месяцев ' + developer['monthsLearning']);
developer['position'] = 'JavaScript Developer';
developer['projectCount'] = developer['projectCount'] + 1;
developer['monthsLearning'] = developer['monthsLearning'] + 2;
console.log('Стало: ' + developer['position'] + ', проектов ' + developer['projectCount'] + ', месяцев ' + developer['monthsLearning']);

// ===== Задание 7. Новые свойства =====
developer.status = 'Учусь и работаю';
developer.contacts['telegram'] = '@student_demo';
console.log('Статус: ' + developer.status);
console.log('Telegram: ' + developer.contacts.telegram);

// ===== Задание 8. Оператор in =====
console.log('name' in developer);            // true
console.log('portfolioUrl' in developer);    // false
console.log('contacts' in developer);        // true
console.log('email' in developer.contacts);  // true
// in проверяет, есть ли такой ключ в объекте.
// "email" in developer = false, потому что email лежит
// внутри contacts, а не прямо в developer.

// ===== Задание 9. undefined и null =====
developer.middleName = undefined;
developer.contacts.telegram = null;
console.log('middleName in developer: ' + ('middleName' in developer));      // true
console.log('middleName === undefined: ' + (developer.middleName === undefined)); // true
console.log('telegram in contacts: ' + ('telegram' in developer.contacts));  // true
console.log('telegram === null: ' + (developer.contacts.telegram === null)); // true
// Ключ есть, хотя значение пустое: in даёт true.

// ===== Задание 10. delete =====
developer.tempNote = 'временная заметка';
console.log('tempNote in developer: ' + ('tempNote' in developer));  // true
delete developer.tempNote;
console.log('tempNote in developer: ' + ('tempNote' in developer));  // false
console.log('tempNote: ' + developer.tempNote);                      // undefined
// delete убирает ключ совсем, а null - ключ остаётся, просто значение "пусто".

// ===== Задание 11. Приветствие в .hero =====
document.querySelector('#developer-name').textContent = 'Привет! Я ' + developer.name + ' 👋';

// ===== Задание 12. Должность в .hero =====
document.querySelector('#developer-position').textContent = developer.position;

// ===== Задание 13. Город и email в блоке "Обо мне" =====
document.querySelector('#developer-city').textContent = 'Город: ' + developer.contacts.city;
document.querySelector('#developer-email').textContent = 'Email: ' + developer.contacts.email;

// ===== Задание 14. Статистика =====
document.querySelector('#stat-projects').textContent = developer.projectCount;
document.querySelector('#stat-experience').textContent = developer.monthsLearning;
// #stat-skills не трогаю, там остаётся "—"

// ===== Задание 15. Доступность =====
if (developer.isAvailable === true) {
  document.querySelector('#developer-availability').textContent = 'Открыт к новым проектам';
} else {
  document.querySelector('#developer-availability').textContent = 'Сейчас не принимаю проекты';
}


// ==================================================
// ЛАБОРАТОРНАЯ №9. Массивы и циклы
// ==================================================

// ===== Задание 1. Анализ Growing Landing =====
// Через JS уже выводятся: приветствие, должность, город, email, статистика, доступность.
// Пока статичны: навыки (#skills-list) и карточки услуг (#services-list).
// Объект developer объявлен через const, но свойства ему добавлять можно.

// ===== Задание 2. Массив developer.skills =====
developer.skills = ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma'];
console.log(developer.skills);
// typeof [] даёт "object": массив это тоже объект

// ===== Задание 3. Индексы =====
console.log(developer.skills[0]);                              // HTML
console.log(developer.skills[2]);                              // JavaScript
console.log(developer.skills[developer.skills.length - 1]);    // Figma
// skills[5] нет: индексы идут с 0, поэтому пятый элемент это skills[4]

// ===== Задание 4. Изменяем элемент =====
const oldSkill = developer.skills[2];
developer.skills[2] = 'TypeScript';
console.log('Было: ' + oldSkill + ', стало: ' + developer.skills[2]);
developer.skills[2] = 'JavaScript';   // возвращаем обратно

// ===== Задание 5. length на странице =====
document.querySelector('#skills-count').textContent = developer.skills.length;

// ===== Задание 6. push() =====
const newLength = developer.skills.push('React');   // push возвращает новую длину
console.log('Новая длина: ' + newLength + ', добавлен: ' + developer.skills[developer.skills.length - 1]);

// ===== Задание 7. pop() =====
const removedSkill = developer.skills.pop();        // pop возвращает удалённый элемент
console.log('Удалён: ' + removedSkill);
document.querySelector('#skills-count').textContent = developer.skills.length;

// ===== Задание 8. Цикл for =====
for (let i = 0; i < developer.skills.length; i++) {
  console.log(i + ': ' + developer.skills[i]);
}

// ===== Задание 9. while и for...of =====
let w = 0;
while (w < developer.skills.length) {
  console.log('while: ' + developer.skills[w]);
  w++;   // без этого цикл будет бесконечным
}
for (const skill of developer.skills) {
  console.log('for...of: ' + skill);
}

// ===== Задание 10. Навыки в DOM =====
const skillsList = document.querySelector('#skills-list');
for (let i = 0; i < developer.skills.length; i++) {
  const tag = document.createElement('span');
  tag.textContent = developer.skills[i];
  skillsList.appendChild(tag);
}

// ===== Задание 11. Массив developer.services =====
developer.services = [
  { icon: '◈', value: 'landing', title: 'Лендинги', description: 'Современные одностраничные сайты с понятной структурой.' },
  { icon: '▦', value: 'responsive', title: 'Адаптивная вёрстка', description: 'Аккуратные интерфейсы для телефона, планшета и компьютера.' },
  { icon: '⌘', value: 'interactive', title: 'Интерактивность', description: 'Кнопки, формы и динамические элементы — скоро на JavaScript.' }
];
console.log(developer.services[0].title);
console.log(developer.services.length);
// developer.services.title даёт undefined: services это массив, а title есть у элементов

// ===== Задание 12. Контейнер #services-list =====
// Статичные article удалены из index.html, остался пустой контейнер.

// ===== Задание 14. Четвёртая услуга (push до цикла) =====
// developer.services.push({
//   icon: '⚙',
//   title: 'Веб-приложения',
//   description: 'Разработка интерактивных веб-приложений.'
// });

// ===== Задание 13. Карточки циклом =====
const servicesList = document.querySelector('#services-list');
for (let i = 0; i < developer.services.length; i++) {
  const card = document.createElement('article');
  card.classList.add('service-card');

  const icon = document.createElement('span');
  icon.classList.add('service-icon');
  icon.textContent = developer.services[i].icon;

  const number = document.createElement('span');
  number.classList.add('card-number');
  number.textContent = String(i + 1).padStart(2, '0');

  const title = document.createElement('h3');
  title.textContent = developer.services[i].title;

  const description = document.createElement('p');
  description.textContent = developer.services[i].description;

  const arrow = document.createElement('span');
  arrow.classList.add('card-arrow');
  arrow.textContent = '↗';

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(arrow);
  servicesList.appendChild(card);
}

// ===== Задание 15. Проверка =====
// Название услуги меняется в массиве и после перезагрузки меняется карточка.
// Массив после отрисовки сам DOM не обновляет, поэтому дальше (лаба 10)
// вызываем функции отрисовки ещё раз


// ==================================================
// ЛАБОРАТОРНАЯ №10. Функции
// ==================================================

// ===== Задание 1. Function Declaration: sayHello() =====
function sayHello() {
  console.log('Привет, Growing Landing!');
}
sayHello();
sayHello();

// ===== Задание 2. Параметр и аргумент: greet(name) =====
// name - параметр, "Айбек" и "Алина" - аргументы
function greet(name) {
  console.log('Привет, ' + name);
}
greet('Айбек');
greet('Алина');

// ===== Задание 3. Несколько параметров: calculateTotal() =====
function calculateTotal(price, quantity) {
  return price * quantity;
}
const total = calculateTotal(500, 3);
console.log(total); // 1500

// ===== Задание 4. Возврат значения: calculateDiscount() =====
function calculateDiscount(price, percent) {
  const discount = price * percent / 100;
  return price - discount;
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice); // 850

// ===== Задание 5. console.log() против return =====
function printNumber() {
  console.log(10);          // только выводит, a return нет
}
function returnNumber() {
  return 10;                // возвращает значение, ничего не выводит
}
const printed = printNumber();
const returned = returnNumber();
console.log(printed);   // undefined
console.log(returned);  // 10

// ===== Задание 6. Область видимости: getDeveloperInfo() =====
function getDeveloperInfo() {
  const info = 'Разработчик: ' + developer.name; // info - локальная, developer - внешняя
  return info;
}
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError: info is not defined (info видна только внутри функции)

// ===== Задание 7. Function Expression: getProjectCount =====
const getProjectCount = function () {
  return developer.projectCount;
};
console.log(getProjectCount());

// ===== Задание 8. Arrow Function: getExperience =====
const getExperience = () => developer.monthsLearning;
console.log(getExperience());

// ===== Задание 9. Сравнение трёх способов =====
function getJsDeclaration() {
  return 'JavaScript';
}
const getJsExpression = function () {
  return 'JavaScript';
};
const getJsArrow = () => 'JavaScript';
console.log(getJsDeclaration());
console.log(getJsExpression());
console.log(getJsArrow());
// Function Declaration JS читает до выполнения кода, поэтому её можно вызвать
// раньше строки объявления. А const-функция создаётся, только когда дойдёт
// до этой строки, раньше будет ошибка (переменная ещё не инициализирована).

// ===== Задание 10. showSkills(skills) =====
function showSkills(skills) {
  for (let i = 0; i < skills.length; i++) {
    console.log(skills[i]);
  }
}
showSkills(developer.skills); //выводим через шоускиллс

// ===== Задание 11. createSkillTag(skill) =====
function createSkillTag(skill) {
  const tag = document.createElement('span');
  tag.textContent = skill;   // стили берутся из .pill-row span
  return tag;                // на страницу не добавляем, только возвращаем
}

// ===== Задание 12. renderSkills(skills) =====
function renderSkills(skills) {
  const list = document.querySelector('#skills-list');
  list.replaceChildren();    // очищаем, чтобы не было дублирования
  for (let i = 0; i < skills.length; i++) {
    list.appendChild(createSkillTag(skills[i]));
  }
}
renderSkills(developer.skills);
//выводит навыки на страницу, вызываем в конце, чтобы отрисовать после изменений

// ===== Задание 13. createServiceCard(service, index) =====
function createServiceCard(service, index) {
  const card = document.createElement('article');
  card.classList.add('service-card');

  const icon = document.createElement('span');
  icon.classList.add('service-icon');
  icon.textContent = service.icon;

  const number = document.createElement('span');
  number.classList.add('card-number');
  number.textContent = String(index + 1).padStart(2, '0');

  const title = document.createElement('h3');
  title.textContent = service.title;

  const description = document.createElement('p');
  description.textContent = service.description;

  const arrow = document.createElement('span');
  arrow.classList.add('card-arrow');
  arrow.textContent = '↗';

  // лаб. 13: кнопка «Заказать», значение услуги хранится в data-service
  const orderButton = document.createElement('button');
  orderButton.type = 'button';
  orderButton.classList.add('service-order');
  orderButton.textContent = 'Заказать';
  orderButton.dataset.service = service.value;
  orderButton.addEventListener('click', function () {
    chooseService(orderButton.dataset.service);
  });

  card.appendChild(icon);
  card.appendChild(number);
  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(orderButton);
  card.appendChild(arrow);
  return card;
}
// cобирает 5 карточек

// ===== Задание 14. renderServices(services) =====
function renderServices(services) {
  const list = document.querySelector('#services-list');
  list.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    list.appendChild(createServiceCard(services[i], i));
  }
}
renderServices(developer.services);

// ===== Задание 15. Добавляем услугу и проверяем =====
// четвёртая услуга уже добавлена в лабе 9, поэтому push сработает только если их три
if (developer.services.length === 3) {
  developer.services.push({
    icon: '❖',
    value: 'webapp',
    title: 'Веб-приложения',
    description: 'Небольшие приложения с формами, списками и поиском.'
  });
}
renderSkills(developer.skills);
renderServices(developer.services);

// меняем название одной услуги и рисуем заново
developer.services[0].title = 'Лендинги под ключ';
renderServices(developer.services);


// ==================================================
// ЛАБОРАТОРНАЯ №11. События и интерактивность
// ==================================================

// ===== Задание 1. Проверка исходной страницы =====
// На странице есть кнопка темы (.theme-toggle), FAQ (.faq-item) и отзывы (#review-card).
// Скрипт подключён с defer, в консоли ошибок нет.

// ===== Задание 2. Находим кнопку темы =====
const themeButton = document.querySelector('.theme-toggle');
console.log(themeButton);   // если вывелось null, значит селектор неверный

// ===== Задания 3, 4, 5. Клик по кнопке темы =====
// Лаба 14: тема теперь сохраняется в LocalStorage (задание 3)
function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);   // второй аргумент: true - добавить, false - убрать
  themeButton.textContent = dark ? '☀' : '☾';
  themeButton.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
  themeButton.setAttribute('aria-pressed', String(dark));
}

applyTheme(localStorage.getItem('theme') === 'dark');   // при загрузке берём сохранённую тему

themeButton.addEventListener('click', function () {
  const dark = !document.body.classList.contains('dark');   // какой станет тема после клика
  applyTheme(dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

// ===== Задание 6. Исследуем FAQ =====
const faqQuestions = document.querySelectorAll('.faq-question');
console.log('Вопросов в FAQ: ' + faqQuestions.length);   // 3
for (const question of faqQuestions) {
  console.log(question.textContent.trim());
}

// ===== Задание 7. Разметка FAQ =====
// В HTML каждый вопрос это button внутри .faq-item, у ответов есть id
// (faq-answer-1, 2, 3), кнопки связаны с ними через aria-controls,
// aria-expanded="false" - сначала все ответы закрыты.

// ===== Задания 8, 9, 10. Открываем и закрываем ответы =====
const faqItems = document.querySelectorAll('.faq-item');

for (const button of faqQuestions) {
  button.addEventListener('click', function () {
    // 8. closest ищет ближайшего родителя с классом faq-item
    const item = button.closest('.faq-item');
    const wasOpen = item.classList.contains('active');

    // 9. сначала закрываем все вопросы
    for (const otherItem of faqItems) {
      otherItem.classList.remove('active');
      const otherButton = otherItem.querySelector('.faq-question');
      otherButton.setAttribute('aria-expanded', 'false');
      otherButton.querySelector('span').textContent = '＋';
    }

    // потом открываем нажатый, но только если он был закрыт
    // (так повторный клик по открытому просто закрывает его)
    if (wasOpen === false) {
      item.classList.add('active');
      // 10. знак − и aria-expanded для открытого вопроса
      button.setAttribute('aria-expanded', 'true');
      button.querySelector('span').textContent = '－';
    }
  });
}

// ===== Задание 11. Массив отзывов =====
// отзывы учебные, вымышленные
const reviews = [
  {
    text: '«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»',
    author: 'Алина М.',
    initials: 'АМ',
    rating: 5
  },
  {
    text: '«Понятная структура и удобная навигация, всё работает на телефоне.»',
    author: 'Нурлан К.',
    initials: 'НК',
    rating: 4
  },
  {
    text: '«Хорошая стартовая страница, видно, что автор постоянно учится.»',
    author: 'Айгерим Т.',
    initials: 'АТ',
    rating: 5
  }
];
let currentIndex = 0;
console.log(reviews[currentIndex]);

// ===== Задание 12. renderSlide() =====
function renderSlide() {
  const review = reviews[currentIndex];

  document.querySelector('#review-text').textContent = review.text;
  document.querySelector('#review-author').textContent = review.author;
  document.querySelector('#review-avatar').textContent = review.initials;

  // звёзды: ★ повторяем rating раз, остальные пустые ☆ (всего 5)
  const stars = document.querySelector('#review-stars');
  stars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
  stars.setAttribute('aria-label', 'Оценка: ' + review.rating + ' из 5');

  // счётчик в формате 01 / 03
  const number = String(currentIndex + 1).padStart(2, '0');
  const all = String(reviews.length).padStart(2, '0');
  document.querySelector('#review-counter').textContent = number + ' / ' + all;
}

// ===== Задание 13. nextSlide() =====
function nextSlide() {
  // после последнего (2) остаток от деления даёт снова 0
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

// ===== Задание 14. prevSlide() =====
function prevSlide() {
  // + reviews.length нужен, чтобы с 0 не получить -1, а перейти на 2
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

// ===== Задание 15. Подключение кнопок =====
document.querySelector('#prev-review').addEventListener('click', prevSlide);
document.querySelector('#next-review').addEventListener('click', nextSlide);
renderSlide();   // показываем первый отзыв при загрузке


// ==================================================
// ЛАБОРАТОРНАЯ №12. Методы массивов и динамическое портфолио
// ==================================================

// ===== Задание 1. Массив проектов (12 объектов: по 4 лендинга, магазина, приложения) =====
// React есть только в магазинах и приложениях, в лендингах его нет
const projects = [
  { id: 1, title: 'Creative Studio', description: 'Лендинг для творческой студии с галереей работ.',
    category: 'landing', technologies: ['HTML', 'CSS'], rating: 5, year: 2024, image: 'images/project-1.svg' },
  { id: 2, title: 'Fitness Club', description: 'Одностраничный сайт фитнес-клуба с расписанием.',
    category: 'landing', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 4, year: 2025, image: 'images/project-2.svg' },
  { id: 3, title: 'Travel Agency', description: 'Лендинг турагентства с адаптивной сеткой.',
    category: 'landing', technologies: ['HTML', 'CSS'], rating: 3, year: 2023, image: 'images/project-3.svg' },
  { id: 4, title: 'Coffee House', description: 'Лендинг кофейни с меню и формой заказа.',
    category: 'landing', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 4, year: 2026, image: 'images/project-4.svg' },
  { id: 5, title: 'Book Store', description: 'Интернет-магазин книг с каталогом.',
    category: 'shop', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 4, year: 2024, image: 'images/project-5.svg' },
  { id: 6, title: 'Green Market', description: 'Магазин фермерских продуктов с корзиной.',
    category: 'shop', technologies: ['HTML', 'CSS', 'JavaScript', 'React'], rating: 5, year: 2026, image: 'images/project-6.svg' },
  { id: 7, title: 'Sneaker Shop', description: 'Магазин кроссовок с карточками товаров.',
    category: 'shop', technologies: ['HTML', 'CSS'], rating: 3, year: 2023, image: 'images/project-7.svg' },
  { id: 8, title: 'Tech Store', description: 'Магазин электроники с фильтрами.',
    category: 'shop', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 5, year: 2025, image: 'images/project-8.svg' },
  { id: 9, title: 'Todo App', description: 'Приложение для списка задач.',
    category: 'app', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 4, year: 2024, image: 'images/project-9.svg' },
  { id: 10, title: 'Weather App', description: 'Приложение с прогнозом погоды по городу.',
    category: 'app', technologies: ['HTML', 'CSS', 'JavaScript', 'React'], rating: 5, year: 2026, image: 'images/project-10.svg' },
  { id: 11, title: 'Budget Tracker', description: 'Учёт доходов и расходов с диаграммой.',
    category: 'app', technologies: ['HTML', 'CSS', 'JavaScript', 'React'], rating: 4, year: 2025, image: 'images/project-11.svg' },
  { id: 12, title: 'Notes App', description: 'Приложение для заметок с цветными метками.',
    category: 'app', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 3, year: 2023, image: 'images/project-12.svg' }
];
console.log('Всего проектов: ' + projects.length);

// ===== Задание 4. map(): названия проектов =====
const projectTitles = projects.map(function (project) {
  return project.title;
});
console.log('Названия проектов:', projectTitles);

// ===== Задание 5. find(): поиск проекта по ID =====
const foundProject = projects.find(function (project) {
  return project.id === 6;
});
console.log('Проект с id 6:', foundProject);

const missingProject = projects.find(function (project) {
  return project.id === 99;
});
console.log('Проект с id 99:', missingProject); // undefined
// Если проекта нет, find вернёт undefined, а у undefined нет свойств: missingProject.title вызовет ошибку.
if (missingProject !== undefined) {
  console.log(missingProject.title);
}

// ===== Задание 6. some() и includes(): есть ли проект с технологией =====
const hasReact = projects.some(function (project) {
  return project.technologies.includes('React');
});
const hasVue = projects.some(function (project) {
  return project.technologies.includes('Vue');
});
console.log('Есть проект с React:', hasReact); // true
console.log('Есть проект с Vue:', hasVue);     // false

// ===== Задание 7. Создание одной карточки =====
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

// ===== Задание 8. Вывод карточек (первые limit штук) =====
const projectsList = document.querySelector('#projects-list');

function renderProjects(list, limit = 4) {
  projectsList.textContent = '';               // очищаем контейнер, чтобы карточки не дублировались
  const visible = list.slice(0, limit);        // берём первые limit проектов
  visible.forEach(function (project) {
    projectsList.appendChild(createProjectCard(project));
  });
}

// ===== Задание 9. Фильтр по категории =====
function filterProjects(list, category = 'all') {
  if (category === 'all') {
    return list;
  }
  return list.filter(function (project) {
    return project.category === category;
  });
}

// ===== Задание 10. Фильтр по технологии =====
function filterByTechnology(list, technology = 'all') {
  if (technology === 'all') {
    return list;
  }
  return list.filter(function (project) {
    return project.technologies.includes(technology);
  });
}

// ===== Задание 11. Сортировка (на копии массива) =====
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

// ===== Задание 12. Счётчик =====
const countElement = document.querySelector('#count');

function updateCounter(count) {
  const shown = Math.min(count, limit);        // показано не больше, чем limit
  countElement.textContent = 'Найдено: ' + count + ' из ' + projects.length + ' · Показано: ' + shown;
}

// ===== Задание 13. Состояние и «Показать ещё» =====
// Единое состояние (задание 15)
let query = '';        // текст из поля поиска (лаб. 13)
let category = 'all';
let technology = 'all';
let sortBy = 'default';
let limit = 4;
let onlyFavorites = false;   // лаб. 14: показывать только избранные
let favorites = [];          // лаб. 14: ID избранных проектов (заполняется из LocalStorage ниже)

const showMoreButton = document.querySelector('#show-more');

function showMore() {
  limit = limit + 4;
  updateProjects();
}

// ===== Задание 14. Empty State и кнопка «Показать ещё» =====
const emptyState = document.querySelector('#empty-state');

function updateEmptyState(list) {
  emptyState.classList.toggle('hidden', list.length !== 0);        // сообщение только при 0 проектов
  showMoreButton.classList.toggle('hidden', limit >= list.length); // кнопка скрыта, если показано всё
}

// ===== Задание 15. Единое обновление =====
function updateProjects() {
  const bySearch = searchProjects(projects, query);       // лаб. 13: сначала поиск
  const byCategory = filterProjects(bySearch, category);
  const byTechnology = filterByTechnology(byCategory, technology);
  const byFavorites = filterFavorites(byTechnology);      // лаб. 14: фильтр избранного
  const sorted = sortProjects(byFavorites, sortBy);
  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
  updateFavoritesButton();
}

// Кнопки категорий (задание 9)
const categoryButtons = document.querySelectorAll('.category');
categoryButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    category = button.dataset.category;        // читаем data-category
    categoryButtons.forEach(function (item) {
      item.classList.remove('active');
    });
    button.classList.add('active');
    limit = 4;                                 // при смене фильтра лимит сбрасывается
    updateProjects();
  });
});

// Select технологий (задание 10)
document.querySelector('#tech').addEventListener('change', function (event) {
  technology = event.target.value;
  limit = 4;
  updateProjects();
});

// Select сортировки (задание 11)
document.querySelector('#sort').addEventListener('change', function (event) {
  sortBy = event.target.value;
  limit = 4;
  updateProjects();
});

// Кнопка «Показать ещё» (задание 13)
showMoreButton.addEventListener('click', showMore);

// Начальный вызов после подключения событий
updateProjects();


// ==================================================
// ЛАБОРАТОРНАЯ №13. Поиск, формы, RegExp и валидация
// ==================================================

// ===== Задание 2. Поле поиска =====
const searchInput = document.querySelector('#project-search');
const clearSearchButton = document.querySelector('#clear-search');

// Лаб. 14: обработчик input заменён на версию с Debounce (см. раздел «Лабораторная №14», задание 11)

clearSearchButton.addEventListener('click', function () {
  searchInput.value = '';      // очищаем поле
  query = '';
  limit = 4;
  updateProjects();            // обновляем вручную: при очистке из кода событие input не срабатывает
  searchInput.focus();
});

// ===== Задания 3–4. Поиск по названию, описанию и технологиям =====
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

console.log('Поиск "tech":', searchProjects(projects, 'tech').length);             // часть названия
console.log('Поиск "галереей":', searchProjects(projects, 'галереей').length);     // только описание
console.log('Поиск " REACT ":', searchProjects(projects, ' REACT ').length);       // технология, пробелы и регистр
console.log('Пустая строка:', searchProjects(projects, '').length);                // все проекты
console.log('Поиск "zzz":', searchProjects(projects, 'zzz').length);               // нет совпадений


// ===== Задания 6–7. Форма обратной связи и получение данных =====
const contactForm = document.querySelector('#contact-form');

// Обработчик submit находится ниже, после функций проверки (задание 13)


// ===== Задания 8–12. Элементы формы и функции проверки =====
const nameInput = document.querySelector('#contact-name');
const emailInput = document.querySelector('#contact-email');
const phoneInput = document.querySelector('#contact-phone');
const serviceSelect = document.querySelector('#contact-service');
const messageInput = document.querySelector('#contact-message');
const agreementInput = document.querySelector('#contact-agreement');

const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const phoneError = document.querySelector('#phone-error');
const serviceError = document.querySelector('#service-error');
const messageError = document.querySelector('#message-error');
const agreementError = document.querySelector('#agreement-error');
const messageCount = document.querySelector('#message-count');

// Регулярные выражения
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;   // буквы любого языка, между словами пробел или дефис
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;     // что-то@что-то.что-то
const phoneRe = /^\+996\d{9}$/;                   // +996 и ровно 9 цифр

// Показывает ошибку (или успех) и возвращает true, если ошибки нет
function showResult(input, error, message) {
  error.textContent = message;
  input.classList.toggle('invalid', message !== '');
  input.classList.toggle('valid', message === '');
  input.setAttribute('aria-invalid', String(message !== ''));
  return message === '';
}

// ===== Задание 8. Имя =====
function validateName() {
  const value = nameInput.value.trim();
  let message = '';
  if (value === '') {
    message = 'Введите имя';
  } else if (value.length < 2 || value.length > 50) {
    message = 'Имя должно содержать от 2 до 50 символов';
  } else if (nameRe.test(value) === false) {
    message = 'Имя может содержать только буквы, пробел или дефис';
  }
  return showResult(nameInput, nameError, message);
}

// ===== Задание 9. Email =====
function validateEmail() {
  const value = emailInput.value.trim();
  let message = '';
  if (value === '') {
    message = 'Введите email';
  } else if (emailRe.test(value) === false) {
    message = 'Введите корректный email, например student@example.com';
  }
  return showResult(emailInput, emailError, message);
}

// ===== Задание 10. Телефон =====
function validatePhone() {
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, '');   // убираем пробелы, скобки и дефисы
  let message = '';
  if (phone === '') {
    message = 'Введите телефон';
  } else if (phoneRe.test(phone) === false) {
    message = 'Телефон в формате +996 (700) 123-456: код +996 и 9 цифр';
  }
  return showResult(phoneInput, phoneError, message);
}

// ===== Задание 11. Маска телефона =====
phoneInput.addEventListener('input', function () {
  let digits = phoneInput.value.replace(/\D/g, '');   // оставляем только цифры
  if (digits.startsWith('996')) {
    digits = digits.slice(3);                          // код страны уже есть в маске, убираем его из цифр
  }
  if (digits.startsWith('0')) {
    digits = digits.slice(1);                          // номер вида 0700..., убираем ведущий ноль
  }
  digits = digits.slice(0, 9);                         // национальная часть: максимум 9 цифр

  let result = digits ? `+996 (${digits.slice(0, 3)}` : '';
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
  phoneInput.value = result;
});

// ===== Задание 12. Услуга, сообщение, согласие =====
function validateService() {
  const message = serviceSelect.value === '' ? 'Выберите услугу' : '';
  return showResult(serviceSelect, serviceError, message);
}

function validateMessage() {
  const length = messageInput.value.trim().length;
  let message = '';
  if (length < 10) {
    message = 'Сообщение должно содержать минимум 10 символов';
  } else if (length > 500) {
    message = 'Сообщение не длиннее 500 символов';
  }
  return showResult(messageInput, messageError, message);
}

function validateAgreement() {
  const message = agreementInput.checked ? '' : 'Нужно согласие на обработку данных';
  return showResult(agreementInput, agreementError, message);
}

// Счётчик фактической длины сообщения
function updateMessageCounter() {
  messageCount.textContent = messageInput.value.length + ' / 500';
}

messageInput.addEventListener('input', updateMessageCounter);

// Проверка поля при уходе из него (blur) и при выборе (change)
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
phoneInput.addEventListener('blur', validatePhone);
messageInput.addEventListener('blur', validateMessage);
serviceSelect.addEventListener('change', validateService);
agreementInput.addEventListener('change', validateAgreement);


// ===== Задание 13. Общая валидация и отправка =====
function clearForm() {
  const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementInput];
  const errors = [nameError, emailError, phoneError, serviceError, messageError, agreementError];
  fields.forEach(function (field) {
    field.classList.remove('valid', 'invalid');
    field.removeAttribute('aria-invalid');
  });
  errors.forEach(function (error) {
    error.textContent = '';
  });
  messageCount.textContent = '0 / 500';
}

// Лаб. 14: прежний обработчик submit заменён на асинхронный (см. раздел «Лабораторная №14», задание 13)

// ===== Задание 14. Кнопка «Заказать» выбирает услугу в форме =====
function chooseService(value) {
  serviceSelect.value = value;                  // value услуги = value нужного option
  validateService();
  contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  nameInput.focus({ preventScroll: true });     // фокус на имя, прокрутку делает scrollIntoView
}


// ==================================================
// ЛАБОРАТОРНАЯ №14. JSON, Storage, таймеры и Promise
// ==================================================

// ===== Задание 1. Работа с JSON =====
const jsonProjects = JSON.stringify(projects);     // массив -> строка
const restoredProjects = JSON.parse(jsonProjects); // строка -> снова массив
console.log('Тип jsonProjects:', typeof jsonProjects);                 // string
console.log('Проектов до и после:', projects.length, restoredProjects.length);

// Функция читает из LocalStorage и превращает строку в данные.
// Если ключа нет или JSON повреждён, возвращаем запасное значение.
function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) ?? JSON.stringify(fallback));
  } catch (error) {
    console.log('Повреждённый JSON в ключе', key);
    return fallback;
  }
}

// ===== Задание 3. Сохранение темы =====
// Код находится в разделе «События» (applyTheme и обработчик клика): там заменён прежний обработчик.

// ===== Задание 4. Сохранение фильтров =====
// Допустимые значения берём из самой страницы, чтобы не восстановить что-то неправильное
const allowedCategories = ['all', 'landing', 'shop', 'app'];
const allowedTechnologies = ['all', 'HTML', 'CSS', 'JavaScript', 'React'];
const allowedSorts = ['default', 'title-asc', 'title-desc', 'rating', 'year'];

function saveFilters() {
  localStorage.setItem('filters', JSON.stringify({
    category: category,
    technology: technology,
    sortBy: sortBy
  }));
}

// Показываем на странице то, что лежит в переменных состояния
function showFiltersOnPage() {
  categoryButtons.forEach(function (button) {
    button.classList.toggle('active', button.dataset.category === category);
  });
  document.querySelector('#tech').value = technology;
  document.querySelector('#sort').value = sortBy;
}

// Восстановление при загрузке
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
updateProjects();

// Сохраняем при изменении любого фильтра (слушатели кликов и change уже есть, добавляем ещё по одному)
categoryButtons.forEach(function (button) {
  button.addEventListener('click', saveFilters);
});
document.querySelector('#tech').addEventListener('change', saveFilters);
document.querySelector('#sort').addEventListener('change', saveFilters);

// ===== Задание 5. Сохранение черновика =====
// Сохраняем только текст сообщения. При успешной отправке ключ draft удаляется (см. отправку формы).
messageInput.value = localStorage.getItem('draft') ?? '';   // восстановили текст (если ключа нет - пустая строка)
updateMessageCounter();                                      // и счётчик символов

messageInput.addEventListener('input', function () {
  localStorage.setItem('draft', messageInput.value);
});

// ===== Задание 6. SessionStorage: счётчик загрузок в этой вкладке =====
const visits = Number(sessionStorage.getItem('visits') ?? 0) + 1;   // значения в Storage - строки, поэтому Number()
sessionStorage.setItem('visits', String(visits));
document.querySelector('#visits').textContent = visits;
console.log('Загрузок страницы в этой вкладке:', visits);
// Отличие: sessionStorage живёт, пока открыта вкладка (переживает F5), а новая вкладка начинает с нуля;
// localStorage хранится и после закрытия браузера и общий для всех вкладок этого origin.

// ===== Задание 7. Избранные проекты =====
// Читаем сохранённые ID. Эту строку нужно выполнить до первой отрисовки карточек,
// поэтому она стоит здесь, а сразу после неё карточки перерисовываются ещё раз.
favorites = readStorage('favorites', []);

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter(function (item) {   // убираем этот id
      return item !== id;
    });
  } else {
    favorites.push(id);                              // добавляем id
  }
  localStorage.setItem('favorites', JSON.stringify(favorites));
  updateProjects();                                  // перерисовываем карточки и счётчик
}

// ===== Задание 8. Фильтрация избранного =====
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

document.querySelector('#favorites-toggle').addEventListener('click', function () {
  onlyFavorites = !onlyFavorites;
  limit = 4;                // при смене режима снова показываем первые 4
  updateProjects();
});

updateProjects();           // перерисовка с уже прочитанным избранным

// ===== Задания 9–10. Автоматический слайдер и управление таймером =====
const slider = document.querySelector('#reviews-slider');
let intervalId = null;          // id таймера; null значит «таймера нет»

function startSlider() {
  if (intervalId !== null) return;            // таймер уже запущен: второй не создаём
  intervalId = setInterval(nextSlide, 5000);  // каждые 5 секунд следующий отзыв
}

function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;                          // clearInterval сам переменную не сбрасывает
}

slider.addEventListener('mouseenter', stopSlider);   // курсор на отзывах: пауза
slider.addEventListener('mouseleave', startSlider);  // курсор ушёл: снова едем
startSlider();                                       // запуск после начального отображения отзыва

// ===== Задание 11. Debounce для поиска =====
// Возвращает новую функцию: каждый вызов отменяет прежний таймер и ставит новый
function debounce(fn, delay = 300) {
  let timerId;
  return function (...args) {                 // rest собирает аргументы в массив
    clearTimeout(timerId);
    timerId = setTimeout(function () {
      fn(...args);                            // spread передаёт их обратно в функцию
    }, delay);
  };
}

const delayedUpdate = debounce(updateProjects, 300);   // создаём один раз, а не при каждом input

searchInput.addEventListener('input', function () {
  query = searchInput.value;   // состояние обновляем сразу
  limit = 4;
  delayedUpdate();             // а рендер откладываем на 300 мс
});
// Кнопка «Очистить» (лаб. 13) вызывает updateProjects() сразу, без задержки

// ===== Задание 12. Создание Promise =====
// Имитация отправки на сервер: через 2 секунды либо успех, либо ошибка
function sendForm(success = true) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (success) {
        resolve('Заявка принята!');
      } else {
        reject(new Error('Ошибка отправки'));
      }
    }, 2000);
  });
}

// Проверка обоих сценариев через then / catch / finally (результат смотрим в консоли)
sendForm(true)
  .then(function (message) { console.log('Promise true:', message); })
  .catch(function (error) { console.log('Promise true, ошибка:', error.message); })
  .finally(function () { console.log('finally (true)'); });

sendForm(false)
  .then(function (message) { console.log('Promise false:', message); })
  .catch(function (error) { console.log('Promise false, ошибка:', error.message); })
  .finally(function () { console.log('finally (false)'); });

// ===== Задание 14. Состояния интерфейса =====
const formStatus = document.querySelector('#form-status');
const spinner = formStatus.querySelector('.spinner');
const statusText = document.querySelector('#status-text');
const sendBtn = document.querySelector('#send-btn');

// type: 'loading', 'success' или 'error'
function setState(type, message = '') {
  formStatus.classList.remove('loading', 'success', 'error');
  formStatus.classList.add(type);
  formStatus.hidden = false;
  spinner.hidden = type !== 'loading';      // спиннер виден только при загрузке
  statusText.textContent = message;
  sendBtn.disabled = type === 'loading';    // пока идёт отправка, кнопка заблокирована
}

// ===== Задание 13. Асинхронная обработка формы =====
let sending = false;   // флаг: идёт ли отправка прямо сейчас

contactForm.addEventListener('submit', async function (event) {
  event.preventDefault();
  if (sending) return;                      // повторный submit во время отправки игнорируем

  // все шесть проверок из лабораторной №13 запускаем отдельно, чтобы показались все ошибки
  const checks = [validateName(), validateEmail(), validatePhone(),
    validateService(), validateMessage(), validateAgreement()];
  if (!checks.every(Boolean)) return;       // есть ошибка: ничего не отправляем

  const data = Object.fromEntries(new FormData(contactForm));   // данные собираем до блокировки кнопки
  console.log('Данные формы:', data);

  sending = true;
  setState('loading', 'Отправляем...');

  try {
    const result = await sendForm(Math.random() > 0.3);   // примерно в 30% случаев будет ошибка
    contactForm.reset();
    clearForm();                                          // убрали ошибки, стили и обнулили счётчик
    localStorage.removeItem('draft');                     // успех: черновик больше не нужен
    setState('success', result);
  } catch (error) {
    setState('error', error.message);                     // при ошибке данные и черновик остаются
  } finally {
    sending = false;
    sendBtn.disabled = false;                             // повторная отправка снова возможна
  }
});
