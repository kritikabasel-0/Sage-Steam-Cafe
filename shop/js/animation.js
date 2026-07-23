// ======================================
// Gallery Lightbox
// ======================================

const photos = document.querySelectorAll(".polaroid");
const lightbox = document.querySelector(".gallery-lightbox");
const lightboxImage = document.querySelector(".gallery-lightbox img");
const closeBtn = document.querySelector(".close-lightbox");

let currentIndex = 0;

photos.forEach((photo, index) => {
  photo.addEventListener("click", () => {
    currentIndex = index;

    lightboxImage.src = photo.dataset.image;

    lightbox.style.display = "flex";

    document.body.style.overflow = "hidden";
  });
});

closeBtn.addEventListener("click", closeGallery);

lightbox.addEventListener("click", function (e) {
  if (e.target === lightbox) {
    closeGallery();
  }
});

function closeGallery() {
  lightbox.style.display = "none";

  document.body.style.overflow = "auto";
}
// ======================================
// Keyboard Navigation
// ======================================

document.addEventListener("keydown", function (e) {
  if (lightbox.style.display !== "flex") return;

  if (e.key === "ArrowRight") {
    currentIndex++;

    if (currentIndex >= photos.length) {
      currentIndex = 0;
    }

    lightboxImage.src = photos[currentIndex].dataset.image;
  }

  if (e.key === "ArrowLeft") {
    currentIndex--;

    if (currentIndex < 0) {
      currentIndex = photos.length - 1;
    }

    lightboxImage.src = photos[currentIndex].dataset.image;
  }

  if (e.key === "Escape") {
    closeGallery();
  }
});
// ======================================
// Fade In Sections
// ======================================

const sections = document.querySelectorAll(".fade-section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

sections.forEach((section) => observer.observe(section));
// ======================================
// Hero Parallax
// ======================================

const hero = document.querySelector(".gallery-hero");

window.addEventListener("scroll", () => {
  let offset = window.pageYOffset;

  hero.style.backgroundPositionY = offset * 0.45 + "px";
});
// ======================================
// Floating Polaroids
// ======================================

photos.forEach((photo) => {
  photo.addEventListener("mousemove", (e) => {
    const rect = photo.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = (y - rect.height / 2) / 18;
    const rotateY = (rect.width / 2 - x) / 18;

    photo.style.transform = `perspective(1000px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         translateY(-10px)
         scale(1.03)`;
  });

  photo.addEventListener("mouseleave", () => {
    photo.style.transform = "";
  });
});
