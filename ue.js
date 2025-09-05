document.addEventListener("DOMContentLoaded", () => {
  const sideList = document.getElementById('sideList');
  const mainFeature = document.getElementById('mainFeature');
  const mainTitle = document.getElementById('mainTitle');
  const mainDate = document.getElementById('mainDate');
  const mainButton = document.getElementById('mainButton');
  const toggle = document.getElementById("menuToggle");
  const menu = document.getElementById("menu");

  if (toggle && menu) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      menu.classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
      if (!toggle.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove("show");
      }
    });
  }

  // ONGLET ET HERO
  document.addEventListener("DOMContentLoaded", function () {
    const tabs = document.querySelectorAll(".tab-content");
    tabs.forEach(tab => tab.style.display = "none");

    document.getElementById("hero").scrollIntoView({ behavior: "smooth" });
  });
  window.addEventListener("load", () => {
    window.scrollTo(0, 0);
    const heroSection = document.getElementById("hero");
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: "auto", block: "start" });
    } else {
      const ueSection = document.querySelector(".ue-section");
      if (ueSection) {
        ueSection.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }
  });


  // MODALE

  // Modale (exprimer)
  document.querySelectorAll('.ue-image').forEach(img => {
    img.addEventListener('click', function () {
      const modal = document.getElementById("imageModal");
      const modalImg = document.getElementById("modalImg");
      const caption = document.getElementById("modalCaption");
      modal.style.display = "flex";
      modalImg.src = this.src;
      caption.textContent = this.alt || "Aperçu du visuel";
    });
  });
  const modal = document.getElementById("imageModal");
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeImageModal();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeImageModal();
    }
  });
  showImage(0); t
  const firstTab = document.querySelector('.tabs-wrapper .tab-button');
  if (firstTab) {
    firstTab.scrollIntoView({ behavior: 'smooth', inline: 'start' });
  }
});

// MODALE IMAGE ZOOM
function closeImageModal() {
  const modal = document.getElementById("imageModal");
  modal.style.display = "none";
  const modalImg = document.getElementById("modalImg");
  modalImg.src = "";
}

// MODALE UE3
function openUe3Modal() {
  document.getElementById("ue3-modal").style.display = "flex";
}
function closeUe3Modal() {
  document.getElementById("ue3-modal").style.display = "none";
}

// ONGLET UE
function openTab(evt, tabId) {
  const contents = document.querySelectorAll('.tab-content');
  const buttons = document.querySelectorAll('.tab-button');
  contents.forEach(c => c.classList.remove('active'));
  buttons.forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  evt.currentTarget.classList.add('active');
}

window.addEventListener("load", () => {
  window.scrollTo(0, 0);
  const ueSection = document.querySelector(".ue-section");
  if (ueSection) {
    ueSection.scrollIntoView({ behavior: "auto", block: "start" });
  }
});

// Slider mobile
function showImage(index) {
  const images = document.querySelectorAll('.ue-image');
  if (images.length === 0) return;

  if (index < 0) index = images.length - 1;
  if (index >= images.length) index = 0;
  currentIndex = index;

  images.forEach((img, i) => {
    img.classList.toggle('active', i === index);
  });
}

function changeImage(button, direction) {
  showImage(currentIndex + direction);
}

function switchStackedImage() {
  const images = document.querySelectorAll('.stack-image');
  images.forEach(img => img.classList.toggle('active'));
}

document.addEventListener("DOMContentLoaded", () => {
  const tabsWrapper = document.querySelector('.tabs-wrapper');
  const firstTab = document.querySelector('.tab-button');

});

function openTabFromSelect(select) {
  const tabId = select.value;
  const buttons = document.querySelectorAll('.tab-button');
  const contents = document.querySelectorAll('.tab-content');

  contents.forEach(c => c.classList.remove('active'));
  buttons.forEach(b => b.classList.remove('active'));

  document.getElementById(tabId).classList.add('active');
}

// GALERIE
const customModal = document.getElementById('custom-modal');
const customModalImg = document.getElementById('custom-modal-img');
const customModalCaption = document.getElementById('custom-modal-caption');
const customModalClose = document.getElementById('custom-modal-close');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const title = item.querySelector('.image-overlay').textContent;

    customModalImg.src = img.src;
    customModalImg.alt = img.alt;
    customModalCaption.textContent = title;

    customModal.classList.add('show');
  });
});

customModal.addEventListener('click', (e) => {
  if (e.target === customModal) {
    customModal.classList.remove('show');
  }
});
customModalClose.addEventListener('click', () => {
  customModal.classList.remove('show');
});


document.querySelectorAll('.gallery-img').forEach(img => {
  img.addEventListener('click', function () {
    if (window.innerWidth <= 768) { // ✅ Seulement mobile
      const modal = document.getElementById("imgModal");
      const modalImg = document.getElementById("modalImage");
      modal.style.display = "flex";
      modalImg.src = this.src;
    }
  });
});

document.querySelector('.close-modal').addEventListener('click', function () {
  document.getElementById("imgModal").style.display = "none";
});

(function () {
  const modal = document.getElementById("imgModal");
  const modalImg = document.getElementById("modalImage");
  const closeBtn = document.querySelector(".close-modal");

  function closeImgModal() {
    if (!modal) return;
    modal.style.display = "none";
    if (modalImg) modalImg.src = "";
  }

  // clic sur la croix
  if (closeBtn) {
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeImgModal();
    });
  }

  // clic sur l'overlay (à l'extérieur de l'image) => ferme
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeImgModal();
    });
  }

  // empêcher le clic sur l'image de fermer la modale
  if (modalImg) {
    modalImg.addEventListener("click", (e) => {
      e.stopPropagation();
    });
  }

  // touche Échap ferme la modale
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" || e.key === "Esc") {
      closeImgModal();
    }
  });
})();

// MODALE
function openArtworkModal(img) {
  const modal = document.getElementById('artwork-modal');
  const modalImg = document.getElementById('artwork-modal-img');
  modal.style.display = 'flex';
  modalImg.src = img.src;
}

document.querySelector('.artwork-modal-close').onclick = function () {
  document.getElementById('artwork-modal').style.display = 'none';
};

// Sélection des images desktop
const ue5Images = document.querySelectorAll('.ue5-image-left, .ue5-image-right');
const ue5Modal = document.getElementById('ue5-modal');
const ue5ModalImg = document.getElementById('ue5-modal-img');
const ue5ModalClose = document.querySelector('.ue5-modal-close');

// Fonction pour ouvrir le modal
ue5Images.forEach(img => {
  img.addEventListener('click', () => {
    if (window.innerWidth > 768) {
      ue5Modal.style.display = 'flex';
      ue5ModalImg.src = img.src;
    }
  });
});

// Fermer le modal
ue5ModalClose.addEventListener('click', () => {
  ue5Modal.style.display = 'none';
});

document.querySelectorAll('.tab-section5').forEach(section => {
  const buttons = section.querySelectorAll('.tab-button');
  const contents = section.querySelectorAll('.tab-content');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-target');
      const targetContent = section.querySelector('#' + targetId);

      // Toggle : si déjà actif, on cache
      if (targetContent.classList.contains('active')) {
        targetContent.classList.remove('active');
      } else {
        contents.forEach(content => content.classList.remove('active'));
        targetContent.classList.add('active');
      }
    });
  });
});

// CARROUSELS
const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');

const getSlideWidth = () => slides[0].getBoundingClientRect().width;

const setSlidePositions = () => {
  const slideWidth = getSlideWidth();
  slides.forEach((slide, index) => {
    slide.style.left = (slideWidth + 16) * index + 'px';
  });
};

setSlidePositions();

let currentIndex = 0;

const moveToSlide = (index) => {
  const slideWidth = getSlideWidth();
  const newPosition = -((slideWidth + 16) * index);
  track.style.transform = `translateX(${newPosition}px)`;
  currentIndex = index;
};

nextButton.addEventListener('click', () => {
  const slidesToShow = window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
  if (currentIndex < slides.length - slidesToShow) {
    moveToSlide(currentIndex + 1);
  }
});

prevButton.addEventListener('click', () => {
  if (currentIndex > 0) {
    moveToSlide(currentIndex - 1);
  }
});

window.addEventListener('resize', () => {
  setSlidePositions();
  moveToSlide(currentIndex);
});

