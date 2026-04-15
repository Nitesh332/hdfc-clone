/* eslint-disable max-len */
import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI } from "../../../js/calculatorsCommonScript";

function loanagainstPropertyGetValues() {
    let loanAmountInput = document.getElementById("propertyLoanRange-Amt").value;
    let loanAmount = parseFloat(loanAmountInput.replace(/,/g, "")) || parseFloat(document.querySelector("#propertyLoanRange.slider").noUiSlider.get());
    let interestRate = parseFloat(document.getElementById("propertyInterestRateRange-Amt").value);
    let loanTenure = parseInt(document.getElementById("propertyLoanTenureRange-Amt").value, 10);

    if (loanAmount && interestRate && loanTenure) {
        const { emi, totalInterest, principal, totalPayment } = calculateEMI(
            loanAmount,
            interestRate,
            loanTenure * 12
        );

        document.getElementById("propertyLoanEmiResult").innerHTML = emi.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
        document.getElementById("propertyTotalAmount").innerHTML = totalPayment.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
        document.getElementById("propertyTotalInterest").innerHTML = totalInterest.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
        document.getElementById("propertyPrincipalAmt").innerHTML = principal.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    }
}

if (document.querySelector('.loan-against-property-calculator .calc_wrap')?.classList.contains('loan_against_property')) {
  if (document.querySelector('.loan-against-property-calculator .calc_wrap')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {
    // Initialize specific functionalities
    handleInputFocusBlur(".loan-against-property-calc .inner_form_wrap input[type='text']", loanagainstPropertyGetValues);
    initializeSliders(".range_main_wrap.property_range_wrap", ["#propertyLoanRange-Amt", "#propertyLoanTenureRange-Amt", "#propertyInterestRateRange-Amt"], loanagainstPropertyGetValues);
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    loanagainstPropertyGetValues();
  }
}

function scrollEventForCalc() {
  // Initialize specific functionalities
  handleInputFocusBlur(".loan-against-property-calc .inner_form_wrap input[type='text']", loanagainstPropertyGetValues);
  initializeSliders(".range_main_wrap.property_range_wrap", ["#propertyLoanRange-Amt", "#propertyLoanTenureRange-Amt", "#propertyInterestRateRange-Amt"], loanagainstPropertyGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  loanagainstPropertyGetValues();

  window.removeEventListener("scroll", scrollEventForCalc);
}