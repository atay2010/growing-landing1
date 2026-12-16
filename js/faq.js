// FAQ: раскрывающиеся вопросы. Одновременно открыт только один ответ.
export function initFAQ() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  const faqItems = document.querySelectorAll('.faq-item');

  for (const button of faqQuestions) {
    button.addEventListener('click', function () {
      // closest ищет ближайшего родителя с классом faq-item
      const item = button.closest('.faq-item');
      const wasOpen = item.classList.contains('active');

      // сначала закрываем все вопросы
      for (const otherItem of faqItems) {
        otherItem.classList.remove('active');
        const otherButton = otherItem.querySelector('.faq-question');
        otherButton.setAttribute('aria-expanded', 'false');
        otherButton.querySelector('span').textContent = '＋';
      }

      // потом открываем нажатый, но только если он был закрыт
      if (wasOpen === false) {
        item.classList.add('active');
        button.setAttribute('aria-expanded', 'true');
        button.querySelector('span').textContent = '－';
      }
    });
  }
}
