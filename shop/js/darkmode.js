// =====================================
// DARK MODE TOGGLE
// =====================================

const darkToggle = document.getElementById("darkToggle");

if (darkToggle) {
  darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      darkToggle.classList.remove("bi-moon-stars");

      darkToggle.classList.add("bi-sun");

      localStorage.setItem("theme", "dark");
    } else {
      darkToggle.classList.remove("bi-sun");

      darkToggle.classList.add("bi-moon-stars");

      localStorage.setItem("theme", "light");
    }
  });
}

// Remember theme after refresh

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");

  if (darkToggle) {
    darkToggle.classList.remove("bi-moon-stars");

    darkToggle.classList.add("bi-sun");
  }
}
