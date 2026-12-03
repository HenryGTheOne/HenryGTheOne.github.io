const photos = [...document.querySelectorAll('.gallery-card')];
const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('.lightbox-image');
const lightboxTitle = lightbox.querySelector('#lightbox-title');
const lightboxCaption = lightbox.querySelector('.lightbox-caption p');
let currentPhoto = 0;
let opener;

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const photo = photos[currentPhoto];
  lightboxImage.alt = photo.querySelector('img').alt;
  lightboxImage.src = photo.href;
  lightboxTitle.textContent = photo.querySelector('h2').textContent;
  lightboxCaption.textContent = photo.querySelector('p').textContent;
}

photos.forEach((photo, index) => {
  photo.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof lightbox.showModal !== 'function') return;
    event.preventDefault();
    opener = photo;
    showPhoto(index);
    lightbox.showModal();
  });
});

lightbox.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => showPhoto(currentPhoto + Number(button.dataset.step)));
});
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('close', () => opener.focus());
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(currentPhoto + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
