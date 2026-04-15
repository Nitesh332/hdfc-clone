import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, calculateEMI } from "../../../js/calculatorsCommonScript";
if(document.querySelector(".easyEmiCC")){
// Define specific getValues function
function easyEmiCCGetValues() {
    let loanAmountInput = document.getElementById("easyEmiCCRange-Amt").value;
    let loanAmount =
      parseFloat(loanAmountInput.replace(/,/g, "")) ||
      parseFloat(
        document.querySelector("#easyEmiCCLoanRange.slider").noUiSlider.get()
      );
    let interestRate = parseFloat(
      document.getElementById("easyEmiCCInterestRateRange-Amt").value
    );
    let loanTenure = parseInt(
      document.getElementById("easyEmiCCLoanTenureRange-Amt").value,
      10
    );

  
    if (loanAmount && interestRate && loanTenure) {
      const { emi, totalInterest, principal, totalPayment } = calculateEMI(
        loanAmount,
        interestRate,
        loanTenure
      );
  
      document.getElementById("easyEmiCCResult").innerHTML = emi
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
      document.getElementById("easyEmiCCTotalAmount").innerHTML = totalPayment
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
      document.getElementById("easyEmiCCInterest").innerHTML = totalInterest
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
      document.getElementById("easyEmiCCPrincipalAmt").innerHTML = principal
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
    }
  }
  
function scrollEventForCalc(){
    initializeSliders(
    ".range_main_wrap.easy_emi_range_wrap",
    [
        "#easyEmiCCRange-Amt",
        "#easyEmiCCInterestRateRange-Amt",
        "#easyEmiCCLoanTenureRange-Amt",
    ],
    easyEmiCCGetValues
    );
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");
    
    // Initial values
    easyEmiCCGetValues();
    // Initialize specific functionalities
    handleInputFocusBlur(".easy-emi-calc .inner_form_wrap input", easyEmiCCGetValues);
}


if (document.querySelector('.calculator-wrp.easy-emi-calc .calcTabs')?.dataset.calclazy == 'false') {
  window.addEventListener("scroll", scrollEventForCalc);
} else{
  
 initializeSliders(
    ".range_main_wrap.easy_emi_range_wrap",
    [
        "#easyEmiCCRange-Amt",
        "#easyEmiCCInterestRateRange-Amt",
        "#easyEmiCCLoanTenureRange-Amt",
    ],
    easyEmiCCGetValues
    );
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");
    
    // Initial values
    easyEmiCCGetValues();
    // Initialize specific functionalities
    handleInputFocusBlur(".easy-emi-calc .inner_form_wrap input", easyEmiCCGetValues);
}
}

  