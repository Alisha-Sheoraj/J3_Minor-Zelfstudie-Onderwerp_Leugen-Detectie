const cards = document.querySelectorAll(".card");
const lightbox = document.getElementById("lightbox");
const largeImage = document.getElementById("largeImage");
const closeButton = document.getElementById("close");
const flipCard = document.getElementById("flipCard");
const flipScene = document.querySelector(".flip-scene");
const caption = document.getElementById("caption");
const flipAction = document.getElementById("flipAction");
const backAction = document.getElementById("backAction");
const infoTitle = document.getElementById("infoTitle");
const infoSubtitle = document.getElementById("infoSubtitle");
const infoMeaning = document.getElementById("infoMeaning");
const infoDescription = document.getElementById("infoDescription");
const infoSituation = document.getElementById("infoSituation");
const filterButtons = document.querySelectorAll(".filter-button");


function openCard(card) {
  const image = card.querySelector("img");

  const ratio = image.naturalWidth / image.naturalHeight;

  const maxWidth = Math.min(340, window.innerWidth * 0.76);
  const maxHeight = window.innerHeight * 0.75;

  let width = maxWidth;
  let height = width / ratio;

  if (height > maxHeight) {
    height = maxHeight;
    width = height * ratio;
  }

lightbox.classList.toggle(
  "highlight-situation",
  card.dataset.highlight === "true"
);
  flipScene.style.width = `${width}px`;
  flipScene.style.height = `${height}px`;

  largeImage.src = image.src;
  largeImage.alt = image.alt;

  caption.textContent = card.dataset.title;

  infoTitle.textContent = card.dataset.title;
  infoSubtitle.textContent = card.dataset.subtitle;
  infoMeaning.textContent = card.dataset.meaning;
  infoDescription.textContent = card.dataset.description;
  infoSituation.textContent = card.dataset.situation;

  lightbox.classList.remove("show-back");

  flipCard.style.transition = "none";
  flipCard.style.transform = "rotateY(0deg) scale(.72)";

  lightbox.classList.add("active");

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      flipCard.style.transition = "";
      flipCard.style.transform = "";
    });
  });

  closeButton.focus();
}

function showBack() {
  lightbox.classList.add("show-back");
}

function showFront() {
  lightbox.classList.remove("show-back");
}

function closeCard() {
  lightbox.classList.remove("active", "show-back");
}

cards.forEach(card => {
  card.addEventListener("click", () => openCard(card));
});
flipAction.addEventListener("click", showBack);
backAction.addEventListener("click", showFront);
closeButton.addEventListener("click", closeCard);
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeCard();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && lightbox.classList.contains("active")) closeCard();
});
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    cards.forEach(card => {
      if (filter === "all") {
        card.hidden = false;
      } else {
        card.hidden = card.dataset.highlight !== "true";
      }
    });

    filterButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
  });
});

