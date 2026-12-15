'use strict';
document.querySelectorAll('[data-kind]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-kind]').forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
    ['family', 'scientist'].forEach(kind => {
      document.querySelector(`#${kind}-fields`).hidden = kind !== button.dataset.kind;
    });
  });
});
// Yandex embed height protocol, restricted to the expected origin and frame.
const frames = [...document.querySelectorAll('#question-form iframe')];
window.addEventListener('message', event => {
  if (event.origin !== 'https://forms.yandex.ru') return;
  const frame = frames.find(item => item.contentWindow === event.source);
  if (!frame) return;
  try {
    const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
    const height = Number(data?.['iframe-height']);
    if (Number.isFinite(height) && height > 0 && height < 20000) frame.style.height = `${Math.max(400, height)}px`;
  } catch { /* Ignore unrelated messages. */ }
});
