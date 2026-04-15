/* eslint-disable max-len */
import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
function personalLoanGetValues() {
  let loanAmountInput = document.getElementById("fixedLoanRange-Amt").value;
  let loanAmount = parseFloat(loanAmountInput.replace(/,/g, "")) || parseFloat(document.querySelector("#fixedLoanRange.slider").noUiSlider.get());
  let interestRate = parseFloat(document.getElementById("fixedInterestRateRange-Amt").value);
  let loanTenure = parseInt(document.getElementById("fixedLoanTenureRange-Amt").value, 10);

  if (loanAmount && interestRate && loanTenure) {
    const { emi, totalInterest, principal, totalPayment } = calculateEMI(
      loanAmount,
      interestRate,
      loanTenure * 12
    );
  let emiLoanCalculator =  document.querySelector('.personal-loan-calculator .calc_wrap').closest(".calculator-wrp");
  emiLoanCalculator.querySelector("#personalLoanEmiResult").innerHTML = emi.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  emiLoanCalculator.querySelector("#pfixedTotalAmount").innerHTML = totalPayment.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    emiLoanCalculator.querySelector("#fixedEmiResult").innerHTML = totalInterest.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    emiLoanCalculator.querySelector("#fixedPrincipalAmt").innerHTML = principal.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  }
}

if (document.querySelector('.personal-loan-calculator .calc_wrap')?.classList.contains('personal_loan')) {
  if (document.querySelector('.personal-loan-calculator .calc_wrap')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {
  // Initialize specific functionalities
  handleInputFocusBlur(".personal-loan-calc .inner_form_wrap input", personalLoanGetValues);
  initializeSliders(".range_main_wrap.personal_range_wrap", ["#fixedLoanRange-Amt", "#fixedLoanTenureRange-Amt", "#fixedInterestRateRange-Amt"], personalLoanGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  personalLoanGetValues();
  }
}

function scrollEventForCalc() {
  // Initialize specific functionalities
  handleInputFocusBlur(".personal-loan-calc .inner_form_wrap input", personalLoanGetValues);
  initializeSliders(".range_main_wrap.personal_range_wrap", ["#fixedLoanRange-Amt", "#fixedLoanTenureRange-Amt", "#fixedInterestRateRange-Amt"], personalLoanGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  personalLoanGetValues();

  window.removeEventListener("scroll", scrollEventForCalc);
}