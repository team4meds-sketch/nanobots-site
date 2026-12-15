'use strict';
// Collection remains disabled until Google Forms is connected and verified.
const form = document.querySelector('#question-form');
form.addEventListener('submit', event => event.preventDefault());
document.querySelectorAll('[data-kind]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-kind]').forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
    ['family', 'scientist'].forEach(kind => {
      const fields = document.querySelector(`#${kind}-fields`);
      fields.hidden = kind !== button.dataset.kind;
      fields.disabled = true;
    });
  });
});
document.querySelector('#submit-label').textContent = 'Форма временно недоступна';
