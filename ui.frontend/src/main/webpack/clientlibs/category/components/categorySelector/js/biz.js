import { winWidth } from "../../../../global/js/global";
import { renderSuggestedCards } from "../../categorySuggestions/js/render";
import noUiSlider from 'nouislider';
import 'nouislider/dist/nouislider.css';
import { getCardSuggestionData } from "../../categorySuggestions/js/api";

const suggestorCards = document.querySelectorAll(".category-card"),
  suggestbtn = document.querySelector("#suggestBtn");

function getValues() {
  loanAmount = parseFloat(document.getElementById("anualIncomeAmt").value.replace(/,/g, ""))
}
suggestorCards.forEach((e => {
  e.addEventListener("click", (function () {
      e.classList.toggle('active')
      suggestbtn?.classList.add("active"),
      document.querySelectorAll(".category-card.active").length!=0?suggestbtn?.classList.remove("disabled"):suggestbtn?.classList.add("disabled");
  }))
})),
  window.addEventListener("load", (function () {
    document.querySelectorAll(".calc_form_wrap .noUi-handle-lower").forEach((e => {
      e.setAttribute("aria-label", "range slider")
    }))
  })), window.addEventListener("load", (function () {
    document.querySelectorAll(".calc_form_wrap .noUi-handle-lower").forEach((e => {
      e.setAttribute("aria-label", "range slider")
    }))
  })), suggestbtn?.addEventListener("click", (function (e) {
    var inputs = getCardSuggestorInput();
    getCardSuggestionData(inputs).then(function () {
      renderSuggestedCards();
    }).catch(function (e) {
      console.log(e)
    })
    if (!this.classList.contains("disabled") && document.querySelector(".popup-show")) {
      document.body.classList.remove("noScroll");
      document.querySelector(".popup-show").classList.remove("popup-show"),
        document.querySelector("#overlay-body").classList.add("hidden"),
        winWidth > 991 ? document.querySelector(".find-match-wrap").classList.add("hidden") : document.querySelector(".findCardsHidden").classList.add("hidden"),
        document.querySelector(".category-suggestions").classList.add("show");
      let e = document.querySelector(".category-suggestions").getBoundingClientRect().top + window.scrollY - 50;
      window.scrollTo({
        top: e,
        behavior: "smooth"
      })
    }
  }));

export function getCardSuggestorInput() {
  return {
    "occupationType": document.querySelector('[name="selectOccupation"]:checked')?.value,
    "annualIncome": parseFloat(document.getElementById('anualIncomeAmt')?.value.replace(/,/g, "")),
    "upiSpend": document.querySelector('[name="upiSpend"]:checked')?.value,
    "cardPrivilege": Array.from(document.querySelectorAll('.category-card.active .cc-title')) .map(card => card.innerHTML)
  }
}


let newChart, loanAmount, totalInterest, interestRate, loanTenure, chart, emi;
const sliderContainers = Array.from(document.querySelectorAll(".category_range_main_wrap"));

// Initialize sliders based on the elements
sliderContainers.forEach(sliderContainer => {
  const slider = sliderContainer.querySelector(".slider");

  // Get slider values
  const minValue = parseFloat(slider.getAttribute("min")),
    maxValue = parseFloat(slider.getAttribute("max")),
    startValue = parseFloat(slider.getAttribute("value")),
    stepValue = parseFloat(slider.getAttribute("step"));

  // For map input
  const linkedInput = sliderContainer.querySelector("input");

  const amountSlider = new noUiSlider.create(slider, {
    target: slider,
    start: startValue,
    step: stepValue,
    connect: [true, false],
    range: {
      min: [minValue],
      max: [maxValue],
    },
  });

  slider.noUiSlider.on("update", (values) => {
    linkedInput.value = Number(values).toLocaleString("en-IN");
    getValues();
  });


  linkedInput.addEventListener("blur", function () {
    const inputValue = parseFloat(this.value.replace(/,/g, ""));
    if (!isNaN(inputValue)) {
      slider.noUiSlider.set([inputValue]);
    }
  });

  let numericInputs = document.querySelectorAll(".numericOnly");
  let numericDotInputs = document.querySelectorAll(".numericDotInputs");

  numericInputs.forEach(function (numericInput) {
    numericInput.addEventListener("input", function () {
      validateInput(this);
    });
  });

  function validateInput(inputElement) {
    // Remove non-numeric characters
    let inputValue = inputElement.value.replace(/[^0-9,]/g, "");
    // Update the input value
    inputElement.value = inputValue;
  }

  numericDotInputs.forEach(function (numericdotInput) {
    numericdotInput.addEventListener("input", function () {
      validateDotInput(this);
    });
  });

  function validateDotInput(inputElement) {
    // Remove non-numeric characters
    let inputValue = inputElement.value.replace(/[^0-9.]/g, "");
    // Update the input value
    inputElement.value = inputValue;
  }

});






