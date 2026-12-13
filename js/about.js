//  Задание 1 Данные о себе 
console.log('Growing Landing: JavaScript подключён');

const userName = 'Атай';
const profession = 'Веб-разработчик';
const city = 'Бишкек';
const project = 'Горные тропы';
const about = 'Учусь на шахтера';
let age = 19; 
const isStudent = true;

console.log('Имя: ' + userName);
console.log('Профессия: ' + profession);
console.log('Город: ' + city);
console.log('Возраст: ' + age);
console.log('Студент: ' + isStudent);

document.querySelector('#profile-name').textContent = userName;
document.querySelector('#profile-profession').textContent = profession;
document.querySelector('#profile-city').textContent = city;
document.querySelector('#profile-age').textContent = age;
document.querySelector('#profile-student').textContent = isStudent;
document.querySelector('#profile-about').textContent = about;



const doneProjects = 5;      // завершённые проекты
const newProjects = 2;       // новые проекты
const months = 5;            // месяцы обучения
const plannedProjects = 10;  // план проектов
const hoursPerProject = 12;  // часов на один проект

const totalProjects = doneProjects + newProjects;      
console.log('Завершено проектов: ' + doneProjects);
console.log('Добавлено новых: ' + newProjects);
console.log('Всего проектов: ' + totalProjects);

const leftProjects = plannedProjects - totalProjects; 
console.log('Осталось до плана: ' + leftProjects);

const totalHours = totalProjects * hoursPerProject;    
console.log('Часов работы: ' + totalHours);

const average = totalProjects / months;                
console.log('Среднее за ' + months + ' месяцев: ' + average);

const rest = totalProjects % 3;                        // % : 1
console.log('Остаток от деления ' + totalProjects + ' на 3: ' + rest);

// операторы присваивания
let points = 10;                                       
console.log('Баллы: ' + points);
points += 5;                                           
console.log('После += 5: ' + points);
points -= 3;                                           
console.log('После -= 3: ' + points);
points++;                                              
console.log('После ++: ' + points);
points--;                                            
console.log('После --: ' + points);


const monthsText = '5';
const monthsNumber = Number(monthsText);              
console.log("Number('5') + 2: " + (monthsNumber + 2)); // 7
const totalText = String(totalProjects);              
console.log('String(7): ' + totalText + ', тип: ' + typeof totalText);

document.querySelector('#stat-done').textContent = doneProjects;
document.querySelector('#stat-new').textContent = newProjects;
document.querySelector('#stat-total').textContent = totalProjects;
document.querySelector('#stat-left').textContent = leftProjects;
document.querySelector('#stat-hours').textContent = totalHours;
document.querySelector('#stat-average').textContent = average;
document.querySelector('#stat-rest').textContent = rest;
document.querySelector('#stat-points').textContent = points;
document.querySelector('#stat-number').textContent = monthsNumber + 2;
document.querySelector('#stat-string').textContent = totalText;


//  Задание 3. Строки и описание профиля 
const nameLength = userName.length;                // длина без скобок
const projectUpper = project.toUpperCase();        // БОЛЬШИМИ буквами
const professionLower = profession.toLowerCase();  // маленькими буквами
console.log('Длина имени: ' + nameLength);
console.log('Название проекта: ' + projectUpper);
console.log('Профессия: ' + professionLower);

// первое предложение через +
const sentence1 = 'Меня зовут ' + userName + ', я ' + professionLower + '.';
// второе предложение через шаблонную строку
const sentence2 = `Я ${userName}, делаю проект ${projectUpper} в городе ${city}.`;
console.log('Конкатенация: ' + sentence1);
console.log('Шаблонная строка: ' + sentence2);

// читаю текст элемента, потом меняем
const title = document.querySelector('#about-title');
console.log('Текст до изменения: ' + title.textContent);
title.textContent = 'Обо мне: ' + userName;

document.querySelector('#text-length').textContent = nameLength;
document.querySelector('#text-project').textContent = projectUpper;
document.querySelector('#text-profession').textContent = professionLower;
document.querySelector('#text-concat').textContent = sentence1;
document.querySelector('#text-template').textContent = sentence2;


// ===== Задание 4. Проверка типов =====
console.log('typeof имени: ' + typeof userName);   
console.log('typeof возраста: ' + typeof age);      
console.log('typeof статуса: ' + typeof isStudent); 


console.log("'5' + 2: " + ('5' + 2));
// Number("5") + 2: сначала строка становится числом, потом сложение
console.log("Number('5') + 2: " + (Number('5') + 2));
// Слово "Привет" нельзя превратить в число, поэтому будет nan
console.log("Number('Привет'): " + Number('Привет'));

document.querySelector('#type-name').textContent = typeof userName;
document.querySelector('#type-age').textContent = typeof age;
document.querySelector('#type-student').textContent = typeof isStudent;
document.querySelector('#type-concat').textContent = '5' + 2;
document.querySelector('#type-number').textContent = Number('5') + 2;
document.querySelector('#type-nan').textContent = Number('Привет');



// ==================================================
// ЛАБОРАТОРНАЯ №7. Условия и логические операторы
// ==================================================

// ===== Задание 1. Уровень разработчика =====
const projectsCount = 5;   // число проектов
const experience = 8;      // опыт в месяцах
// возраст age уже объявлен выше

// уровень по количеству проектов
let level;
if (projectsCount < 0) {
  level = 'Ошибка: количество проектов не может быть отрицательным';
} else if (projectsCount === 0) {
  level = 'Нет проектов';
} else if (projectsCount <= 2) {
  level = 'Новичок';                    // 1-2
} else if (projectsCount <= 5) {
  level = 'Начинающий разработчик';     // 3-5
} else if (projectsCount <= 10) {
  level = 'Продвинутый разработчик';    // 6-10
} else {
  level = 'Опытный разработчик';        // 11 и больше
}

// совершеннолетие
let ageStatus;
if (age >= 18) {
  ageStatus = 'Совершеннолетний';
} else {
  ageStatus = 'Несовершеннолетний';
}

// Junior: возраст >= 18 И опыт >= 6 И проектов >= 3
const canBeJunior = age >= 18 && experience >= 6 && projectsCount >= 3;
let juniorText;
if (projectsCount < 0) {
  juniorText = 'Нельзя определить: ошибка в данных';
} else if (canBeJunior) {
  juniorText = 'Может претендовать на Junior';
} else {
  juniorText = 'Не может претендовать на Junior';
}

console.log('Уровень: ' + level);
console.log('Возрастной статус: ' + ageStatus);
console.log('Junior: ' + juniorText);

document.querySelector('#in-projects').textContent = projectsCount;
document.querySelector('#in-experience').textContent = experience;
document.querySelector('#dev-level').textContent = level;
document.querySelector('#age-status').textContent = ageStatus;
document.querySelector('#junior-status').textContent = juniorText;


// ===== Задание 2. Доступ и стоимость услуг =====
const userRole = 'student';   // student, teacher или guest
const isRegistered = true;
const basePrice = 10000;

// доступ: зарегистрирован И совершеннолетний И (student ИЛИ teacher)
const hasAccess = isRegistered && age >= 18 && (userRole === 'student' || userRole === 'teacher');

let accessText;
if (!isRegistered) {
  accessText = 'Доступ закрыт: пользователь не зарегистрирован';
} else if (age < 18) {
  accessText = 'Доступ закрыт: пользователь несовершеннолетний';
} else if (hasAccess) {
  accessText = 'Доступ разрешён';
} else {
  accessText = 'Доступ закрыт: нужен статус student или teacher';
}

// скидка по статусу
let discountPercent;
if (userRole === 'student') {
  discountPercent = 30;
} else if (userRole === 'teacher') {
  discountPercent = 20;
} else {
  discountPercent = 0;   // guest
}

// расчёт цены (если цена отрицательная, показываем ошибку)
let originalText;
let percentText;
let sumText;
let discountText;
let finalText;
if (basePrice < 0) {
  originalText = '—';
  percentText = '—';
  sumText = '—';
  discountText = '—';
  finalText = 'Ошибка: цена не может быть отрицательной';
} else {
  const discountSum = basePrice * discountPercent / 100;
  const finalPrice = basePrice - discountSum;
  originalText = basePrice + ' сом';
  percentText = discountPercent + '%';
  sumText = discountSum + ' сом';
  discountText = percentText + ' (' + sumText + ')';
  finalText = finalPrice + ' сом';
}

console.log(accessText);
console.log('Исходная цена: ' + originalText);
console.log('Скидка: ' + discountText);
console.log('Итого: ' + finalText);

document.querySelector('#in-role').textContent = userRole;
document.querySelector('#in-registered').textContent = isRegistered;
document.querySelector('#access-status').textContent = accessText;
document.querySelector('#price-original').textContent = originalText;
document.querySelector('#discount-percent').textContent = percentText;
document.querySelector('#discount-sum').textContent = sumText;
document.querySelector('#price-final').textContent = finalText;


// ===== Задание 3. Категории проектов (switch) =====
// .value возвращает значение атрибута value выбранного option
const projectType = document.querySelector('#projectType').value;

let categoryName;
let categoryDescription;
let categoryExample;

switch (projectType) {
  case 'web':
    categoryName = 'Веб-сайт';
    categoryDescription = 'Сайт или веб-приложение, которое открывается в браузере';
    categoryExample = 'Интернет-магазин';
    break;
  case 'mobile':
    categoryName = 'Мобильное приложение';
    categoryDescription = 'Приложение для телефона или планшета';
    categoryExample = 'Приложение доставки';
    break;
  case 'game':
    categoryName = 'Игра';
    categoryDescription = 'Интерактивная игра с графикой и правилами';
    categoryExample = '2D-платформер';
    break;
  case 'design':
    categoryName = 'UX/UI дизайн';
    categoryDescription = 'Проектирование внешнего вида и удобства интерфейса';
    categoryExample = 'Макет в Figma';
    break;
  case 'other':
    categoryName = 'Другое';
    categoryDescription = 'Проект, который не входит в основные категории';
    categoryExample = 'Собственный проект';
    break;
  default:
    categoryName = 'Категория не найдена';
    categoryDescription = '—';
    categoryExample = '—';
}

console.log('Выбрано значение: ' + projectType);
console.log('Категория: ' + categoryName);

document.querySelector('#category-name').textContent = categoryName;
document.querySelector('#category-description').textContent = categoryDescription;
document.querySelector('#category-example').textContent = categoryExample;


// ===== Задание 4. Итоговая карточка разработчика =====
const projectProgress = 100;   // готовность проекта в процентах
// Проект считаю завершённым только при готовности 100%, иначе он ещё в разработке
const projectStatus = projectProgress === 100 ? 'Завершён' : 'В разработке';
console.log('Статус проекта: ' + projectStatus);

// все значения уже посчитаны выше, здесь только выводим
document.querySelector('#card-name').textContent = userName;
document.querySelector('#card-age').textContent = age + ' лет, ' + ageStatus;
document.querySelector('#card-projects').textContent = projectsCount;
document.querySelector('#card-level').textContent = level;
document.querySelector('#card-experience').textContent = experience + ' мес.';
document.querySelector('#card-junior').textContent = juniorText;
document.querySelector('#card-category').textContent = categoryName;
document.querySelector('#card-description').textContent = categoryDescription;
document.querySelector('#card-example').textContent = categoryExample;
document.querySelector('#card-access').textContent = accessText;
document.querySelector('#card-original').textContent = originalText;
document.querySelector('#card-discount').textContent = discountText;
document.querySelector('#card-final').textContent = finalText;
document.querySelector('#card-status').textContent = projectStatus;
