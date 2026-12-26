// Демонстрация методов HTTP на JSONPlaceholder (задание про GET, POST, PUT, PATCH, DELETE).
// Модуль подключается только на странице api-demo.html и не запускается при старте сайта.
import { requestJSON } from './api.js';

const API = 'https://jsonplaceholder.typicode.com';
const headers = { 'Content-Type': 'application/json; charset=UTF-8' };

export async function runDemo(log) {
  // GET: получить один пост
  const post = await requestJSON(API + '/posts/1');
  log('GET /posts/1', post);

  // POST: создать новый пост. Объект превращаем в строку JSON
  const created = await requestJSON(API + '/posts', {
    method: 'POST',
    headers: headers,
    body: JSON.stringify({ title: 'Новая статья', body: 'Текст статьи', userId: 1 })
  });
  log('POST /posts', created);

  // PUT: заменить пост целиком
  const replaced = await requestJSON(API + '/posts/1', {
    method: 'PUT',
    headers: headers,
    body: JSON.stringify({ id: 1, title: 'Другой заголовок', body: 'Другой текст', userId: 1 })
  });
  log('PUT /posts/1', replaced);

  // PATCH: изменить только одно поле
  const patched = await requestJSON(API + '/posts/1', {
    method: 'PATCH',
    headers: headers,
    body: JSON.stringify({ title: 'Только заголовок' })
  });
  log('PATCH /posts/1', patched);

  // DELETE: удалить пост, в ответе приходит пустой объект
  const deleted = await requestJSON(API + '/posts/1', { method: 'DELETE' });
  log('DELETE /posts/1', deleted);
}

const button = document.querySelector('#run-demo');
const output = document.querySelector('#demo-output');

if (button) {
  button.addEventListener('click', async function () {
    output.textContent = '';
    button.disabled = true;
    try {
      await runDemo(function (title, data) {
        console.log(title, data);   // ответ виден и в Console
        output.textContent += '== ' + title + ' ==\n' + JSON.stringify(data, null, 2) + '\n\n';
      });
    } catch (error) {
      output.textContent += 'Ошибка: ' + error.message + '\n';
    } finally {
      button.disabled = false;
    }
  });
}
