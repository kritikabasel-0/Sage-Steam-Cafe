const book = document.getElementById("book");
const pageContent = document.getElementById("pageContent");

let currentPage = 0;

const pages = [
  {
    title: "Welcome",
    text: "Every recipe begins with fresh ingredients, slow craftsmanship and meaningful moments. Scroll to begin exploring our handcrafted menu.",
  },

  {
    title: "Breakfast",
    text: "Fresh croissants, avocado toast, artisan eggs, pancakes with maple syrup and seasonal fruit bowls.",
  },

  {
    title: "Lunch",
    text: "Roasted vegetable sandwiches, creamy mushroom pasta, grilled chicken wraps and fresh salads.",
  },

  {
    title: "Dinner",
    text: "Signature steaks, herb roasted salmon, handmade pasta and comforting seasonal specials.",
  },

  {
    title: "Coffee",
    text: "Forest Latte, Hazelnut Mocha, Flat White, Cappuccino, Espresso and Pour Over selections.",
  },

  {
    title: "Tea",
    text: "Matcha, Earl Grey, Chamomile, Jasmine Green Tea and Botanical Herbal Blends.",
  },

  {
    title: "Cold Drinks",
    text: "Iced Latte, Cold Brew, Strawberry Matcha, Lemonade and Sparkling Botanical Soda.",
  },

  {
    title: "Bakery",
    text: "Butter Croissants, Cinnamon Rolls, Blueberry Muffins and Homemade Sourdough.",
  },

  {
    title: "Desserts",
    text: "Cheesecake, Tiramisu, Chocolate Tart, Brownies and Seasonal Cakes.",
  },
];

function renderPage() {
  book.classList.add("turning");

  setTimeout(() => {
    pageContent.innerHTML = `

<h2>${pages[currentPage].title}</h2>

<p>${pages[currentPage].text}</p>

`;

    book.classList.remove("turning");
  }, 300);
}

renderPage();

let ticking = false;

window.addEventListener("wheel", (e) => {
  if (ticking) return;

  ticking = true;

  if (currentPage === 0 && e.deltaY > 0) {
    book.classList.add("open");
  }

  if (e.deltaY > 0) {
    if (currentPage < pages.length - 1) {
      currentPage++;

      renderPage();
    }
  } else {
    if (currentPage > 0) {
      currentPage--;

      renderPage();
    } else {
      book.classList.remove("open");
    }
  }

  setTimeout(() => {
    ticking = false;
  }, 700);
});
