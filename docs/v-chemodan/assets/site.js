const photos = {
  open: ['Пенал с оснасткой', 'Открытый пенал со свёрлами и битами на распечатанной схеме'],
  closed: ['Пенал в закрытом виде', 'Белый пенал с закрытой крышкой на столе над сборочной схемой']
};
const controls = document.querySelectorAll('[data-photo]');
const photo = document.getElementById('photo');
for (const button of controls) {
  button.addEventListener('click', () => {
    const key = button.dataset.photo;
    const [caption, description] = photos[key];
    photo.src = 'assets/' + key + '.webp';
    photo.alt = description;
    document.getElementById('photo-link').href = photo.src;
    document.getElementById('caption').textContent = caption;
    for (const control of controls) control.setAttribute('aria-pressed', String(control === button));
  });
}
