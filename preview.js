const dialog = document.querySelector('#preview');
const samples = Array.from(document.querySelectorAll('[data-preview]'));
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const image = document.querySelector('#page');
const title = document.querySelector('#sample-title');
const count = document.querySelector('#count');
let position = 0;
let trigger;
function show(index) {
  const sample = samples[index];
  if (!sample) return;
  position = index;
  image.src = sample.href;
  image.alt = sample.querySelector('img').alt;
  title.textContent = sample.querySelector('span').textContent;
  count.textContent = `${index + 1} of ${samples.length}`;
  previous.disabled = index === 0;
  next.disabled = index === samples.length - 1;
}
if (typeof dialog.showModal === 'function') {
  samples.forEach((sample, index) => sample.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = sample;
    show(index);
    dialog.showModal();
    document.querySelector('#close').focus();
  }));
  document.querySelector('#close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => trigger?.focus());
  previous.addEventListener('click', () => show(position - 1));
  next.addEventListener('click', () => show(position + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(position - 1);
    if (event.key === 'ArrowRight') show(position + 1);
  });
}
