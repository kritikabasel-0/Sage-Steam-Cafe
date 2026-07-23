/*==============================
SCROLL REVEAL
==============================*/

const reveals = document.querySelectorAll(
  ".experience-card,.drink-card,.story,.stats,.gallery-grid img,.testimonial-card,.newsletter-box",
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

reveals.forEach((el) => {
  el.classList.add("hidden");

  revealObserver.observe(el);
});

/*==============================
COUNTERS
==============================*/

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const counter = entry.target;

      const target = +counter.dataset.target;

      let count = 0;

      const speed = target / 120;

      const update = () => {
        count += speed;

        if (count < target) {
          counter.innerText = Math.floor(count).toLocaleString();

          requestAnimationFrame(update);
        } else {
          counter.innerText = target.toLocaleString();
        }
      };

      update();

      counterObserver.unobserve(counter);
    }
  });
});

counters.forEach((counter) => counterObserver.observe(counter));

/* ==============================
   LOADER
============================== */

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.style.opacity = "0";

    setTimeout(() => {
      loader.style.display = "none";
    }, 800);
  }, 2000);
});

/* ==============================
   DARK MODE
============================== */

const toggle = document.getElementById("darkModeToggle");

if (toggle) {
  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
}

/* ==============================
   BACK TO TOP
============================== */

const topBtn = document.getElementById("topButton");

if (topBtn) {
  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 500 ? "block" : "none";
  });

  topBtn.onclick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
}
/*==========================
FAQ
==========================*/

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    faqItems.forEach((faq) => {
      if (faq !== item) {
        faq.classList.remove("active");
      }
    });

    item.classList.toggle("active");
  });
});

const timelineItems = document.querySelectorAll(".timeline-event");

const timelineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.25,
  },
);

timelineItems.forEach((item) => {
  item.classList.add("hidden");

  timelineObserver.observe(item);
});
/*==============================
COFFEE MAP
==============================*/

const coffeeOrigins = {
  ethiopia: {
    title: "Ethiopia",
    flavor: "Floral • Citrus",
    description:
      "Bright acidity with notes of jasmine, bergamot and black tea.",
    tags: ["Light Roast", "1900m", "Washed"],
  },

  colombia: {
    title: "Colombia",
    flavor: "Chocolate • Caramel",
    description: "Balanced sweetness with creamy body and cocoa finish.",
    tags: ["Medium Roast", "1700m", "Washed"],
  },

  guatemala: {
    title: "Guatemala",
    flavor: "Nutty • Cocoa",
    description: "Rich body with roasted almonds and brown sugar.",
    tags: ["Medium Roast", "1600m", "Honey"],
  },

  nepal: {
    title: "Nepal",
    flavor: "Smooth • Fruity",
    description:
      "Rare Himalayan beans with delicate fruit notes and silky texture.",
    tags: ["Light Roast", "1400m", "Natural"],
  },
};

const points = document.querySelectorAll(".map-point");

points.forEach((point) => {
  point.addEventListener("click", () => {
    const data = coffeeOrigins[point.dataset.country];

    document.getElementById("origin-title").innerText = data.title;

    document.getElementById("origin-flavor").innerText = data.flavor;

    document.getElementById("origin-description").innerText = data.description;

    document.getElementById("tag1").innerText = data.tags[0];

    document.getElementById("tag2").innerText = data.tags[1];

    document.getElementById("tag3").innerText = data.tags[2];
  });
});
const menuBook = document.getElementById("menuBook");

window.addEventListener("scroll", () => {
  if (!menuBook) return;

  if (window.scrollY > 120) {
    menuBook.classList.add("open");
  } else {
    menuBook.classList.remove("open");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  // =====================================
  // CHOOSE CORNER
  // =====================================

  const corners = document.querySelectorAll(".corner-card");

  const chosenCornerDisplay = document.querySelector(".chosen-corner");

  let chosenCornerValue = "Not selected";

  corners.forEach((corner) => {
    const button = corner.querySelector(".corner-btn");

    button.addEventListener("click", (e) => {
      e.stopPropagation();

      corners.forEach((item) => {
        item.classList.remove("selected");
      });

      corner.classList.add("selected");

      chosenCornerValue = corner.dataset.corner;

      if (chosenCornerDisplay) {
        chosenCornerDisplay.textContent = chosenCornerValue;
      }
    });
  });

  // =====================================
  // EXPERIENCE
  // =====================================

  const experiences = document.querySelectorAll(".experience-card");

  const selectedExperience = document.querySelector(
    ".experience-selected span",
  );

  let chosenExperience = "Not selected";

  experiences.forEach((card) => {
    const button = card.querySelector(".experience-btn");

    button.addEventListener("click", (e) => {
      e.stopPropagation();

      experiences.forEach((item) => {
        item.classList.remove("selected");
      });

      card.classList.add("selected");

      chosenExperience = card.dataset.experience;

      selectedExperience.textContent = chosenExperience;
    });
  });

  // =====================================
  // GUEST COUNTER
  // =====================================

  let guests = 2;

  const guestDisplay = document.querySelector("#guest-count");

  const plus = document.querySelector("#plus");

  const minus = document.querySelector("#minus");

  plus?.addEventListener("click", () => {
    if (guests < 10) {
      guests++;

      guestDisplay.textContent = guests;
    }
  });

  minus?.addEventListener("click", () => {
    if (guests > 1) {
      guests--;

      guestDisplay.textContent = guests;
    }
  });

  // =====================================
  // RESERVATION
  // =====================================

  const reserveButton = document.querySelector(".confirm-reservation");

  reserveButton?.addEventListener("click", () => {
    const name = document.querySelector("#guest-name").value.trim();

    const email = document.querySelector("#guest-email").value.trim();

    const date = document.querySelector("#visit-date").value;

    if (
      chosenExperience === "Not selected" ||
      chosenCornerValue === "Not selected" ||
      name === "" ||
      email === "" ||
      date === ""
    ) {
      alert(
        "Please complete every required field before confirming your reservation.",
      );

      return;
    }

    document.querySelector(".summary-name").textContent = name;

    document.querySelector(".summary-experience").textContent =
      chosenExperience;

    document.querySelector(".summary-corner").textContent = chosenCornerValue;

    document.querySelector(".summary-guests").textContent = guests + " Guests";

    document.querySelector(".summary-date").textContent = date;

    document.querySelector(".summary-time").textContent =
      document.querySelector("#visit-time").value;

    document.querySelector(".reservation-modal").classList.add("show");
  });

  // =====================================
  // CLOSE MODAL
  // =====================================

  const modal = document.querySelector(".reservation-modal");

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
    }
  });

  // =====================================
  // SCROLL REVEAL
  // =====================================

  const reveals = document.querySelectorAll(".reveal");

  function revealOnScroll() {
    reveals.forEach((element) => {
      const position = element.getBoundingClientRect().top;

      if (position < window.innerHeight - 120) {
        element.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);

  revealOnScroll();
});
