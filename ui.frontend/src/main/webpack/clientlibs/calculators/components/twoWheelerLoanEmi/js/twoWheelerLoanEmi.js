/* eslint-disable max-len */
import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI, pageRedirect } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
function twoWheelerLoanGetValues() {

  pageRedirect();
  let loanAmountInput = document.getElementById("twoWheelerFixedLoanRange-Amt").value;
  let loanAmount = parseFloat(loanAmountInput.replace(/,/g, "")) || parseFloat(document.querySelector("#twoWheelerFixedLoanRange.slider").noUiSlider.get());
  let interestRate = parseFloat(document.getElementById("twoWheelerFixedInterestRateRange-Amt").value);
  let loanTenure = parseInt(document.getElementById("twoWheelerFixedLoanTenureRange-Amt").value, 10);

  if (loanAmount && interestRate && loanTenure) {
    const { emi, totalInterest, principal, totalPayment } = calculateEMI(
      loanAmount,
      interestRate,
      loanTenure
    );

    document.getElementById("twoWheelerPersonalLoanEmiResult").innerHTML = emi.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("twoWheelerPFixedTotalAmount").innerHTML = totalPayment.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("twoWheelerFixedEmiResult").innerHTML = totalInterest.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("twoWheelerFixedPrincipalAmt").innerHTML = principal.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  }
}


if (document.querySelector('.two-wheeler-loan-emi-calculator .calc_wrap')?.classList.contains('two_wheeler_loan_calc')) {

  if (document.querySelector('.two-wheeler-loan-emi-calculator .calc_wrap')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {
    // Initialize specific functionalities
    handleInputFocusBlur(".two-wheeler-loan .inner_form_wrap input[type='text']", twoWheelerLoanGetValues);
    initializeSliders(".range_main_wrap.two_wheeler_range_wrap", ["#twoWheelerFixedLoanRange-Amt", "#twoWheelerFixedLoanTenureRange-Amt", "#twoWheelerFixedInterestRateRange-Amt"], twoWheelerLoanGetValues);
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    twoWheelerLoanGetValues();
  }
}


function scrollEventForCalc() {

  // Initialize specific functionalities
  handleInputFocusBlur(".two-wheeler-loan .inner_form_wrap input[type='text']", twoWheelerLoanGetValues);
  initializeSliders(".range_main_wrap.two_wheeler_range_wrap", ["#twoWheelerFixedLoanRange-Amt", "#twoWheelerFixedLoanTenureRange-Amt", "#twoWheelerFixedInterestRateRange-Amt"], twoWheelerLoanGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  twoWheelerLoanGetValues();

  window.removeEventListener("scroll", scrollEventForCalc);

}


window.addEventListener('pageshow', function () {
  if (document.querySelector('.two-wheeler-loan-emi-calculator .calc_wrap')?.classList.contains('two_wheeler_loan_calc')) {
    setTimeout(() => {
      const selectedRadio = document.querySelector(".two-wheeler-loan-emi-calculator input[checked]");
      if (selectedRadio) {
        selectedRadio.checked = true;
      }
    }, 100);
  }
});
