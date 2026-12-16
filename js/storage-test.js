// Тестовая страница для лабораторной №14 (задание 2).
// Здесь по очереди проверяем все методы LocalStorage.

const log = document.querySelector('#log');
document.querySelector('#origin').textContent = location.origin;

// Добавляет строку в окно журнала и в консоль
function write(text) {
  log.textContent = log.textContent + text + '\n';
  console.log(text);
}

document.querySelector('#btn-set').addEventListener('click', function () {
  localStorage.setItem('demo', '42');
  write('setItem: demo = 42');
});

document.querySelector('#btn-get').addEventListener('click', function () {
  write('getItem("demo") -> ' + localStorage.getItem('demo'));
});

document.querySelector('#btn-missing').addEventListener('click', function () {
  // для отсутствующего ключа вернётся null
  write('getItem("нет-такого") -> ' + localStorage.getItem('нет-такого'));
});

document.querySelector('#btn-key').addEventListener('click', function () {
  write('key(0) -> ' + localStorage.key(0));
});

document.querySelector('#btn-length').addEventListener('click', function () {
  write('length -> ' + localStorage.length);
});

document.querySelector('#btn-remove').addEventListener('click', function () {
  localStorage.removeItem('demo');
  write('removeItem("demo"): теперь getItem -> ' + localStorage.getItem('demo'));
});

document.querySelector('#btn-clear').addEventListener('click', function () {
  localStorage.clear();   // удаляет ВСЕ ключи этого origin
  write('clear(): length -> ' + localStorage.length);
});
