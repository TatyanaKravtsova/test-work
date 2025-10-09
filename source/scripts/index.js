/* в этот файл добавляет скрипты*/
document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.main-header__menu-button');
  const nav = document.querySelector('.main-header__nav');
  menuButton.addEventListener('click', () => {
    nav.classList.toggle('main-header__nav--opened');
    menuButton.classList.toggle('main-header__menu-button--opened');
  });
});


const slider = document.querySelector('.filters-form__slider');
noUiSlider.create(slider, {
  start: [0, 850],
  connect: true,
  range: {
    'min': 0,
    'max': 1000
  }
});

const inputMin = document.getElementById('min-price');
const inputMax = document.getElementById('max-price');

slider.noUiSlider.on('update', (values) => {
  inputMin.value = Math.round(values[0]);
  inputMax.value = Math.round(values[1]);
});


inputMin.addEventListener('change', function() {
  slider.noUiSlider.set([this.value || 0, null]); // только min при изменении
});
inputMax.addEventListener('change', function() {
  slider.noUiSlider.set([null, this.value || 1000]); // только max при изменении
});


const select = document.querySelector('.catalog__sort-select');
const wrapper = document.querySelector('.catalog__sort-wrapper');
select.addEventListener('click', () => wrapper.classList.toggle('open'));
select.addEventListener('blur', () => wrapper.classList.remove('open'));
