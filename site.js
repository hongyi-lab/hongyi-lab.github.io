'use strict';

const portfolioURL = new URL('.', document.baseURI).href;
for (const trigger of document.querySelectorAll('[data-open]')) {
  trigger.setAttribute('aria-haspopup', 'dialog');
  trigger.addEventListener('click', () => {
    const panel = document.getElementById(trigger.dataset.open);
    panel.showModal();
    panel.scrollTop = 0;
  });
}
for (const panel of document.querySelectorAll('dialog')) {
  panel.querySelector('[data-close]').addEventListener('click', () => panel.close());
  panel.addEventListener('click', event => {
    const r = panel.getBoundingClientRect();
    if (event.target === panel && (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)) panel.close();
  });
}
document.querySelector('#copy').addEventListener('click', async () => {
  const status = document.querySelector('.status');
  try {
    await navigator.clipboard.writeText(portfolioURL);
    status.textContent = 'Link copied';
  } catch {
    status.textContent = portfolioURL;
    const s = window.getSelection();
    s.selectAllChildren(status);
  }
});
document.querySelector('#share').addEventListener('close', () => {
  document.querySelector('.status').textContent = '';
});


const figureOptions = document.querySelectorAll('.figure-options button');
for (const button of figureOptions) {
  button.addEventListener('click', () => {
    for (const option of figureOptions) {
      const selected = button === option;
      option.setAttribute('aria-pressed', String(selected));
      document.getElementById(option.getAttribute('aria-controls')).hidden = !selected;
    }
  });
}
