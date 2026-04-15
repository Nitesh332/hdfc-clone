/* eslint-disable max-len */
import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI, pageRedirect, restrictInputRange } from "../../../js/calculatorsCommonScript";

// PreOwned Car Loan

// year & month sum to total month start
var car_defaultYear;
var car_monthVal = 11 // setting default value for calculation example 4 years A11 months
document
  .querySelectorAll(
    "#carLoanpreownedFixedLoanTenureRangeYear-Amt, #carLoanpreownedFixedLoanTenureRangeMonth-Amt"
  )
  .forEach(function (element) {
    element.addEventListener("input", function () {
      calculateYearsandMonth();
    });

    element.addEventListener("keydown", function (e) {
      const input = e.target.value;
      const curel = e.target;
      // console.log("years blur", years === "");
      // console.log("curel blur", curel.id);

      if (input === "") {
        if (curel.id === "carLoanpreownedFixedLoanTenureRangeYear-Amt") {
          // curel.value = 1;
        } else {
          curel.value = 0;
        }
      }
      const years = parseInt(document.querySelector("#carLoanpreownedFixedLoanTenureRangeYear-Amt").value || 0) * 12;
      const months = parseInt(document.querySelector("#carLoanpreownedFixedLoanTenureRangeMonth-Amt").value || 0);
      const totalTenureInMonths = years + months;
      document.querySelector("#carLoanpreownedfixedLoanTenureRange-Amt").value = totalTenureInMonths;
      document.getElementById("carLoanpreownedFixedLoanTenureRange").noUiSlider.set([totalTenureInMonths]);
    });
  });
document.addEventListener('DOMContentLoaded', function () {
  initializeLoanTenureFields();
});
function initializeLoanTenureFields() {
  try {
    const loanTenureMonthsInput = document.getElementById('carLoanpreownedFixedLoanTenureRange');
    const totalMonths = parseInt(loanTenureMonthsInput.getAttribute('max'), 10) || 0;
    document.getElementById('carLoanpreownedFixedLoanTenureRangeYear-Amt').value = Math.floor(totalMonths / 12);
    document.getElementById('carLoanpreownedFixedLoanTenureRangeMonth-Amt').value = totalMonths % 12;
    car_defaultYear = document.getElementById('carLoanpreownedFixedLoanTenureRangeYear-Amt').value;
  } catch (error) {

  }
}
// year & month sum to total month end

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
  calculateYearsandMonth();
  carLoanPreownedGetValues();
}

function calculateYearsandMonth() {
  const years =
    parseInt(
      document.querySelector("#carLoanpreownedFixedLoanTenureRangeYear-Amt")
        .value || 0
    ) * 12;
  const months = parseInt(
    document.querySelector("#carLoanpreownedFixedLoanTenureRangeMonth-Amt")
      .value || 0
  );
  document.querySelector("#carLoanpreownedfixedLoanTenureRange-Amt").value =
    years + months;
  // carLoanPreownedGetValues();
  document
    .getElementById("carLoanpreownedFixedLoanTenureRange")
    .noUiSlider.set([
      document.querySelector("#carLoanpreownedfixedLoanTenureRange-Amt")
        .value,
    ]);
}
try {
  document
    .getElementById("carLoanpreownedFixedLoanTenureRangeYear-Amt")
    .addEventListener("input", function () {
      adjustValue(this, 1, car_defaultYear); // Adjust range for years
      if (
        document.getElementById("carLoanpreownedFixedLoanTenureRangeYear-Amt")
          .value == car_defaultYear &&
        document.getElementById("carLoanpreownedFixedLoanTenureRangeMonth-Amt")
          .value > "0"
      ) {
        document.getElementById(
          "carLoanpreownedFixedLoanTenureRangeYear-Amt"
        ).value = (car_defaultYear - 1);
      }
    });
  document
    .getElementById("carLoanpreownedFixedLoanTenureRangeMonth-Amt")
    .addEventListener("input", function () {
      adjustValue(this, 0, car_monthVal); // Adjust range for months
    });
  document
    .getElementById("carLoanpreownedFixedLoanTenureRangeMonth-Amt")
    .addEventListener("input", function () {
      adjustValue(this, 0, car_monthVal); // Adjust range for months
      // Add this block to reset month to zero if year is 5
      if (
        document.getElementById("carLoanpreownedFixedLoanTenureRangeYear-Amt")
          .value == car_defaultYear &&
        document.getElementById("carLoanpreownedFixedLoanTenureRangeMonth-Amt")
          .value > "0"
      ) {
        document.getElementById(
          "carLoanpreownedFixedLoanTenureRangeMonth-Amt"
        ).value = "0";
        calculateYearsandMonth();
        carLoanPreownedGetValues();
      }
    });
} catch (error) {

}


function carLoanPreownedGetValues() {
  let loanAmountInput = document.getElementById(
    "carLoanpreownedFixedLoanRange-Amt"
  ).value;
  let loanAmount =
    parseFloat(loanAmountInput.replace(/,/g, "")) ||
    parseFloat(
      document
        .querySelector("#carLoanpreownedFixedLoanRange.slider")
        .noUiSlider.get()
    );
  let interestRate = parseFloat(
    document.getElementById("carLoanpreownedFixedInterestRateRange-Amt").value
  );
  let tenureyears = parseFloat(
    document.getElementById("carLoanpreownedFixedLoanTenureRangeYear-Amt").value
  );
  let tenuremonths = parseFloat(
    document.getElementById("carLoanpreownedFixedLoanTenureRangeMonth-Amt")
      .value
  );
  let loanTenure = parseInt(
    document.getElementById("carLoanpreownedfixedLoanTenureRange-Amt").value,
    10
  );

  if (loanAmount && interestRate && loanTenure) {
    const { emi, totalInterest, principal, totalPayment } = calculateEMI(
      loanAmount,
      interestRate,
      loanTenure
    );

    document.getElementById("carLoanPreownedEmiResult").innerHTML = emi
      .toLocaleString("en-IN", { maximumFractionDigits: 2 })
      .replace(/\.0+$/, "");
    document.getElementById("carLoanPreownedPFixedTotalAmount").innerHTML =
      totalPayment
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
    document.getElementById("carLoanPreownedFixedEmiResult").innerHTML =
      totalInterest
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
    document.getElementById("carLoanPreownedFixedPrincipalAmt").innerHTML =
      principal
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
  }
}

// Initialize specific functionalities
if (document.querySelector('.pre-owned-car-loan-calculator .calc_wrap')?.classList.contains('preowned_car_calc_wrap')) {


  if (document.querySelector('.pre-owned-car-loan-calculator .calc_wrap').dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {
    pageRedirect()

    handleInputFocusBlur(
      ".preowned_car_calc_wrap .inner_form_wrap input",
      carLoanPreownedGetValues
    );
    initializeSliders(
      ".range_main_wrap.preowned_car_wrap",
      [
        "#carLoanpreownedFixedLoanRange-Amt",
        "#carLoanpreownedfixedLoanTenureRange-Amt",
        "#carLoanpreownedFixedInterestRateRange-Amt",
      ],
      carLoanPreownedGetValues
    );
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    carLoanPreownedGetValues();

    const hltenureSlider = document.querySelector('#carLoanpreownedFixedLoanTenureRange');
    const hlMinValue = hltenureSlider.getAttribute('min') / 12;
    const hlMaxValue = hltenureSlider.getAttribute('max') / 12;
    // console.log(hlMinValue,hlMaxValue);
    restrictInputRange("#carLoanpreownedFixedLoanTenureRangeYear-Amt", hlMinValue, hlMaxValue);
  }

}

function scrollEventForCalc () {
  pageRedirect()


  handleInputFocusBlur(
    ".preowned_car_calc_wrap .inner_form_wrap input",
    carLoanPreownedGetValues
  );
  initializeSliders(
    ".range_main_wrap.preowned_car_wrap",
    [
      "#carLoanpreownedFixedLoanRange-Amt",
      "#carLoanpreownedfixedLoanTenureRange-Amt",
      "#carLoanpreownedFixedInterestRateRange-Amt",
    ],
    carLoanPreownedGetValues
  );
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  carLoanPreownedGetValues();

  const hltenureSlider = document.querySelector('#carLoanpreownedFixedLoanTenureRange');
  const hlMinValue = hltenureSlider.getAttribute('min') / 12;
  const hlMaxValue = hltenureSlider.getAttribute('max') / 12;
  // console.log(hlMinValue,hlMaxValue);
  restrictInputRange("#carLoanpreownedFixedLoanTenureRangeYear-Amt", hlMinValue, hlMaxValue);

  window.removeEventListener("scroll" , scrollEventForCalc);
}

  window.addEventListener('pageshow', function () {
    if (document.querySelector('.pre-owned-car-loan-calculator .calc_wrap')?.classList.contains('preowned_car_calc_wrap')) {
      setTimeout(() => {
        const selectedRadio = document.querySelector(".pre-owned-car-loan-calculator input[checked]");
        if (selectedRadio) {
          selectedRadio.checked = true;
        }
      }, 100);
    }
  });
