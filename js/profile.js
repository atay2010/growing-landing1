// Данные разработчика и блоки «Обо мне», статистика, навыки (лабораторные 8-10).
export const developer = {
  name: 'Атай',
  position: 'JavaScript Developer',
  age: 19,
  projectCount: 6,
  monthsLearning: 10,
  isAvailable: true,
  status: 'Учусь и работаю',
  contacts: {
    email: 'student@example.com',
    phone: '+996700123456',
    city: 'Бишкек',
    telegram: null
  },
  skills: ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma']
};

// Навыки выводим из массива
function createSkillTag(skill) {
  const tag = document.createElement('span');
  tag.textContent = skill;   // стили берутся из .pill-row span
  return tag;
}

function renderSkills(skills) {
  const list = document.querySelector('#skills-list');
  list.replaceChildren();    // очищаем, чтобы не было дублирования
  for (let i = 0; i < skills.length; i++) {
    list.appendChild(createSkillTag(skills[i]));
  }
  document.querySelector('#skills-count').textContent = skills.length;
}

export function initProfile() {
  document.querySelector('#developer-name').textContent = 'Привет! Я ' + developer.name + ' 👋';
  document.querySelector('#developer-position').textContent = developer.position;
  document.querySelector('#developer-city').textContent = 'Город: ' + developer.contacts.city;
  document.querySelector('#developer-email').textContent = 'Email: ' + developer.contacts.email;

  document.querySelector('#stat-projects').textContent = developer.projectCount;
  document.querySelector('#stat-experience').textContent = developer.monthsLearning;

  if (developer.isAvailable === true) {
    document.querySelector('#developer-availability').textContent = 'Открыт к новым проектам';
  } else {
    document.querySelector('#developer-availability').textContent = 'Сейчас не принимаю проекты';
  }

  renderSkills(developer.skills);
}
