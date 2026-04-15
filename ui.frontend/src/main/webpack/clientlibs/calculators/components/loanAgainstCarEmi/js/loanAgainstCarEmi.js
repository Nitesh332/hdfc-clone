/* eslint-disable max-len */
import { calculateEMI, handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, restrictInputRange } from "../../../js/calculatorsCommonScript";
let defaultYear;
let monthVal = 11 // setting default value for calculation example 4 years 11 months
if (document.querySelector('.loan-against-car-emi-calculator .calc_wrap')?.classList.contains('loan_against_car')) {

  if (document.querySelector('.loan-against-car-emi-calculator .calc_wrap').dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {
    scrollEventForCalc();
  }
}

function scrollEventForCalc() {
  document
    .querySelectorAll(
      "#loanagainstcarFixedLoanTenureRangeYear-Amt, #loanagainstcarFixedLoanTenureRangeMonth-Amt"
    )
    .forEach(function (element) {
      element.addEventListener("input", function () {
        calculateYearandMonth();
      });
      element.addEventListener("keydown", function (e) {
        const input = e.target.value;
        const curel = e.target;
        // console.log("years blur", years === "");
        // console.log("curel blur", curel.id);

        if (input === "") {
          if (curel.id === "loanagainstcarFixedLoanTenureRangeYear-Amt") {
            // curel.value = 1;
          } else {
            curel.value = 0;
          }
        }
        const years =
          parseInt(
            document.querySelector("#loanagainstcarFixedLoanTenureRangeYear-Amt")
              .value || 0
          ) * 12;
        const months = parseInt(
          document.querySelector("#loanagainstcarFixedLoanTenureRangeMonth-Amt")
            .value || 0
        );
        const totalTenureInMonths = years + months;
        document.querySelector("#loanagainstcarfixedLoanTenureRange-Amt").value =
          totalTenureInMonths;

        document
          .getElementById("loanagainstcarFixedLoanTenureRange")
          .noUiSlider.set([totalTenureInMonths]);
      });
    });
  document.addEventListener('DOMContentLoaded', function () {
    // Your code here will run after the DOM has fully loaded
    initializeLoanTenureFields();
  });
  function initializeLoanTenureFields() {
    const loanTenureMonthsInput = document.getElementById('loanagainstcarFixedLoanTenureRange');
    const totalMonths = parseInt(loanTenureMonthsInput.getAttribute('max'), 10) || 0;
    document.getElementById('loanagainstcarFixedLoanTenureRangeYear-Amt').value = Math.floor(totalMonths / 12);
    document.getElementById('loanagainstcarFixedLoanTenureRangeMonth-Amt').value = totalMonths % 12;
    defaultYear = document.getElementById('loanagainstcarFixedLoanTenureRangeYear-Amt').value;
  }
  function calculateYearandMonth() {
    const years =
      parseInt(
        document.querySelector("#loanagainstcarFixedLoanTenureRangeYear-Amt")
          .value || 0
      ) * 12;
    const months = parseInt(
      document.querySelector("#loanagainstcarFixedLoanTenureRangeMonth-Amt")
        .value || 0
    );
    document.querySelector("#loanagainstcarfixedLoanTenureRange-Amt").value =
      years + months;
    // loanAgainstCarGetValues();
    document
      .getElementById("loanagainstcarFixedLoanTenureRange")
      .noUiSlider.set([
        document.querySelector("#loanagainstcarfixedLoanTenureRange-Amt")
          .value,
      ]);
  }
  function adjustValue(element, min, max) {
    let value = parseInt(element.value, 10);
    if (isNaN(value)) {
      value = min; // Default value if input is not a number
    }
    if (value < min) {
      value = min;
    } else if (value > max) {
      value = max;
    }
    element.value = value;
    calculateYearandMonth();
    loanAgainstCarGetValues();
  }

  document
    .getElementById("loanagainstcarFixedLoanTenureRangeYear-Amt")
    .addEventListener("input", function () {
      adjustValue(this, 1, defaultYear); // Adjust range for years

      if (
        document.getElementById("loanagainstcarFixedLoanTenureRangeYear-Amt")
          .value == defaultYear &&
        document.getElementById("loanagainstcarFixedLoanTenureRangeMonth-Amt")
          .value > "0"
      ) {
        document.getElementById(
          "loanagainstcarFixedLoanTenureRangeYear-Amt"
        ).value = (defaultYear - 1);
      }
    });

  document
    .getElementById("loanagainstcarFixedLoanTenureRangeMonth-Amt")
    .addEventListener("input", function () {
      adjustValue(this, 0, monthVal); // Adjust range for months
    });

  document
    .getElementById("loanagainstcarFixedLoanTenureRangeMonth-Amt")
    .addEventListener("input", function () {
      adjustValue(this, 0, monthVal); // Adjust range for months

      // Add this block to reset month to zero if year is 7
      if (
        document.getElementById("loanagainstcarFixedLoanTenureRangeYear-Amt")
          .value == defaultYear &&
        document.getElementById("loanagainstcarFixedLoanTenureRangeMonth-Amt")
          .value > "0"
      ) {
        document.getElementById(
          "loanagainstcarFixedLoanTenureRangeMonth-Amt"
        ).value = "0";
        calculateYearandMonth();
        loanAgainstCarGetValues();

      }
    });

  function loanAgainstCarGetValues() {
    let loanAmountInput = document.getElementById(
      "loanagainstcarFixedLoanRange-Amt"
    ).value;
    let loanAmount =
      parseFloat(loanAmountInput.replace(/,/g, "")) ||
      parseFloat(
        document
          .querySelector("#loanagainstcarFixedLoanRange.slider")
          .noUiSlider.get()
      );
    let interestRate = parseFloat(
      document.getElementById("loanagainstcarFixedInterestRateRange-Amt").value
    );
    let tenureyears = parseFloat(
      document.getElementById("loanagainstcarFixedLoanTenureRangeYear-Amt").value
    );
    let tenuremonths = parseFloat(
      document.getElementById("loanagainstcarFixedLoanTenureRangeMonth-Amt").value
    );
    let loanTenure = parseInt(
      document.getElementById("loanagainstcarfixedLoanTenureRange-Amt").value,
      10
    );

    if (loanAmount && interestRate && loanTenure) {
      const { emi, totalInterest, principal, totalPayment } = calculateEMI(
        loanAmount,
        interestRate,
        loanTenure
      );

      document.getElementById("loanagainstcarEmiResult").innerHTML = emi
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
      document.getElementById("loanagainstcarPFixedTotalAmount").innerHTML =
        totalPayment
          .toLocaleString("en-IN", { maximumFractionDigits: 2 })
          .replace(/\.0+$/, "");
      document.getElementById("loanagainstcarFixedEmiResult").innerHTML =
        totalInterest
          .toLocaleString("en-IN", { maximumFractionDigits: 2 })
          .replace(/\.0+$/, "");
      document.getElementById("loanagainstcarFixedPrincipalAmt").innerHTML =
        principal
          .toLocaleString("en-IN", { maximumFractionDigits: 2 })
          .replace(/\.0+$/, "");
    }
  }
  // Initialize specific functionalities
  handleInputFocusBlur(
    ".loan-against-car-calc .inner_form_wrap input",
    loanAgainstCarGetValues
  );
  initializeSliders(
    ".range_main_wrap.loan_against_car_wrap",
    [
      "#loanagainstcarFixedLoanRange-Amt",
      "#loanagainstcarfixedLoanTenureRange-Amt",
      "#loanagainstcarFixedInterestRateRange-Amt",
    ],
    loanAgainstCarGetValues
  );
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  loanAgainstCarGetValues();

  const lacTenureSlider = document.querySelector('#loanagainstcarFixedLoanTenureRange');
  const lacMinValue = lacTenureSlider.getAttribute('min') / 12;
  const lacMaxValue = lacTenureSlider.getAttribute('max') / 12;
  // console.log(lacMinValue,lacMaxValue);
  restrictInputRange("#loanagainstcarFixedLoanTenureRangeYear-Amt", lacMinValue, lacMaxValue);

  window.removeEventListener("scroll" , scrollEventForCalc);
}