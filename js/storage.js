// Работа с LocalStorage. Значения в хранилище это строки, поэтому используем JSON.

// Читает значение по ключу. Если ключа нет или JSON повреждён, возвращает запасное значение.
export function readStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) ?? JSON.stringify(fallback));
  } catch (error) {
    console.log('Повреждённый JSON в ключе', key);
    return fallback;
  }
}

// Сохраняет значение (массив или объект) в виде строки JSON.
export function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
