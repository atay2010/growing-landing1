// Слайдер отзывов: данные приходят из data/reviews.json.
let reviews = [];
let currentIndex = 0;
let intervalId = null;          // id таймера; null значит «таймера нет»

const slider = document.querySelector('#reviews-slider');

function renderSlide() {
  // если отзывов нет, показываем пустое состояние внутри карточки
  if (reviews.length === 0) {
    document.querySelector('#review-text').textContent = 'Отзывов пока нет';
    document.querySelector('#review-author').textContent = '';
    document.querySelector('#review-avatar').textContent = '';
    document.querySelector('#review-stars').textContent = '';
    document.querySelector('#review-counter').textContent = '00 / 00';
    return;
  }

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

function nextSlide() {
  if (reviews.length === 0) return;
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

function prevSlide() {
  if (reviews.length === 0) return;
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

function startSlider() {
  if (intervalId !== null) return;            // таймер уже запущен: второй не создаём
  intervalId = setInterval(nextSlide, 5000);  // каждые 5 секунд следующий отзыв
}

function stopSlider() {
  clearInterval(intervalId);
  intervalId = null;                          // clearInterval сам переменную не сбрасывает
}

// Получает новый массив: сбрасывает индекс, рисует первый отзыв и запускает таймер
export function setReviews(list) {
  stopSlider();
  reviews = list;
  currentIndex = 0;
  renderSlide();
  if (reviews.length > 0) {
    startSlider();                            // интервал не запускаем при пустом массиве
  }
}

// Обработчики ставим один раз при запуске приложения
export function initReviews() {
  document.querySelector('#prev-review').addEventListener('click', prevSlide);
  document.querySelector('#next-review').addEventListener('click', nextSlide);
  slider.addEventListener('mouseenter', stopSlider);    // курсор на отзывах: пауза
  slider.addEventListener('mouseleave', function () {   // курсор ушёл: снова едем
    if (reviews.length > 0) startSlider();
  });
}
