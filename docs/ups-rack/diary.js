'use strict';
const cards = [...document.querySelectorAll('[data-large]')];
const light = document.querySelector('#light');
const big = document.querySelector('#big');
let active = 0;
function showCard(index) {
  active = (index + cards.length) % cards.length;
  const link = cards[active];
  big.src = link.href;
  big.alt = link.dataset.caption;
  document.querySelector('#caption').textContent = link.dataset.caption;
}
cards.forEach((card, index) => card.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !light.showModal) return;
  event.preventDefault();
  showCard(index);
  light.showModal();
}));
document.querySelector('#close').onclick = () => light.close();
document.querySelector('#prev').onclick = () => showCard(active - 1);
document.querySelector('#next').onclick = () => showCard(active + 1);
light.addEventListener('click', event => { if (event.target === light) light.close(); });
light.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showCard(active - 1);
  if (event.key === 'ArrowRight') showCard(active + 1);
});

const angle = document.querySelector('#angle');
const modelButton = document.querySelector('#model');
const photoButton = document.querySelector('#real');
const viewbox = document.querySelector('#viewbox');
const photobox = document.querySelector('#photobox');
const photo = document.querySelector('#pairphoto');
const photoNames = {'22':'Спереди', '25':'Справа'};
let iframe;
let ready = false;
let modelVisible = true;
const destination = location.protocol === 'file:' ? '*' : location.origin;
function sendAngle() {
  if (ready) iframe.contentWindow.postMessage({type:'eam-rack-camera', angle:angle.value}, destination);
}
function start() {
  if (iframe || !modelVisible) return;
  iframe = document.createElement('iframe');
  iframe.title = 'Интерактивная модель стойки Hiden';
  iframe.src = 'rack.html?diary=1';
  viewbox.replaceChildren(iframe);
}
window.addEventListener('message', event => {
  if (!iframe || event.source !== iframe.contentWindow || (destination !== '*' && event.origin !== location.origin)) return;
  if (event.data?.type === 'eam-rack-ready') {
    ready = true;
    sendAngle();
  }
});
function setMode(isModel) {
  modelVisible = isModel;
  modelButton.setAttribute('aria-pressed', String(isModel));
  photoButton.setAttribute('aria-pressed', String(!isModel));
  viewbox.classList.toggle('offstage', !isModel);
  viewbox.inert = !isModel;
  photobox.hidden = isModel;
  if (isModel) start();
}
modelButton.onclick = () => setMode(true);
photoButton.onclick = () => setMode(false);
angle.onchange = () => {
  const name = photoNames[angle.value];
  photo.src = 'photos/' + angle.value + '.webp';
  photo.alt = 'Готовая стойка, вид ' + name.toLowerCase();
  document.querySelector('#paircaption').textContent = 'Фото ' + angle.value + ' · ' + name;
  if (modelVisible) start();
  sendAngle();
};
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(item => item.isIntersecting)) {
      start();
      observer.disconnect();
    }
  });
  observer.observe(document.querySelector('.stagewrap'));
} else {
  document.querySelector('.waiting').textContent = 'Нажмите «3D-модель», чтобы открыть просмотрщик.';
}
