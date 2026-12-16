// Debounce: возвращает новую функцию, которая вызывает fn только после паузы в delay миллисекунд.
export function debounce(fn, delay = 300) {
  let timerId;
  return function (...args) {                 // rest собирает аргументы в массив
    clearTimeout(timerId);
    timerId = setTimeout(function () {
      fn(...args);                            // spread передаёт их обратно в функцию
    }, delay);
  };
}
