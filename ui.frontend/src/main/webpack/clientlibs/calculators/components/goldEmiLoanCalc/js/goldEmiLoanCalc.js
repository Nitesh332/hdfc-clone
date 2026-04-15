import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs } from "../../../js/calculatorsCommonScript";
if(document.querySelector(".calculator-wrp")?.classList.contains("gold-loan-emi-calculator")){
// Calculate EMI and update result
function calculateGoldEMI(loanAmount, interestRate) {
  const rateOfInterest = interestRate / 100;
  const monthlyPayment = Math.round(((loanAmount * rateOfInterest) / 360) * 30);
  return { monthlyPayment }
}

function goldLoanEmiGetValues() {
  let loanAmountInput = document.getElementById("goldLoanEmi-Amt").value;
  let currencySymbol = document.querySelector(".borrowText").getAttribute("data-currencySymbol");
  let loanAmount = parseFloat(loanAmountInput.replace(/,/g, "")) || parseFloat(document.querySelector("#goldFixedLoanRange.slider").noUiSlider.get());
  let interestRate = parseFloat(document.getElementById("goldEmiInterest").value);

  if (loanAmount && interestRate) {
    const { monthlyPayment } = calculateGoldEMI(
      loanAmount,
      interestRate
    );

    document.getElementById("goldLoanEmiResult").innerHTML = `${currencySymbol} ${monthlyPayment.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "")}`;
    document.getElementById("goldEmiPrincipalAmt").innerHTML = `${currencySymbol} ${loanAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "")}`;
  }
}

if (document.querySelector('.calculator-wrp.gold-loan-emi-calculator .calcTabs')?.dataset.calclazy == 'false') {
  window.addEventListener("scroll", scrollEventForCalc);
}else{
// Initialize specific functionalities 
handleInputFocusBlur(".gold-loan-emi-calculator .inner_form_wrap input[type='text']", goldLoanEmiGetValues);
initializeSliders(".range_main_wrap.gold_loan_emi_wrap", ["#goldLoanEmi-Amt", "#goldEmiInterest"], goldLoanEmiGetValues);
validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");

// Initial values
goldLoanEmiGetValues();
}


function scrollEventForCalc() {
  // Initialize specific functionalities
  handleInputFocusBlur(".gold-loan-emi-calculator .inner_form_wrap input[type='text']", goldLoanEmiGetValues);
  initializeSliders(".range_main_wrap.gold_loan_emi_wrap", ["#goldLoanEmi-Amt", "#goldEmiInterest"], goldLoanEmiGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  goldLoanEmiGetValues();
}
}