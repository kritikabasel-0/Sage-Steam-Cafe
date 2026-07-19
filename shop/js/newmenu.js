const book = document.querySelector(".book");
const navbar = document.querySelector(".navbar");
const papers = [
  document.getElementById("paper1"),
  document.getElementById("paper2"),
  document.getElementById("paper3"),
  document.getElementById("paper4"),
  document.getElementById("paper5"),
  document.getElementById("paper6"),
  document.getElementById("paper7"),
  document.getElementById("paper8"),
];
let currentPaper = 0;
let opened = false;
let locked = false;

function updateStack() {
  papers.forEach((paper, index) => {
    paper.style.zIndex =
      index < currentPaper ? index + 1 : papers.length - index + 50;
  });
}

updateStack();

window.addEventListener("wheel", (e) => {
  if (locked) return;

  // SCROLL DOWN
  if (e.deltaY > 0) {
    // OPEN COVER
    if (!opened) {
      navbar.classList.add("sticky");

      locked = true;

      opened = true;

      book.classList.add("open");

      setTimeout(() => {
        locked = false;
      }, 1200);

      return;
    }

    // TURN PAGE
    if (currentPaper < papers.length - 1) {
      locked = true;

      papers[currentPaper].classList.add("flipped");

      currentPaper++;

      updateStack();

      setTimeout(() => {
        locked = false;
      }, 1200);

      return;
    }

    // LAST PAGE (don't flip it)
    if (currentPaper === papers.length - 1) {
      locked = true;

      book.classList.remove("open");
      navbar.classList.remove("sticky");

      opened = false;

      setTimeout(() => {
        papers.forEach((p) => p.classList.remove("flipped"));

        currentPaper = 0;

        updateStack();

        locked = false;
      }, 1200);

      return;
    }

    // CLOSE BOOK AFTER LAST PAGE
    locked = true;

    book.classList.remove("open");

    opened = false;

    setTimeout(() => {
      papers.forEach((p) => p.classList.remove("flipped"));

      currentPaper = 0;

      updateStack();

      locked = false;
    }, 1200);
  }

  // SCROLL UP
  else {
    if (currentPaper > 0) {
      locked = true;

      currentPaper--;

      papers[currentPaper].classList.remove("flipped");

      updateStack();

      setTimeout(() => {
        locked = false;
      }, 1200);

      return;
    }

    if (opened) {
      locked = true;

      opened = false;

      book.classList.remove("open");

      setTimeout(() => {
        locked = false;
      }, 1200);
    }
  }
});
