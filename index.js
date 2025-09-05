// ANIMATION DE DEPART
window.addEventListener("load", () => {
  const intro = document.querySelector(".intro");
  const home = document.querySelector(".home");
  const navbar = document.querySelector(".custom-navbar");

  // Empêche de scroller pendant l'intro
  document.body.style.overflow = "hidden";

  let finished = false;
  let startY = null;
  const SWIPE_THRESHOLD = 60; // px, un peu plus permissif

  function finishIntro() {
    if (finished) return;
    finished = true;

    // Sécurité : nettoie le timer auto si présent
    clearTimeout(autoTimer);

    intro.style.transition = "opacity 0.5s ease";
    intro.style.opacity = "0";

    const complete = () => {
      intro.style.display = "none";
      if (home) {
        home.style.opacity = "1";
        home.style.transform = "translateY(0)";
      }
      if (navbar) navbar.classList.add("show");
      document.body.style.overflow = "auto";
      intro.removeEventListener("transitionend", complete);
    };

    // Au cas où l'événement transitionend ne se déclenche pas
    intro.addEventListener("transitionend", complete);
    setTimeout(complete, 700);
  }

  // Auto-fin au bout de 3.5s si pas d'interaction
  const autoTimer = setTimeout(finishIntro, 3500);

  // ----- GESTES -----
  // Pointer Events : couvre tactile + souris
  const onPointerDown = (e) => {
    startY = e.clientY ?? (e.touches && e.touches[0]?.clientY) ?? null;
  };

  const onPointerUp = (e) => {
    const endY =
      (e.clientY !== undefined ? e.clientY : null) ??
      (e.changedTouches && e.changedTouches[0]?.clientY) ?? null;

    if (startY !== null && endY !== null) {
      // Swipe vers le haut = le doigt monte (startY > endY)
      if (startY - endY > SWIPE_THRESHOLD) {
        finishIntro();
      }
    }
    startY = null;
  };

  intro.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("pointerup", onPointerUp, { passive: true });

  // Molette / trackpad pour desktop : un scroll vers le bas (deltaY>0) saute l'intro
  const onWheel = (e) => {
    if (e.deltaY > 10) finishIntro();
  };
  intro.addEventListener("wheel", onWheel, { passive: true });

  // Accessibilité / fallback : touche Entrée ou Espace saute l'intro
  window.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") finishIntro();
  });
});


// MENU BURGER INTERACTIF
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("menu");

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (menu.style.display === "flex") {
      menu.style.display = "none";
    } else {
      menu.style.display = "flex";
    }
  });

  document.addEventListener("click", (e) => {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.style.display = "none";
    }
  });
});


// Section a propos
const qualities = document.querySelectorAll('.quality');
let current = 0;

function showNextQuality() {
  qualities.forEach((q, i) => {
    q.classList.remove('active', 'exit');
    if (i === current) {
      q.classList.add('active');
    } else if (i === (current - 1 + qualities.length) % qualities.length) {
      q.classList.add('exit');
    }
  });

  current = (current + 1) % qualities.length;
}

// Affiche la première qualité immédiatement
showNextQuality();

// Change toutes les 3 secondes
setInterval(showNextQuality, 3000);

// BOUTON CV
const openCvBtn = document.getElementById('open-cv');
const modal = document.getElementById('modal-cv');
const closeBtn = document.getElementById('close-cv');

openCvBtn.addEventListener('click', e => {
  e.preventDefault();
  modal.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Fermer modal si clic en dehors du contenu
modal.addEventListener('click', e => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// LES ONGLETS
const tabButtons = document.querySelectorAll('.tab-button');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Désactiver tous les boutons
    tabButtons.forEach(btn => btn.classList.remove('active'));
    // Cacher tout le contenu
    tabContents.forEach(content => content.style.display = 'none');

    // Activer bouton cliqué
    button.classList.add('active');
    // Afficher contenu lié
    const tab = button.getAttribute('data-tab');
    document.getElementById(tab).style.display = 'block';
  });
});

// ONGLET LOGICIEL
const subTabButtons = document.querySelectorAll('.sub-tab-button');
const subTabContents = document.querySelectorAll('.sub-tab-content');

subTabButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Désactive tous les sous-onglets
    subTabButtons.forEach(btn => btn.classList.remove('active'));
    subTabContents.forEach(content => content.style.display = 'none');

    // Active sous-onglet cliqué
    button.classList.add('active');
    const subtab = button.getAttribute('data-subtab');
    document.getElementById(subtab).style.display = 'flex';
  });
});


// CARROUSEL ENTREPRISES
const swiper = new Swiper('.mySwiper', {
  effect: 'coverflow',
  grabCursor: true,
  centeredSlides: true,
  loop: true,
  slidesPerView: 3,
  spaceBetween: 30,
  coverflowEffect: {
    rotate: 50,
    stretch: 0,
    depth: 100,
    modifier: 1,
    slideShadows: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    }
  }
});

