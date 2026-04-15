import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs,calculateEMI } from "../../../js/calculatorsCommonScript";
if(document.querySelector(".easyEmiDC")){
// Define specific getValues function
function easyEmiDCGetValues() {
  let loanAmountInput = document.getElementById("easyEmiDCRange-Amt").value;
  let loanAmount =
    parseFloat(loanAmountInput.replace(/,/g, "")) ||
    parseFloat(
      document.querySelector("#easyEmiDCLoanRange.slider").noUiSlider.get()
    );
  let interestRate = parseFloat(
    document.getElementById("easyEmiDCInterestRateRange-Amt").value
  );
  let loanTenure = parseInt(
    document.getElementById("easyEmiDCLoanTenureRange-Amt").value,
    10
  );

  if (loanAmount && interestRate && loanTenure) {
    const { emi, totalInterest, principal, totalPayment } = calculateEMI(
      loanAmount,
      interestRate,
      loanTenure
    );

    document.getElementById("easyEmiDCResult").innerHTML = emi
      .toLocaleString("en-IN", { maximumFractionDigits: 2 })
      .replace(/\.0+$/, "");
    document.getElementById("easyEmiDCTotalAmount").innerHTML = totalPayment
      .toLocaleString("en-IN", { maximumFractionDigits: 2 })
      .replace(/\.0+$/, "");
    document.getElementById("easyEmiDCInterest").innerHTML = totalInterest
      .toLocaleString("en-IN", { maximumFractionDigits: 2 })
      .replace(/\.0+$/, "");
    document.getElementById("easyEmiDCPrincipalAmt").innerHTML = principal
      .toLocaleString("en-IN", { maximumFractionDigits: 2 })
      .replace(/\.0+$/, "");
  }
}

function scrollEventForCalc(){
// Initialize specific functionalities
handleInputFocusBlur(".easy-emi-calc .inner_form_wrap input", easyEmiDCGetValues);
initializeSliders(
  ".range_main_wrap.easy_emi_range_wrap",
  [
    "#easyEmiDCRange-Amt",
    "#easyEmiDCInterestRateRange-Amt",
    "#easyEmiDCLoanTenureRange-Amt",
  ],
  easyEmiDCGetValues
);
validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");

// Initial values
easyEmiDCGetValues();
}

if (document.querySelector('.calculator-wrp.easy-emi-calc .calcTabs')?.dataset.calclazy == 'false') {
  window.addEventListener("scroll", scrollEventForCalc);
} else{
  // Initialize specific functionalities
handleInputFocusBlur(".easy-emi-calc .inner_form_wrap input", easyEmiDCGetValues);
initializeSliders(
  ".range_main_wrap.easy_emi_range_wrap",
  [
    "#easyEmiDCRange-Amt",
    "#easyEmiDCInterestRateRange-Amt",
    "#easyEmiDCLoanTenureRange-Amt",
  ],
  easyEmiDCGetValues
);
validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");

// Initial values
easyEmiDCGetValues();
}
}    