
import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI, restrictInputRange } from "../../../js/calculatorsCommonScript";
function pv(rate, nper, pmt) {
    return pmt * ((1 - Math.pow(1 + rate, -nper)) / rate);
  }
  
  function calculateLoanEligibility(downpayment, gross, otherEmi, terms, roi) {
    // debugger
    // const gross = parseFloat(document.getElementById('grossIncomeValue').value);
    otherEmi = parseInt(otherEmi);
    let loanAmount2 = 0;
    // const terms = parseFloat(document.getElementById('tenureValue').value);
    // const roi = parseFloat(document.getElementById('interestRateValue').value);
  
    if (isNaN(otherEmi) || otherEmi === "") {
      otherEmi = 0;
      document.getElementById("affordabilityOtherEmi-Amt").value = 0;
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
  
    // let popupClose = document.querySelectorAll(".popup-close");
    // let popupOverlay = document.querySelector("#overlay-body");
  
    // popupClose.forEach((trigger) => {
    //   trigger.addEventListener("click", function (e) {
    //     if (document.querySelector(".popup-show")) {
    //       document.querySelector(".popup-show").classList.remove("popup-show");
    //       popupOverlay.classList.add("hidden");
    //       popupOverlay.classList.remove("show");
  
    //       document.body.classList.remove("noScroll");
    //       console.log("close-popupClose ");
    //     }
    //     //   document.body.classList.remove("noscroll");
    //   });
    // });
    // popupOverlay.addEventListener("click", function (e) {
    //   if (document.querySelector(".popup-show")) {
    //     document.querySelector(".popup-show").classList.remove("popup-show");
    //     popupOverlay.classList.add("hidden");
    //     popupOverlay.classList.remove("show");
    //     document
    //       .querySelectorAll(".range_main_wrap.home_loan_affordability_range_wrap")
    //       .forEach((slider) => {
    //         slider.addEventListener("click", function (e) {
    //           e.stopPropagation(); // Stop event propagation to the overlay
    //         });
    //       });
    //   }
    //   document.body.classList.remove("noScroll");
    // });
    // if (gross * iirFoir < otherEmi) {
    //   // debugger
    //   document.getElementById("affordabilityPopup").classList.add("popup-show");
    //   popupOverlay.classList.remove("hidden");
    //   popupOverlay.classList.add("show");
    //   document.body.classList.add("noScroll");
    // }
  
    if (gross * iirFoir < otherEmi) {
      document.getElementById("affordabilityPopup").classList.add("popup-show");
      document.getElementById("overlay-body").classList.remove("hidden");
      document.getElementById("overlay-body").classList.add("show");
      document.body.classList.add("noScroll");
    } else {
      document.getElementById("affordabilityPopup").classList.remove("popup-show");
      document.getElementById("overlay-body").classList.add("hidden");
      document.getElementById("overlay-body").classList.remove("show");
      document.body.classList.remove("noScroll");
    }
  
    //   const hlEmi = Math.round(gross * iirFoir - otherEmi);
  
    let hlEmi = gross * iirFoir - otherEmi;
    let loanAmount1 = pv(roi / 100 / 12, terms * 12, hlEmi);
    if (downpayment <= 200000) {
      loanAmount2 = downpayment / 0.1 - downpayment;
    } else if (downpayment <= 1875000) {
      loanAmount2 = downpayment / 0.2 - downpayment;
    } else {
      loanAmount2 = downpayment / 0.25 - downpayment;
    }
  
    let loanAmount = Math.min(loanAmount1, loanAmount2).toFixed();
    let propertyCost = parseInt(loanAmount) + parseInt(downpayment);
  
    //   const propertyCost = Math.round(pv(roi / 100 / 12, terms * 12, hlEmi));
    let loanEligibility;
    loanEligibility = loanAmount;
    //   let homeEmi;
  
    if (propertyCost > 0) {
      loanEligibility = loanAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    } else {
      loanEligibility = 0;
      propertyCost = 0;
    }
  
    return { loanEligibility, propertyCost };
  }
  
  function homeLoanAffordabilityGetValues() {
    let downpayment = parseInt(
      document.getElementById("downPaymentRange-Amt").value.replace(/,/g, "")
    );
    let grossAmount = document.getElementById("affordabilityGrossIncomeRange-Amt").value.replace(/,/g, "");
  
    let otherEmi = document.getElementById("affordabilityOtherEmi-Amt").value.replace(/,/g, "");
    let gross =
      parseFloat(grossAmount.replace(/,/g, "")) ||
      parseFloat(
        document.querySelector("#grossIncomeRange.slider").noUiSlider.get()
      );
    let roi = parseFloat(
      document.getElementById("affordabilityInterestRateRange-Amt").value
    );
    let terms = parseInt(
      document.getElementById("affordabilityHomeEligibilityTenure-Amt").value,
      10
    );
  
    if (gross && otherEmi && terms && roi && downpayment) {
      const { loanEligibility, propertyCost } = calculateLoanEligibility(
        downpayment,
        gross,
        otherEmi,
        terms,
        roi
      );
  
      // EMI calculation
      // debugger;
  
      let monthlyInterestRate = roi / 100 / 12;
      let numberOfMonths = terms * 12;
      let emi =
        (loanEligibility *
          monthlyInterestRate *
          Math.pow(1 + monthlyInterestRate, numberOfMonths)) /
        (Math.pow(1 + monthlyInterestRate, numberOfMonths) - 1);
  
      document.getElementById("homeLoanAffordabilityResult").innerHTML =
        loanEligibility > 0
          ? `${parseInt(loanEligibility)
              .toLocaleString("en-IN", { maximumFractionDigits: 2 })
              .replace(/\.0+$/, "")}`
          : "0";
  
      document.getElementById("propertyCost").innerHTML =
        propertyCost > 0
          ? `${propertyCost
              .toLocaleString("en-IN", { maximumFractionDigits: 2 })
              .replace(/\.0+$/, "")}`
          : "0";
      // document.getElementById("homeLoanAffordabilityEmi").innerHTML = emi
      //   .toLocaleString("en-IN", { maximumFractionDigits: 2 })
      //   .replace(/\.0+$/, "");
      document.getElementById("homeLoanAffordabilityEmi").innerHTML =
        emi > 0 ? `${parseFloat(emi.toFixed(0)).toLocaleString("en-IN")}` : "0";
      //   document.getElementById("homeLoanFixedEmiResult").innerHTML = totalInterest.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
      //   document.getElementById("homeLoanFixedPrincipalAmt").innerHTML = principal.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  
      // if (loanEligibility && roi && terms) {
      //   const { emi } = calculateEMI(loanEligibility, roi, terms * 12);
      //   document.getElementById("homeLoanAffordabilityEmi").innerHTML = emi
      //     .toLocaleString("en-IN", { maximumFractionDigits: 2 })
      //     .replace(/\.0+$/, "");
      // }
    }
  }
  
  if(document.querySelector('.calculator-wrp .calc_wrap')?.classList.contains('home-loan-affordability-wrap')){
    if (document.querySelector('.calculator-wrp .calc_wrap.home-loan-affordability-wrap').dataset.calclazy == 'false') {
      window.addEventListener("scroll" , scrollEventForCalc);
    } else {
      // Initialize specific functionalities
      handleInputFocusBlur(
        ".homeLoanAffordability .inner_form_wrap input",
        homeLoanAffordabilityGetValues
      );
      // debugger
      initializeSliders(
        ".range_main_wrap.home_loan_affordability_range_wrap",
        [
          "#downPaymentRange-Amt",
          "#affordabilityGrossIncomeRange-Amt",
          "#affordabilityHomeEligibilityTenure-Amt",
          "#affordabilityInterestRateRange-Amt",
          "#affordabilityOtherEmi-Amt",
        ],
        homeLoanAffordabilityGetValues
      );
      validateNumericInputs(".numericOnly");
      validateNumericDotInputs(".numericDotInputs");

      // Initial values
      homeLoanAffordabilityGetValues();
    }

  
  // Function to close the popup
  function closePopup() {
    document.getElementById("affordabilityPopup").classList.remove("popup-show");
    document.getElementById("overlay-body").classList.remove("show");
    document.getElementById("overlay-body").classList.add("hidden");
    document.body.classList.remove("noScroll");
  }
  
  // Attach the close event to the popup close button
  document.querySelector(".popup-close").addEventListener("click", closePopup);
  
  // document.querySelector('#overlay-body').addEventListener('click', closePopup);
  
  window.addEventListener("load", function () {
    // document.getElementById("affordabilityPopup").classList.remove("popup-show");
    document.getElementById("overlay-body").classList.remove("show");
    document.getElementById("overlay-body").classList.add("hidden");
  });

  }


function scrollEventForCalc() {
  // Initialize specific functionalities
  handleInputFocusBlur(
    ".homeLoanAffordability .inner_form_wrap input",
    homeLoanAffordabilityGetValues
  );
  // debugger
  initializeSliders(
    ".range_main_wrap.home_loan_affordability_range_wrap",
    [
      "#downPaymentRange-Amt",
      "#affordabilityGrossIncomeRange-Amt",
      "#affordabilityHomeEligibilityTenure-Amt",
      "#affordabilityInterestRateRange-Amt",
      "#affordabilityOtherEmi-Amt",
    ],
    homeLoanAffordabilityGetValues
  );
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  homeLoanAffordabilityGetValues();

  window.removeEventListener("scroll" , scrollEventForCalc);
}