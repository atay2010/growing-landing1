// Универсальная функция запроса: возвращает данные из JSON или выбрасывает ошибку.
export async function requestJSON(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    // fetch сам не считает 404 или 500 ошибкой, поэтому проверяем response.ok (статусы 200-299)
    throw new Error('HTTP ' + response.status);
  }
  return response.json();   // читаем тело ответа и превращаем JSON в объект или массив
}

// Загрузка локального файла из папки data.
// Адрес считается относительно страницы index.html, поэтому ./data/
export function loadJSON(file) {
  return requestJSON('./data/' + file);
}
