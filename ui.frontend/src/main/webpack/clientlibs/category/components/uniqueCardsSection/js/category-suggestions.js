import { countCheckedCheckboxes } from "../../comparePopUp/js/biz";

// Attach keydown event listener to the next and prev buttons
var nextButton = document.querySelector(".swiper-button-next");
var prevButton = document.querySelector(".swiper-button-prev");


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

let compareCheckboxes = document.querySelectorAll('.compareCheckbox');
let compareCard = document.querySelector('.comparison-card');
let compareClear = document.querySelector('.compare-clear');




var customCheckboxes = document.querySelectorAll('.unique-custom-check');

// Loop through each custom checkbox
customCheckboxes?.forEach(function (customCheckbox) {
    // Get the corresponding checkbox and label
    var checkbox = customCheckbox.querySelector('.compareCheckbox');

    // Add event listener for 'keydown' on each custom checkbox
    customCheckbox?.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            // Toggle the checkbox state on Enter key
            checkbox.checked = !checkbox.checked;

            // Update aria-checked attribute
            customCheckbox.setAttribute('aria-checked', checkbox.checked);
            countCheckedCheckboxes()
        }
    });

    // Add event listener for 'change' on each checkbox
    checkbox?.addEventListener('change', function () {
        // Update the aria-checked attribute of the corresponding custom checkbox
        customCheckbox.setAttribute('aria-checked', checkbox.checked);
        countCheckedCheckboxes()
    });
});




document.addEventListener('DOMContentLoaded', function () {
// compareClear.addEventListener('click', function (e) {
//     document.querySelector('.compare-redirection').classList.remove('disabled');
//     compareCard.classList.remove('show');

//     let comparisonWrap = document.querySelector('.comparison-wrap');
//     let cards = comparisonWrap.querySelectorAll('.card');

//     cards.forEach(function (card) {
//         card.remove();
//     });
// });

// compareClear.addEventListener('keydown', function (e) {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//         compareClear.click();
//     }
// });

document.querySelectorAll('.more-benefits').forEach(item =>{
  item.addEventListener('click', function(e) {
    this.classList.toggle('active');
  })
})
});
