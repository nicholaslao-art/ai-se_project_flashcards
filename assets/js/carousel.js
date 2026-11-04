import { hexToString, removeColorClasses, stringToHex } from "./colors.js";
import { decks } from "./decks.js";

function renderCarouselView(deck) {
  let currentIndex = 0;
  let showingQuestion = true;

  const carouselContainerEl = document.querySelector("#carousel");
  const leftBtn = carouselContainerEl.querySelector(".carousel__btn_type_left");
  const rightBtn = carouselContainerEl.querySelector(
    ".carousel__btn_type_right",
  );
  const buttonEl = carouselContainerEl.querySelectorAll(".carousel__btn");
  const sectionTitleEl = carouselContainerEl.querySelector(".carousel__title");
  const cardEl = carouselContainerEl.querySelector(".carousel__card");
  const cardTextEl = cardEl.querySelector(".carousel__card-text");
  const flipBtn = carouselContainerEl.querySelector(".carousel__btn_type_flip");

  function disableButton(buttonEl) {
    buttonEl.classList.add("carousel__btn_disabled");
    buttonEl.disabled = true;
  }
  function enableButton(buttonEl) {
    buttonEl.classList.remove("carousel__btn_disabled");
    buttonEl.removeAttribute("disabled");
  }

  function updateArrows() {
    if (currentIndex === 0) {
      disableButton(leftBtn);
    } else {
      enableButton(leftBtn);
    }

    if (currentIndex === deck.cards.length - 1) {
      disableButton(rightBtn);
    } else {
      enableButton(rightBtn);
    }
  }

  function updateDisplay() {
    removeColorClasses(cardEl);
    updateArrows();
    hexToString(deck.color);
    cardEl.classList.add(`carousel__card_color_${hexToString(deck.color)}`);
    sectionTitleEl.textContent = `${deck.name} (${currentIndex + 1}/${deck.cards.length})`;
    if (showingQuestion) {
      cardTextEl.textContent = deck.cards[currentIndex].question;
    } else {
      cardTextEl.textContent = deck.cards[currentIndex].answer;
      cardEl.classList.add("carousel__card_color_white");
    }
  }
  function flipCard() {
    showingQuestion = !showingQuestion;
    updateDisplay();
  }

  rightBtn.addEventListener("click", () => {
    if (currentIndex < deck.cards.length - 1) {
      currentIndex++;
      showingQuestion = true;
      updateDisplay();
    }
  });

  leftBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
      currentIndex--;
      showingQuestion = true;
      updateDisplay();
    }
  });

  flipBtn.addEventListener("click", () => {
    flipCard();
  });

  updateDisplay();
}

export { renderCarouselView };
