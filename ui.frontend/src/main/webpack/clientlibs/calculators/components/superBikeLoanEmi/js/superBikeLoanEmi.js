/* eslint-disable max-len */

import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI, pageRedirect } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
function superBikeLoanGetValues() {
let loanAmountInput = document.getElementById("superBike_fixedLoanRange-Amt").value;
let loanAmount = parseFloat(loanAmountInput.replace(/,/g, "")) || parseFloat(document.querySelector("#superBike_fixedLoanRange.slider").noUiSlider.get());
let interestRate = parseFloat(document.getElementById("superBike_fixedInterestRateRange-Amt").value);
let loanTenure = parseInt(document.getElementById("superBike_fixedLoanTenureRange-Amt").value, 10);

if (loanAmount && interestRate && loanTenure) {
  const { emi, totalInterest, principal, totalPayment } = calculateEMI(
    loanAmount,
    interestRate,
    loanTenure
  );

  document.getElementById("superBike_personalLoanEmiResult").innerHTML = emi.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("superBike_pfixedTotalAmount").innerHTML = totalPayment.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("superBike_fixedEmiResult").innerHTML = totalInterest.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("superBike_fixedPrincipalAmt").innerHTML = principal.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
}
}
if (document.querySelector('.super-bike-loan-emi-calculator .calc_wrap')?.classList.contains('super_bike_loan')) {
  if (document.querySelector('.super-bike-loan-emi-calculator .calc_wrap.super_bike_loan')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {
    pageRedirect();
    // Initialize specific functionalities
    handleInputFocusBlur(".super-bike-loan .inner_form_wrap input[type='text']", superBikeLoanGetValues);
    initializeSliders(".range_main_wrap.super_bike_range_wrap", ["#superBike_fixedLoanRange-Amt", "#superBike_fixedLoanTenureRange-Amt", "#superBike_fixedInterestRateRange-Amt"], superBikeLoanGetValues);
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    superBikeLoanGetValues()
  }
}

function scrollEventForCalc() {

  pageRedirect();
  // Initialize specific functionalities
  handleInputFocusBlur(".super-bike-loan .inner_form_wrap input[type='text']", superBikeLoanGetValues);
  initializeSliders(".range_main_wrap.super_bike_range_wrap", ["#superBike_fixedLoanRange-Amt", "#superBike_fixedLoanTenureRange-Amt", "#superBike_fixedInterestRateRange-Amt"], superBikeLoanGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  superBikeLoanGetValues()
  window.removeEventListener("scroll", scrollEventForCalc);
}

window.addEventListener('pageshow', function () {
  if (document.querySelector('.super-bike-loan-emi-calculator .calc_wrap')?.classList.contains('super_bike_loan')) {
    setTimeout(() => {
      const selectedRadio = document.querySelector(".super-bike-loan-emi-calculator input[checked]");
      if (selectedRadio) {
        selectedRadio.checked = true;
      }
    }, 100);
  }
});

