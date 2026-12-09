const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('.card')];
const status = document.querySelector('#catalog-status');

filters.hidden = false;
filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-filter]');
  if (!button || button.getAttribute('aria-pressed') === 'true') return;
  const category = button.dataset.filter;
  filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', item === button));
  let count = 0;
  cards.forEach(card => {
    const matches = category === 'all' || card.dataset.category.split(' ').includes(category);
    card.hidden = !matches;
    if (matches) count += 1;
    card.classList.toggle('appear', matches);
  });
  status.textContent = 'Показано товаров: ' + count;
});
cards.forEach(card => card.addEventListener('animationend', () => card.classList.remove('appear')));

const dialog = document.querySelector('#product-dialog');
const image = document.querySelector('#product-image');
const title = document.querySelector('#product-title');
const productCategory = document.querySelector('#product-category');
const description = document.querySelector('#product-description');
const close = dialog.querySelector('.close');
const photoControls = dialog.querySelector('.gallery-controls');
const photoStatus = dialog.querySelector('#photo-status');
let photos = [];
let photoIndex = 0;
let rotatedPhoto = -1;
let generatedPhoto = false;
let activeButton;
if (typeof dialog.showModal === 'function') {
  function showPhoto(index) {
    photoIndex = (index + photos.length) % photos.length;
    image.src = photos[photoIndex];
    image.alt = title.textContent + (generatedPhoto ? ' — иллюстрация' : ' — фото витрины ' + (photoIndex + 1));
    image.classList.toggle('rotate-stock-photo', photoIndex === rotatedPhoto);
    photoStatus.textContent = (photoIndex + 1) + ' / ' + photos.length;
  }
  dialog.querySelector('#previous-photo').addEventListener('click', () => showPhoto(photoIndex - 1));
  dialog.querySelector('#next-photo').addEventListener('click', () => showPhoto(photoIndex + 1));
  cards.forEach(card => {
    const button = card.querySelector('.details');
    button.hidden = false;
    button.addEventListener('click', () => {
      activeButton = button;
      const thumbnail = card.querySelector('img');
      title.textContent = card.querySelector('h3').textContent;
      productCategory.textContent = card.querySelector('.card-body p').textContent;
      description.textContent = card.dataset.description;
      photos = card.dataset.photos ? JSON.parse(card.dataset.photos) : [thumbnail.currentSrc || thumbnail.src];
      generatedPhoto = card.dataset.generatedPhoto === 'true';
      rotatedPhoto = Number(card.dataset.rotatedPhoto ?? -1);
      photoControls.hidden = photos.length < 2;
      showPhoto(0);
      dialog.showModal();
      close.focus();
    });
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const area = dialog.getBoundingClientRect();
      if (event.clientX < area.left || event.clientX > area.right ||
          event.clientY < area.top || event.clientY > area.bottom) dialog.close();
    }
  });
  dialog.addEventListener('close', () => activeButton?.focus());
}

const header = document.querySelector('.header');
const menu = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
header.dataset.enhanced = '';
function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const sections = sectionLinks.map(link => document.querySelector(link.hash));
let scheduled = false;
function updateNavigation() {
  const activationLine = Math.min(window.innerHeight * .42, header.offsetHeight + 132);
  const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= activationLine);
  sectionLinks.forEach((link, position) => {
    if (position === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scheduled = false;
}

function scheduleNavigationUpdate() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(updateNavigation);
}
window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
window.addEventListener('resize', scheduleNavigationUpdate);
updateNavigation();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.animate(
        [{ opacity: .65, transform: 'translateY(15px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 650, easing: 'cubic-bezier(.22, 1, .36, 1)' }
      );
      observer.unobserve(entry.target);
    });
  }, { threshold: .12 });
  document.querySelectorAll('.section-top, .about-inner, .visit > div').forEach(element => observer.observe(element));
}
