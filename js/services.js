// Услуги: данные приходят из data/services.json, карточки создаются через DOM.
import { chooseService } from './form.js';

let services = [];   // внутренние данные модуля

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

  // кнопка «Заказать», значение услуги хранится в data-service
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

function renderServices() {
  const list = document.querySelector('#services-list');
  list.replaceChildren();    // очищаем, чтобы карточки не дублировались
  for (let i = 0; i < services.length; i++) {
    list.appendChild(createServiceCard(services[i], i));
  }
}

// Получает новый массив и перерисовывает услуги
export function setServices(list) {
  services = list;
  renderServices();
}
