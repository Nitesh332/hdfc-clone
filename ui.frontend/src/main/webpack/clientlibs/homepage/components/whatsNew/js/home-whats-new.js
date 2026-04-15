import { toggleImageVisibility } from "../../../../global/js/toggleLightDarkImage";

// Attach keydown event listener to the next and prev buttons
var nextButton = document.querySelector(".swiper-button-next");
var prevButton = document.querySelector(".swiper-button-prev");

document.addEventListener("DOMContentLoaded", function () {
  toggleImageVisibility();
});
window.onload = function () {};


nextButton?.addEventListener("keydown", handleKeyPress);
prevButton?.addEventListener("keydown", handleKeyPress);

// Function to handle keypress
function handleKeyPress(event) {
  if (event.key === "Enter") {
    var nextButton = document.querySelector(".swiper-button-next");
    var prevButton = document.querySelector(".swiper-button-prev");
    var isNextButtonFocused = document.activeElement === nextButton;
    var isPrevButtonFocused = document.activeElement === prevButton;

    if (isNextButtonFocused) {
      // Trigger click event on next button
      nextButton.click();
    } else if (isPrevButtonFocused) {
      // Trigger click event on prev button
      prevButton.click();
    }
  }
}
