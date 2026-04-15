import noUiSlider from "nouislider";
import "nouislider/dist/nouislider.css";

// Handle input changes and validate against slider bounds
export function formatNumber(value) {
  return Number(value).toLocaleString("en-IN");
}

export function removeCommas(value) {
  return value.replace(/,/g, "");
}

function sanitizeSliderAriaLabels(root = document) {
  root.querySelectorAll(".slider[aria-label]").forEach((slider) => {
    const rawLabel = slider.getAttribute("aria-label");
    if (!rawLabel) {
      return;
    }

    // Decode/strip any HTML so screen readers get clean text.
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = rawLabel;
    const cleanText = (tempDiv.textContent || tempDiv.innerText || "").replace(
      /\s+/g,
      " ",
    );
    slider.setAttribute("aria-label", cleanText.trim());
  });
}

export function handleInputFocusBlur(inputSelector, getValuesFunction) {
  document.querySelectorAll(inputSelector).forEach((input) => {
    function validateInput() {
      let innerFormWrap = input.closest(".inner_form_wrap");
      let inputWrap = input.closest(".input_wrap");
      let tooltip = inputWrap.querySelector(".tooltip");
      let slider = innerFormWrap.querySelector(".slider");

      // Only validate input if it is not inside .month_year_wrap
      if (!input.closest(".month_year_wrap") && slider) {
        let minValue = parseFloat(slider.getAttribute("min").replace(/,/g, ""));
        // let maxValue = parseFloat(slider.getAttribute("max"));
        let maxValue =
          slider.noUiSlider.options.range.max ||
          parseFloat(slider.getAttribute("max").replace(/,/g, ""));
        let inputValue = parseFloat(removeCommas(input.value));

        if (inputValue < minValue || inputValue > maxValue) {
          inputWrap.classList.add("out-of-bounds");
          tooltip.style.display = "inline";
        } else {
          inputWrap.classList.remove("out-of-bounds");
          tooltip.style.display = "none";
        }
      }
    }

    input.addEventListener("focus", function () {
      // console.log(1);
      this.value = removeCommas(this.value);
      validateInput();
    });

    input.addEventListener("blur", function () {
      let innerFormWrap = input.closest(".inner_form_wrap");
      let inputWrap = input.closest(".input_wrap");
      let tooltip = inputWrap.querySelector(".tooltip");
      let slider = innerFormWrap.querySelector(".slider");
      let inputValue = parseFloat(removeCommas(this.value));

      // Only run the slider and tooltip code if the input is not inside .month_year_wrap
      if (!input.closest(".month_year_wrap") && slider) {
        let minValue = parseFloat(
          slider.getAttribute("min")?.replace(/,/g, ""),
        );
        // let maxValue = parseFloat(slider.getAttribute("max"));
        let maxValue =
          slider.noUiSlider.options.range.max ||
          parseFloat(slider.getAttribute("max")?.replace(/,/g, ""));

        let step = parseFloat(slider.getAttribute("step"));
        if (inputValue < minValue || isNaN(inputValue)) {
          inputValue = minValue;
        } else if (inputValue > maxValue) {
          inputValue = maxValue;
        } else if (inputValue % step !== 0) {
          inputValue = Math.round(inputValue / step) * step;
        }

        this.value = formatNumber(inputValue);
        slider.noUiSlider.set([inputValue]);

        if (inputWrap.classList.contains("out-of-bounds")) {
          inputWrap.classList.remove("out-of-bounds");
          tooltip.style.display = "none";
        }
      }

      getValuesFunction();
    });

    input.addEventListener("input", function () {
      validateInput();
      getValuesFunction();
    });

    // input.addEventListener("keydown", function (e) {
    //   const isClearKey = e.key === "Backspace" || e.key === "Delete";
    //   if (isClearKey && this.value.length > 0) {
    //     this.value = ""; // Clear the input
    //     getValuesFunction();
    //     e.preventDefault(); // Prevent default action
    //   }
    // });
    input.addEventListener("keydown", function (e) {
      const isClearKey = e.key === "Backspace" || e.key === "Delete";

      // Check if the entire value is selected
      const isWholeValueSelected =
        this.selectionStart === 0 && this.selectionEnd === this.value.length;

      if (isClearKey && (isWholeValueSelected || this.value.length === 1)) {
        // Clear the input when entire value is selected or only one character remains
        this.value = "";
        getValuesFunction();
        e.preventDefault(); // Prevent default action
      }
    });
  });
}

// Call this function on page load to format initial values
// document.addEventListener("DOMContentLoaded", function () {
// });
document
  .querySelectorAll(".calc_wrap .inner_form_wrap input")
  .forEach((input) => {
    if (!input.classList.contains("flatpickr-input")) {
      input.value = formatNumber(removeCommas(input.value));
    }
  });

window.addEventListener("load", () => sanitizeSliderAriaLabels());

// Initialize sliders
export function initializeSliders(
  sliderSelector,
  inputSelector,
  getValuesFunction,
) {
  document.querySelectorAll(sliderSelector).forEach((sliderContainer, i) => {
    const slider = sliderContainer.querySelector(".slider");
    const sliderButtonArialLabel = slider.closest(".inner_form_wrap").querySelector(".form_control label").textContent.trim();

    // Ensure the inputIndex stays within the bounds of inputSelector array
    // const inputIndex = i % inputSelector.length;
    const linkedInput = document.querySelector(inputSelector[i]);

    // Only initialize the slider if it hasn't been initialized yet
    if (!slider.noUiSlider) {
      const minValue = parseFloat(slider.getAttribute("min").replace(/,/g, ""));
      const maxValue = parseFloat(slider.getAttribute("max").replace(/,/g, ""));
      const startValue = parseFloat(slider.getAttribute("value"));
      const stepValue = parseFloat(slider.getAttribute("step"));


      noUiSlider.create(slider, {
        start: startValue,
        step: stepValue,
        connect: [true, false],
        range: { min: [minValue], max: [maxValue] },
        handleAttributes: [
        { 'aria-label': sliderButtonArialLabel },
    ],
      });

      slider.noUiSlider.on("slide", (values) => {
        if (inputSelector[i] === "#carLoanpreownedfixedLoanTenureRange-Amt") {
          // console.log(document.getElementById("carLoanpreownedfixedLoanTenureRange-Amt").value)
          if (!isNaN(values)) {
            let quotient = Math.floor(values / 12);
            let remainder = values % 12;
            document.getElementById(
              "carLoanpreownedFixedLoanTenureRangeYear-Amt",
            ).value = quotient;
            document.getElementById(
              "carLoanpreownedFixedLoanTenureRangeMonth-Amt",
            ).value = remainder;
            // carLoanPreownedGetValues();
          }
        }

        if (
          document
            .querySelector(".calculatorsWrapper")
            ?.classList.contains("regaliaCalc")
        ) {
          errorMessageIfZero.style.display = "none";
        }

        if (inputSelector[i] === "#loanagainstcarfixedLoanTenureRange-Amt") {
          // console.log(document.getElementById("carLoanpreownedfixedLoanTenureRange-Amt").value)
          if (!isNaN(values)) {
            let quotient = Math.floor(values / 12);
            let remainder = values % 12;
            document.getElementById(
              "loanagainstcarFixedLoanTenureRangeYear-Amt",
            ).value = quotient;
            document.getElementById(
              "loanagainstcarFixedLoanTenureRangeMonth-Amt",
            ).value = remainder;
            // carLoanPreownedGetValues();
          }
        }
        if (linkedInput) {
          linkedInput.value = Number(values)?.toLocaleString("en-IN");
        }
        // console.log(linkedInput)
        // console.log(values)
        getValuesFunction();
      });

      if (linkedInput) {
        linkedInput.addEventListener("keyup", function () {
          slider.noUiSlider.set(this.value.replace(/,/g, ""));
        });
        linkedInput.addEventListener("input", function () {
          let inputValue = this.value.replace(/,/g, "");
          let cursorPosition = this.selectionStart;
          let originalLength = this.value.length;
          if (!inputValue) {
            inputValue = slider.noUiSlider.get();
            this.value = Number(inputValue).toLocaleString("en-IN");
          } else {
            inputValue = parseFloat(inputValue);
            if (!isNaN(inputValue)) {
              let newLength = this.value.length;
              cursorPosition += newLength - originalLength;
              this.setSelectionRange(cursorPosition, cursorPosition);
              getValuesFunction();
            }
          }
        });
      }
    } else {
      // If already initialized, just update the slider value with the current input value
      let inputValue = parseFloat(linkedInput.value.replace(/,/g, ""));
      if (!isNaN(inputValue)) {
        slider.noUiSlider.set(inputValue);
      }
    }
  });
}

// Validate numeric inputs
export function validateNumericInputs(inputSelector) {
  document.querySelectorAll(inputSelector).forEach((inputElement) => {
    inputElement.addEventListener("input", function () {
      let inputValue = this.value.replace(/[^0-9,]/g, "");
      this.value = inputValue;
    });
  });
}

// Validate numeric inputs with decimal dot
export function validateNumericDotInputs(inputSelector) {
  document.querySelectorAll(inputSelector).forEach((inputElement) => {
    inputElement.addEventListener("input", function () {
      let inputValue = this.value.replace(/[^0-9.]/g, "");
      if ((inputValue.match(/\./g) || []).length > 1) {
        inputValue = inputValue.substring(0, inputValue.length - 1);
      }
      inputValue = inputValue.replace(/^(\d+)\.(\d{2}).*$/, "$1.$2");
      this.value = inputValue;
    });
  });
}

// Calculate EMI
export function calculateEMI(principal, annualInterestRate, tenureMonths) {
  // debugger
  const monthlyInterestRate = annualInterestRate / 12 / 100;
  let emi;
  if (monthlyInterestRate === 0) {
    emi = principal / tenureMonths;
  } else {
    emi =
      (principal *
        monthlyInterestRate *
        Math.pow(1 + monthlyInterestRate, tenureMonths)) /
      (Math.pow(1 + monthlyInterestRate, tenureMonths) - 1);
  }
  const totalPayment = Math.round(emi * tenureMonths);
  const totalInterest = Math.round(totalPayment - principal);
  emi = Math.round(emi);
  return { emi, totalInterest, principal, totalPayment };
}

// page switch between new-car and pre-owned-car & two-wheeler and super-bike
export function pageRedirect() {
  const redirectButton = document.querySelectorAll(
    "#carLoanNew, #carLoanPreOwned, #two_wheeler, #super_bike",
  );
  redirectButton.forEach((elem) => {
    elem.addEventListener("change", function (event) {
      var pageLink = event.target.getAttribute("data-page-url");
      var selectedValue = event.target.value;
      var selectAllRadio = event.target
        .closest(".calculator-wrp")
        .querySelectorAll('.radioWrap .fieldset input[type="radio"]');
      for (const radio of selectAllRadio) {
        radio.checked = false;
      }

      var url = new URL(pageLink, window.location.origin);
      url.searchParams?.set("tab", event.target.id);
      pageLink = url.toString();

      if (selectedValue == "New-Car") {
        window.location.href = pageLink;
      } else if (selectedValue == "Pre-owned-Car") {
        window.location.href = pageLink;
      } else if (selectedValue == "Two_wheeler") {
        window.location.href = pageLink;
      } else if (selectedValue == "Super_bike") {
        window.location.href = pageLink;
      }
    });
  });
}

window.addEventListener("load", function () {
  const urlParams = new URLSearchParams(window.location.search);
  const myParam = urlParams.get("tab");

  try {
    if (myParam && this.document.querySelector("#" + myParam)) {
      this.document.querySelector("#" + myParam).checked = true;
    }
  } catch (error) {}
});

export function restrictInputRange(inputSelector, minValue, maxValue) {
  const inputElement = document.querySelector(inputSelector);
  if (!inputElement) {
    console.error(`Input element "${inputSelector}" not found.`);
    return;
  }

  inputElement.addEventListener("input", () => {
    let value = inputElement.value;

    // Allow only valid numeric values (including decimals)
    if (!/^\d*\.?\d*$/.test(value)) {
      inputElement.value = value.slice(0, -1); // Remove last invalid character
      return;
    }

    // Parse value to float for comparison
    let numericValue = parseFloat(value);
    if (isNaN(numericValue)) return;

    // Restrict to min and max range
    if (numericValue < minValue) {
      inputElement.value = minValue;
    } else if (numericValue > maxValue) {
      inputElement.value = maxValue;
    }
  });

  inputElement.addEventListener("blur", () => {
    let value = parseFloat(inputElement.value);

    // Correct out-of-range or invalid values on blur
    if (isNaN(value) || value < minValue) {
      inputElement.value = minValue;
    } else if (value > maxValue) {
      inputElement.value = maxValue;
    }
  });
}

export function resetValuesMin(sliderSelector, inputIds) {
  // debugger
  inputIds.forEach((id) => {
    const input = document.querySelector(id);
    if (input) {
      // Find the closest slider element
      const slider = input.closest(sliderSelector).querySelector(".slider");
      if (slider) {
        // Set the input value to the slider's minimum value
        input.value = slider.getAttribute("min");
      }
    }
  });

  initializeSliders(sliderSelector, inputIds);
}

//handling input Focus
//  function handleInputFocus(){
//   let allInputLabel = document.querySelectorAll(".cc_wraper.calculatorsWrapper .cc_range_wrap .range_inner_right .form_control label");
//   if(allInputLabel){
//     allInputLabel.forEach((val)=>{
//       val.addEventListener("click",(e)=>{
//         e.preventDefault();
//       })
//     })
//   }
// }

// handleInputFocus();
