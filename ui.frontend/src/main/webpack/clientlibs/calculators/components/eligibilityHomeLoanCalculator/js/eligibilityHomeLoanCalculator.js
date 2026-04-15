import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI, restrictInputRange } from "../../../js/calculatorsCommonScript";
if (document.querySelector('.calculatorsWrapper .calc_wrap')?.classList.contains('eligibility-home-loan-container')) {
function pv(rate, nper, pmt) {
    return pmt * ((1 - Math.pow(1 + rate, -nper)) / rate);
  }
  
  function calculateLoanEligibility(gross, otherEmi, terms, roi) {
    // debugger
    // const gross = parseFloat(document.getElementById('grossIncomeValue').value);
    otherEmi = parseInt(otherEmi);
    // const terms = parseFloat(document.getElementById('tenureValue').value);
    // const roi = parseFloat(document.getElementById('interestRateValue').value);
    // console.log("otherEmi",otherEmi)
  
    if (isNaN(otherEmi) || otherEmi === "") {
      otherEmi = 0;
      document.getElementById("otherEmi-Amt").value = 0;
    }
    // debugger
    let iirFoir;
    if (gross <= 25000) {
      iirFoir = 0.4;
    } else if (gross <= 50000) {
      iirFoir = 0.45;
    } else if (gross <= 100000) {
      iirFoir = 0.5;
    } else {
      iirFoir = 0.55;
    }
  
    if (gross * iirFoir < otherEmi) {
      document.getElementById("HLEligibilityMsg")?.classList.add("popup-show");
      document.getElementById("overlay-body")?.classList.remove("hidden");
      document.getElementById("overlay-body")?.classList.add("show");
      document.body?.classList.add("noScroll");
    } else {
      document.getElementById("HLEligibilityMsg")?.classList.remove("popup-show");
      document.getElementById("overlay-body")?.classList.add("hidden");
      document.getElementById("overlay-body")?.classList.remove("show");
      document.body?.classList.remove("noScroll");
    }
  
    const hlEmi = Math.round(gross * iirFoir - otherEmi);
    const propertyCost = Math.round(pv(roi / 100 / 12, terms * 12, hlEmi));
    let loanEligibility;
    let homeEmi;
    if (propertyCost > 0) {
      loanEligibility = propertyCost
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
      homeEmi = hlEmi
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
    } else {
      loanEligibility = 0;
      homeEmi = 0;
    }
  
    return { loanEligibility, homeEmi };
  }
  
  function homeLoanEligibiltyGetValues() {
    let grossAmount = document.getElementById("grossIncomeRange-Amt").value;
    let otherEmi = document
      .getElementById("otherEmi-Amt")
      .value.replace(/,/g, "");
    let gross =
      parseFloat(grossAmount.replace(/,/g, "")) ||
      parseFloat(
        document.querySelector("#grossIncomeRange.slider").noUiSlider.get()
      );
    let roi = parseFloat(
      document.getElementById("homeEligibilityInterestRateRange-Amt").value
    );
    let terms = parseInt(
      document.getElementById("homeEligibilityTenure-Amt").value,
      10
    );
    // console.log(otherEmi)
  
    if (gross && otherEmi && terms && roi) {
      const { loanEligibility, homeEmi } = calculateLoanEligibility(
        gross,
        otherEmi,
        terms,
        roi
      );
  
      document.getElementById("homeLoanEligibilityResult").innerHTML =
        loanEligibility
          .toLocaleString("en-IN", { maximumFractionDigits: 2 })
          .replace(/\.0+$/, "");
      document.getElementById("homeLoanEmiResult").innerHTML = homeEmi
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
      //   document.getElementById("homeLoanFixedEmiResult").innerHTML = totalInterest.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
      //   document.getElementById("homeLoanFixedPrincipalAmt").innerHTML = principal.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    }
  }
  


  if (document.querySelector('.calculatorsWrapper .calc_wrap')?.classList.contains('eligibility-home-loan-container')) {

    if (document.querySelector('.calculatorsWrapper .calc_wrap.eligibility-home-loan-container').dataset.calclazy == 'false') {
      window.addEventListener("scroll", scrollEventForCalc);
    } else {
      // Initialize specific functionalities
      handleInputFocusBlur(
        ".homeLoanEligibility .inner_form_wrap input",
        homeLoanEligibiltyGetValues
      );
      // debugger
      initializeSliders(
        ".range_main_wrap.home_loan_eligibility_range_wrap",
        [
          "#grossIncomeRange-Amt",
          "#homeEligibilityTenure-Amt",
          "#homeEligibilityInterestRateRange-Amt",
          "#otherEmi-Amt",
        ],
        homeLoanEligibiltyGetValues
      );
      validateNumericInputs(".numericOnly");
      validateNumericDotInputs(".numericDotInputs");
  
      // Initial values
      homeLoanEligibiltyGetValues();
    }
  
  function debounce(func, delay) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), delay);
    };
  }
  
  // Function to close the popup
  function closePopup() {
    document.getElementById("HLEligibilityMsg").classList.remove("popup-show");
    document.getElementById("overlay-body").classList.remove("show");
    document.getElementById("overlay-body").classList.add("hidden");
    // document.body.classList.add("noScroll");
    document.body.classList.remove("noScroll");
  }
  
  // Attach the close event to the popup close button
  document.querySelector(".popup-close").addEventListener("click", closePopup);
  
  // document.querySelector('#overlay-body').addEventListener('click', closePopup);
  
  window.addEventListener("load", function () {
    document.getElementById("HLEligibilityMsg").classList.remove("popup-show");
    document.getElementById("overlay-body").classList.remove("show");
    document.getElementById("overlay-body").classList.add("hidden");
  });

}
function scrollEventForCalc() {
  // Initialize specific functionalities
  handleInputFocusBlur(
    ".homeLoanEligibility .inner_form_wrap input",
    homeLoanEligibiltyGetValues
  );
  // debugger
  initializeSliders(
    ".range_main_wrap.home_loan_eligibility_range_wrap",
    [
      "#grossIncomeRange-Amt",
      "#homeEligibilityTenure-Amt",
      "#homeEligibilityInterestRateRange-Amt",
      "#otherEmi-Amt",
    ],
    homeLoanEligibiltyGetValues
  );
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  homeLoanEligibiltyGetValues();

  window.removeEventListener("scroll" , scrollEventForCalc);
}
}