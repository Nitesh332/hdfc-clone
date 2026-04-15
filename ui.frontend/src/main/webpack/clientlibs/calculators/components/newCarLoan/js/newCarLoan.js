/* eslint-disable max-len */
import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI, pageRedirect } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
function carLoanNewGetValues() {
  let loanAmountInput = document.getElementById("carLoanNewFixedLoanRange-Amt").value;
  let loanAmount = parseFloat(loanAmountInput.replace(/,/g, "")) || parseFloat(document.querySelector("#carLoanNewFixedLoanRange.slider").noUiSlider.get());
  let interestRate = parseFloat(document.getElementById("carLoanNewFixedInterestRateRange-Amt").value);
  let loanTenure = parseInt(document.getElementById("carLoanNewFixedLoanTenureRange-Amt").value, 10);

  if (loanAmount && interestRate && loanTenure) {
    const { emi, totalInterest, principal, totalPayment } = calculateEMI(
      loanAmount,
      interestRate,
      loanTenure * 12
    );

    document.getElementById("carLoanNewPersonalLoanEmiResult").innerHTML = emi.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("carLoanNewPFixedTotalAmount").innerHTML = totalPayment.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("carLoanNewFixedEmiResult").innerHTML = totalInterest.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("carLoanNewFixedPrincipalAmt").innerHTML = principal.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  }
}



if (document.querySelector('.new-car-loan-calculator .calc_wrap')?.classList.contains('new_car_loan_emi-calc')) {
  if (document.querySelector('.new-car-loan-calculator .calc_wrap')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {

    pageRedirect();

    // Initialize specific functionalities
    handleInputFocusBlur(".new-car-loan .inner_form_wrap input[type='text']", carLoanNewGetValues);
    initializeSliders(".range_main_wrap.newcar_range_wrap", ["#carLoanNewFixedLoanRange-Amt", "#carLoanNewFixedLoanTenureRange-Amt", "#carLoanNewFixedInterestRateRange-Amt"], carLoanNewGetValues);
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    carLoanNewGetValues();
  }
}


function scrollEventForCalc() {
  pageRedirect();

  // Initialize specific functionalities
  handleInputFocusBlur(".new-car-loan .inner_form_wrap input[type='text']", carLoanNewGetValues);
  initializeSliders(".range_main_wrap.newcar_range_wrap", ["#carLoanNewFixedLoanRange-Amt", "#carLoanNewFixedLoanTenureRange-Amt", "#carLoanNewFixedInterestRateRange-Amt"], carLoanNewGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  carLoanNewGetValues();
  window.removeEventListener("scroll", scrollEventForCalc);
}

window.addEventListener('pageshow', function () {
  if (document.querySelector('.new-car-loan-calculator .calc_wrap')?.classList.contains('new_car_loan_emi-calc')) {
    setTimeout(() => {
      const selectedRadio = document.querySelector(".new-car-loan-calculator input[checked]");
      if (selectedRadio) {
        selectedRadio.checked = true;
      }
    }, 100);
  }
});
