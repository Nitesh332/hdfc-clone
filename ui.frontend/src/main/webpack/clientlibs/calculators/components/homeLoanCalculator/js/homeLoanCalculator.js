import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI, restrictInputRange } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
function homeLoanGetValues() {
  let homeLoanAmountInput = document.getElementById("homeLoanFixedLoanRange-Amt").value;
  let homeLoanAmount = parseFloat(homeLoanAmountInput.replace(/,/g, "")) || parseFloat(document.querySelector("#homeLoanFixedLoanRange.slider").noUiSlider.get());
  let homeLoanInterestRate = parseFloat(document.getElementById("homeLoanFixedInterestRateRange-Amt").value);
  let homeLoanLoanTenure = parseInt(document.getElementById("homeLoanFixedLoanTenureRange-Amt").value, 10);
  const hlIntRate = document.querySelector('#homeLoanFixedInterestRateRange');
  const hlIntMaxValue = hlIntRate.getAttribute('max');
  // Validate the interest rate range
  if (isNaN(homeLoanInterestRate) || homeLoanInterestRate < 0 || homeLoanInterestRate > hlIntMaxValue) {
    document.getElementById("homeLoanFixedInterestRateRange-Amt").value = ""; // Clear invalid input
    return;
  }
  if (isNaN(homeLoanAmount) || isNaN(homeLoanLoanTenure)) {
    return; // Invalid amount or tenure
  }

  if (homeLoanAmount && homeLoanInterestRate && homeLoanLoanTenure) {
    const { emi, totalInterest, principal, totalPayment } = calculateEMI(
      homeLoanAmount,
      homeLoanInterestRate,
      homeLoanLoanTenure * 12
    );

    document.getElementById("homeLoanEmiResult").innerHTML = emi.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("homeLoanFixedTotalAmount").innerHTML = totalPayment.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("homeLoanFixedEmiResult").innerHTML = totalInterest.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("homeLoanFixedPrincipalAmt").innerHTML = principal.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  }
}

if (document.querySelector('.home-loan-calculator .calc_wrap')?.classList.contains('home_loan')) {
  if (document.querySelector('.home-loan-calculator .calc_wrap.home_loan').dataset.calclazy == 'false') {
    window.addEventListener("scroll" , scrollEventForCalc);
  } else {

    // min and max loan amt & tenure value
    let minLoanTenure = Number(numConvert(document.getElementById("homeLoanFixedLoanTenureRange").getAttribute("min")));
    let maxLoanTenure = Number(numConvert(document.getElementById("homeLoanFixedLoanTenureRange").getAttribute("max")));
    // Initialize specific functionalities
    handleInputFocusBlur(".home-loan-calc .inner_form_wrap input", homeLoanGetValues);
    // debugger
    initializeSliders(".range_main_wrap.home_range_wrap", ["#homeLoanFixedLoanRange-Amt", "#homeLoanFixedLoanTenureRange-Amt", "#homeLoanFixedInterestRateRange-Amt"], homeLoanGetValues);
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");
    // Restrict ranges for inputs

    restrictInputRange("#homeLoanFixedLoanTenureRange-Amt", minLoanTenure, maxLoanTenure);

    // Initial values
    homeLoanGetValues();
  }
}

function scrollEventForCalc() {

  let minLoanTenure = Number(numConvert(document.getElementById("homeLoanFixedLoanTenureRange").getAttribute("min")));
  let maxLoanTenure = Number(numConvert(document.getElementById("homeLoanFixedLoanTenureRange").getAttribute("max")));
  // Initialize specific functionalities
  handleInputFocusBlur(".home-loan-calc .inner_form_wrap input", homeLoanGetValues);
  // debugger
  initializeSliders(".range_main_wrap.home_range_wrap", ["#homeLoanFixedLoanRange-Amt", "#homeLoanFixedLoanTenureRange-Amt", "#homeLoanFixedInterestRateRange-Amt"], homeLoanGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");
  // Restrict ranges for inputs

  restrictInputRange("#homeLoanFixedLoanTenureRange-Amt", minLoanTenure, maxLoanTenure);

  // Initial values
  homeLoanGetValues();

  window.removeEventListener("scroll" , scrollEventForCalc);
}

function numConvert(stringValue) {
  return stringValue.replace(/,/g, "");
}
