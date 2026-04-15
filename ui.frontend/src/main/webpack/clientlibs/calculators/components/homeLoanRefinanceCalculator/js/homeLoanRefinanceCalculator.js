import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, restrictInputRange } from "../../../js/calculatorsCommonScript";

function PMTRefinance(i, n, p) {
    return i * p * Math.pow((1 + i), n) / (1 - Math.pow((1 + i), n));
}

function calculateEMI(principalOutstanding, existingInterestRate, existingTenure, termsValue, roiValue) {
    const principal_outstanding = principalOutstanding
    const existing_tenure = existingTenure * 12
    const existing_interest_rate = existingInterestRate;
    const terms = termsValue * 12;
    const roi = roiValue;

    const existingEmi = PMTRefinance(existing_interest_rate / 1200, existing_tenure, -principal_outstanding);
    const cashOutflow = existing_tenure * existingEmi;
    const proposedLoanfromHDFC = principal_outstanding;
    const proposedEmi = PMTRefinance(roi / 1200, terms, -proposedLoanfromHDFC);
    const proposedCashOutflow = terms * proposedEmi;
    const totalSavingCashOutflow = cashOutflow - proposedCashOutflow;
    const savingonEMI = existingEmi - proposedEmi;

    // Update UI
    const existingEmioutput = Math.round(existingEmi);
    const proposedEmiOutput = Math.round(proposedEmi);
    const savingonEMIOutput = savingonEMI > 0 ? Math.round(savingonEMI) : 0;
    const cashOutflowOutput = totalSavingCashOutflow > 0 ? Math.round(totalSavingCashOutflow) : 0;

    return { existingEmioutput, proposedEmiOutput, savingonEMIOutput, cashOutflowOutput };
}


// Define specific getValues function
function homeLoanRefinanceGetValues() {
    let principalOutstandingAmount = document.getElementById("homeLoanRefinanceRange-Amt").value;
    let principalOutstanding = parseFloat(principalOutstandingAmount.replace(/,/g, "")) || parseFloat(document.querySelector("#homeLoanRefinanceRange.slider").noUiSlider.get());
    let existingInterestRate = parseFloat(document.getElementById("homeRefinanceFixedInterestRateRange-Amt").value);
    let existingTenure = parseInt(document.getElementById("homeLoanRefinanceTenureRange-Amt").value, 10);
    const termsValue = parseInt(document.getElementById("homeLoanReTenureRange-Amt").value, 10);
    const roiValue = parseFloat(document.getElementById("homeReFixedInterestRateRange-Amt").value);

    if (principalOutstanding && existingInterestRate && existingTenure && termsValue && roiValue) {
        const { existingEmioutput, proposedEmiOutput, savingonEMIOutput, cashOutflowOutput } = calculateEMI(
            principalOutstanding,
            existingInterestRate,
            existingTenure,
            termsValue,
            roiValue
        );

        document.getElementById("homeLoanEligibilityCashOutFlow").innerHTML = cashOutflowOutput.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
        document.getElementById("existingAmountResult").innerHTML = existingEmioutput.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
        document.getElementById("proposedEmiResult").innerHTML = proposedEmiOutput.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
        document.getElementById("savingOnEmiResult").innerHTML = savingonEMIOutput.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    }
}

if (document.querySelector('.calculatorsWrapper .calc_wrap')?.classList.contains('home-loan-refinance-container')) {
  if (document.querySelector('.calculatorsWrapper .calc_wrap.home-loan-refinance-container').dataset.calclazy == 'false') {
    window.addEventListener("scroll" , scrollEventForCalc);
  } else {
    // Initialize specific functionalities
    handleInputFocusBlur(".home-loan-refinance .inner_form_wrap input", homeLoanRefinanceGetValues);
    // debugger
    initializeSliders(".range_main_wrap.home_range_refinance", ["#homeLoanRefinanceRange-Amt", "#homeLoanRefinanceTenureRange-Amt", "#homeRefinanceFixedInterestRateRange-Amt", "#homeLoanReTenureRange-Amt", "#homeReFixedInterestRateRange-Amt"], homeLoanRefinanceGetValues);
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");
  
    // Initial values
    homeLoanRefinanceGetValues();
  }
}

function scrollEventForCalc() {
  // Initialize specific functionalities
  handleInputFocusBlur(".home-loan-refinance .inner_form_wrap input", homeLoanRefinanceGetValues);
  // debugger
  initializeSliders(".range_main_wrap.home_range_refinance", ["#homeLoanRefinanceRange-Amt", "#homeLoanRefinanceTenureRange-Amt", "#homeRefinanceFixedInterestRateRange-Amt", "#homeLoanReTenureRange-Amt", "#homeReFixedInterestRateRange-Amt"], homeLoanRefinanceGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  homeLoanRefinanceGetValues();

  window.removeEventListener("scroll" , scrollEventForCalc);
}