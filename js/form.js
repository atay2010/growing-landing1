// Форма обратной связи: проверка полей, маска телефона, черновик и отправка (лабораторные 13-14).
// Отправка только имитируется: сервера у проекта нет.

// Элементы формы
const contactForm = document.querySelector('#contact-form');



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

// Имя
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

// Email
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

// Телефон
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

// Маска телефона

// Услуга, сообщение, согласие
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




// Общая валидация и отправка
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

// Блок состояний: type это 'loading', 'success' или 'error'
const formStatus = document.querySelector('#form-status');
const spinner = formStatus.querySelector('.spinner');
const statusText = document.querySelector('#status-text');
const sendBtn = document.querySelector('#send-btn');

function setState(type, message = '') {
  formStatus.classList.remove('loading', 'success', 'error');
  formStatus.classList.add(type);
  formStatus.hidden = false;
  spinner.hidden = type !== 'loading';      // спиннер виден только при загрузке
  statusText.textContent = message;
  sendBtn.disabled = type === 'loading';    // пока идёт отправка, кнопка заблокирована
}

// Кнопка «Заказать» в карточке услуги выбирает услугу в форме
export function chooseService(value) {
  serviceSelect.value = value;                  // value услуги = value нужного option
  validateService();
  contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  nameInput.focus({ preventScroll: true });     // фокус на имя, прокрутку делает scrollIntoView
}

let sending = false;   // флаг: идёт ли отправка прямо сейчас

// Все обработчики ставим один раз при запуске приложения
export function initForm() {
  // Черновик: сохраняем только текст сообщения
  messageInput.value = localStorage.getItem('draft') ?? '';
  updateMessageCounter();
  messageInput.addEventListener('input', function () {
    localStorage.setItem('draft', messageInput.value);
  });
  messageInput.addEventListener('input', updateMessageCounter);

  // Маска телефона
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

  // Проверка поля при уходе из него (blur) и при выборе (change)
  nameInput.addEventListener('blur', validateName);
  emailInput.addEventListener('blur', validateEmail);
  phoneInput.addEventListener('blur', validatePhone);
  messageInput.addEventListener('blur', validateMessage);
  serviceSelect.addEventListener('change', validateService);
  agreementInput.addEventListener('change', validateAgreement);

  // Отправка формы
  contactForm.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (sending) return;                      // повторный submit во время отправки игнорируем

    // все шесть проверок запускаем отдельно, чтобы показались все ошибки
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
}
