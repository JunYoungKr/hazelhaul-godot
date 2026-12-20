'use strict';

const select = (selector, node = document) => node.querySelector(selector);
const all = (selector, node = document) => Array.from(node.querySelectorAll(selector));

for (const group of all('[data-switch]')) {
  const buttons = all('[data-select]', group);
  const show = button => {
    const value = button.dataset.select;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    all('[data-frame]', group).forEach(item => { item.hidden = item.dataset.frame !== value; });
  };
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => show(button));
    button.addEventListener('keydown', e => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      const i = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length-1 : (index+delta+buttons.length)%buttons.length;
      buttons[i].focus();
      show(buttons[i]);
    });
  });
}

const menu = select('#navtoggle');
const nav = select('#sections');
function setMenu(state) {
  nav.classList.toggle('open', state);
  menu.setAttribute('aria-expanded', String(state));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
const copy = select('#copy');
let copyReset;
copy.addEventListener('click', async () => {
  const code = select('#gd');
  const label = select('span', copy);
  try {
    await navigator.clipboard.writeText(code.textContent+'\n');
    label.textContent = copy.dataset.copied;
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    label.textContent = copy.dataset.selectLabel;
  }
  clearTimeout(copyReset);
  copyReset = setTimeout(() => { label.textContent = copy.dataset.copy; }, 2600);
});

const player = select('#player');
const container = select('.gamebox', player);
const loading = select('#loading');
const opener = select('[data-play]');
opener.addEventListener('click', e => {
  if (!player.showModal || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  if (player.open) return;
  loading.hidden = false;
  player.showModal();
  document.body.classList.add('playing');
  const frame = document.createElement('iframe');
  frame.title = 'First Haul · Godot 4';
  frame.allowFullscreen = true;
  frame.addEventListener('load', () => { loading.hidden = true; });
  frame.src = opener.href;
  container.appendChild(frame);
});
select('#closegame').addEventListener('click', () => player.close());
player.addEventListener('click', e => {
  if (e.target !== player) return;
  const r = player.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) player.close();
});
player.addEventListener('close', () => {
  select('iframe', container)?.remove();
  document.body.classList.remove('playing');
  opener.focus({preventScroll:true});
});
