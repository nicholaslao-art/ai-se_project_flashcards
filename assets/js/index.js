import { decks, getDeckByID } from "./decks.js";

import { stringToHex, hexToString, removeColorClasses } from "./colors.js";

import { renderCarouselView } from "./carousel.js";

// Section elements used for simple client-side routing.
const homeSection = document.querySelector("#home");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.querySelector("#not-found");

function renderHomeView() {
  homeSection.style.display = "block";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "none";

  function renderDecks() {
    const decksList = document.querySelector(".decks__list");
    const template = document.getElementById("deck-template");
    if (!decksList || !template) return;

    decksList.querySelectorAll(".deck").forEach((deck) => deck.remove()); // Clear existing deck elements

    decks.forEach((item) => {
      const deckEl = createDeckEl(item);
      decksList.appendChild(deckEl);
    });
  }

  function createDeckEl(item) {
    const template = document.getElementById("deck-template");
    if (!template) return document.createElement("li");
    const deckEl = template.content.cloneNode(true).querySelector(".deck");

    const titleEl = deckEl.querySelector(".deck__title");
    const countEl = deckEl.querySelector(".deck__count");
    if (titleEl) titleEl.textContent = item.name;
    if (countEl) countEl.textContent = `${item.cards.length} cards`;
    deckEl.style.backgroundColor = item.color;
    const deleteBtn = deckEl.querySelector(".deck__delete-btn");
    if (deleteBtn) {
      deleteBtn.addEventListener("click", (event) => {
        deckEl.remove();
      });
    }
    const linkEl = deckEl.querySelector(".deck__link");
    if (linkEl) linkEl.href = `#carousel/${item.id}`;
    return deckEl;
  }

  function renderDeckEl(item) {
    const deckEl = createDeckEl(item);
    const decksList = document.querySelector(".decks__list");
    if (decksList && deckEl) decksList.appendChild(deckEl);
  }
  renderDecks();
}

function renderNotFoundView() {
  homeSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "block";
}

function router() {
  const hash = window.location.hash.slice(1) || "";

  if (hash === "home" || hash === "") {
    renderHomeView();
  } else if (hash === "carousel" || hash.startsWith("carousel/")) {
    const deckId = hash.split("/")[1];
    const deck = getDeckByID(deckId);
    homeSection.style.display = "none";
    carouselSection.style.display = "block";
    notFoundSection.style.display = "none";
    renderCarouselView(deck);
  } else {
    renderNotFoundView();
  }
}

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);
