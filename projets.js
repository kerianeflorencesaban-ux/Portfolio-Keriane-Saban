/* === MENU === */
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("menu");

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.classList.toggle("show");
  });

  document.addEventListener("click", (e) => {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove("show");
    }
  });
});

/* === PHOTOS === */
// Carousel vertical
const slides = document.querySelectorAll('.slide');
const numbers = document.querySelectorAll('.carousel-numbers .number');
let currentIndex = 0;
function showSlide(index) {
  slides.forEach((s, i) => s.classList.remove('active'));
  slides[index].classList.add('active');
  numbers.forEach((n, i) => n.classList.toggle('active', i === index));
}
setInterval(() => { currentIndex = (currentIndex + 1) % slides.length; showSlide(currentIndex); }, 5000);
numbers.forEach((n, i) => n.addEventListener('click', () => { currentIndex = i; showSlide(currentIndex); }));

// Modale affiches
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
document.querySelectorAll('.poster-card').forEach(card => {
  card.addEventListener('click', () => { modal.style.display = 'flex'; modalImg.src = card.querySelector('img').src; });
});
document.querySelector('.modal .close').addEventListener('click', () => { modal.style.display = 'none'; });
window.addEventListener('click', e => { if (e.target === modal) modal.style.display = 'none'; });

// Carrousels Instagram
document.querySelectorAll('.insta-carousel').forEach(carousel => {
  const images = carousel.querySelectorAll('img');
  const prevBtn = carousel.querySelector('.prev');
  const nextBtn = carousel.querySelector('.next');
  const indicators = carousel.querySelector('.carousel-indicators');
  let index = 0;

  images.forEach((_, i) => {
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    indicators.appendChild(dot);
    dot.addEventListener('click', () => { index = i; updateCarousel(); });
  });

  const dots = indicators.querySelectorAll('span');

  function updateCarousel() {
    images.forEach((img, i) => {
      img.classList.remove('active', 'prev');
      if (i === index) img.classList.add('active');
      else if (i === (index - 1 + images.length) % images.length) img.classList.add('prev');
      dots[i].classList.toggle('active', i === index);
    });
  }

  prevBtn.addEventListener('click', () => { index = (index - 1 + images.length) % images.length; updateCarousel(); });
  nextBtn.addEventListener('click', () => { index = (index + 1) % images.length; updateCarousel(); });

  // Swipe tactile
  let startX = 0, endX = 0;
  carousel.addEventListener('touchstart', e => { startX = e.touches[0].clientX; });
  carousel.addEventListener('touchmove', e => { endX = e.touches[0].clientX; });
  carousel.addEventListener('touchend', () => {
    if (startX - endX > 50) { index = (index + 1) % images.length; updateCarousel(); }
    else if (endX - startX > 50) { index = (index - 1 + images.length) % images.length; updateCarousel(); }
  });
});

// REEL
function toggleInfo() {
  const infoBox = document.getElementById("infoBox");
  infoBox.style.display = (infoBox.style.display === "block") ? "none" : "block";
}