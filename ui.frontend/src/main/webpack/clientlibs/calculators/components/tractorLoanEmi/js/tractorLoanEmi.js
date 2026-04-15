/* eslint-disable max-len */
import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs } from "../../../js/calculatorsCommonScript";


// Function to calculate EMI and total interest for Regular Tractor Loan
function tractorCalculateEMI(principal, annualInterestRate, tenureMonths, tractorEmiFrequency) {
  let periodsPerYear;
  let totalPeriods;
  // debugger

  if (tractorEmiFrequency === "monthly") {
    periodsPerYear = 12;
    totalPeriods = tenureMonths;
    document.querySelector(".tractor-loan-emi-calculator  .emi_amt_text").innerHTML = "Your Monthly EMI will be"
  } else if (tractorEmiFrequency === "quaterly") {
    periodsPerYear = 4;
    totalPeriods = Math.ceil(tenureMonths / 3);
    document.querySelector(".tractor-loan-emi-calculator  .emi_amt_text").innerHTML = "Your Quaterly EMI will be"
  } else if (tractorEmiFrequency === "half-yearly") {
    periodsPerYear = 2;
    totalPeriods = Math.ceil(tenureMonths / 6);
    document.querySelector(".tractor-loan-emi-calculator  .emi_amt_text").innerHTML = "Your Half-yearly EMI will be"
  } else if (tractorEmiFrequency === "yearly") {
    periodsPerYear = 1;
    totalPeriods = Math.ceil(tenureMonths / 12);
    document.querySelector(".tractor-loan-emi-calculator  .emi_amt_text").innerHTML = "Your Yearly EMI will be"
  } else {
    return { tractorEmi: 0, tractorTotalInterest: 0 };
  }

  const periodInterestRate = annualInterestRate / periodsPerYear / 100;
  const x = Math.pow(1 + periodInterestRate, totalPeriods);
  let tractorEmi = 0;
  let tractorTotalInterest = 0;

  if (periodInterestRate === 0) {
    tractorEmi = principal / totalPeriods;
  } else {
    tractorEmi = (principal * periodInterestRate * x) / (x - 1);
  }

  const totalPayment = tractorEmi * totalPeriods;
  tractorTotalInterest = totalPayment - principal;

  return { tractorEmi, tractorTotalInterest, totalPayment };
}

// Function to calculate EMI and total interest for Advanced Tractor Loan
function tractorCalculateAdvancedEMI(
  principal,
  annualInterestRate,
  tenureMonths,
  tractorEmiFrequency,
  advanceAmount
) {
  // debugger
  let periodsPerYear;
  let totalPeriods;

  if (tractorEmiFrequency === "monthly") {
    periodsPerYear = 12;
    totalPeriods = tenureMonths;
    document.querySelector(".tractor-loan-emi-calculator  .emi_amt_text").innerHTML = "Your Monthly EMI will be"
  } else if (tractorEmiFrequency === "quaterly") {
    periodsPerYear = 4;
    totalPeriods = Math.ceil(tenureMonths / 3);
    document.querySelector(".tractor-loan-emi-calculator .emi_amt_text").innerHTML = "Your Quaterly EMI will be"
  } else if (tractorEmiFrequency === "half-yearly") {
    periodsPerYear = 2;
    totalPeriods = Math.ceil(tenureMonths / 6);
    document.querySelector(".tractor-loan-emi-calculator  .emi_amt_text").innerHTML = "Your Half-yearly EMI will be"
  } else if (tractorEmiFrequency === "yearly") {
    periodsPerYear = 1;
    totalPeriods = Math.ceil(tenureMonths / 12);
    document.querySelector(".tractor-loan-emi-calculator  .emi_amt_text").innerHTML = "Your Yearly EMI will be"
  } else {
    return { tractorEmi: 0, tractorTotalInterest: 0 };
  }

  const periodInterestRate = annualInterestRate / periodsPerYear / 100;
  const x = Math.pow(1 + periodInterestRate, totalPeriods);
  let tractorEmi = 0;
  let tractorTotalInterest = 0;

  // Adjust calculation to include advance loan amount
  const effectivePrincipal = principal - advanceAmount;

  if (periodInterestRate === 0) {
    tractorEmi = effectivePrincipal / totalPeriods;
  } else {
    tractorEmi = (effectivePrincipal * periodInterestRate * x) / (x - 1);
  }

  const totalPayment = tractorEmi * totalPeriods;
  tractorTotalInterest = totalPayment - effectivePrincipal;

  return { tractorEmi, tractorTotalInterest, totalPayment };
}

function tractorLoanGetValues() {
  // debugger
  let loanAmountInput = document.getElementById("tractorLoanAmount-Amt").value;
  let loanAmount = parseFloat(loanAmountInput.replace(/,/g, "")) || parseFloat(document.querySelector("#tractorLoanRange.slider").noUiSlider.get());
  let interestRate = parseFloat(document.getElementById("tractorInterestRate-Amt").value);
  let loanTenure = parseInt(document.getElementById("tractorLoanTenure-Amt").value, 10);
  let advanceLoanAmount = parseFloat(document.getElementById("tractorAdvLoanAmount-Amt").value.replace(/,/g, ""));
  let tractorEmiFrequency = document.querySelector('input[name="tractorEmiFrequency"]:checked').value;
  let loanType = document.querySelector('input[name="tractorType"]:checked').value;
  let emi;
  let totalPayments;
  let totalInterest;
  let min_value = 100000; // this is for checking the minimum value

  //   if (advanceLoanAmount > tractorLoanAmount) {
  //     advanceLoanAmount = tractorLoanAmount;
  //     document.getElementById("tractorAdvLoanAmount-Amt").value =
  //       advanceLoanAmount.toLocaleString("en-IN");
  //     document
  //       .querySelector("#tractorAdvLoanRange")
  //       .noUiSlider.set(advanceLoanAmount);
  //   }

  if (advanceLoanAmount > loanAmount) {
    if (loanAmount < min_value) {
      loanAmount = min_value;
    }
    advanceLoanAmount = loanAmount;
    document.getElementById("tractorAdvLoanAmount-Amt").value =
      advanceLoanAmount.toLocaleString("en-IN");
    document
      .querySelector("#tractorAdvLoanRange")
      .noUiSlider.set(advanceLoanAmount);
  }


  if (loanAmount && interestRate && loanTenure) {
    if (loanType === "Advanced") {

      const { tractorEmi, tractorTotalInterest, totalPayment } = tractorCalculateAdvancedEMI(
        loanAmount,
        interestRate,
        loanTenure,
        tractorEmiFrequency,
        advanceLoanAmount
      );
      emi = tractorEmi;
      totalPayments = totalPayment;
      totalInterest = tractorTotalInterest;

    } else {

      const { tractorEmi, tractorTotalInterest, totalPayment } = tractorCalculateEMI(
        loanAmount,
        interestRate,
        loanTenure,
        tractorEmiFrequency
      );
      emi = tractorEmi;
      totalPayments = totalPayment;
      totalInterest = tractorTotalInterest;
    }
    const totalPayable = loanAmount + totalInterest
    // console.log(emi, totalPayments, totalInterest)

    try {
      document.getElementById("tractorEmiResult").innerHTML = emi.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
      document.getElementById("tractorTotalAmount").innerHTML = totalPayable.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
      document.getElementById("tractorInterestAmount").innerHTML = totalInterest.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
      document.getElementById("tractorPrincipalAmount").innerHTML = loanAmount.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    } catch (error) {

    }
  }
}

// Function to handle radio button change
function handleTractorRadioChange(event) {
    const selectedValue = event.target.value;

    // Get references to the sections
    const regularSection = document.querySelector(".regular-emi-section");
    const advancedSection = document.querySelector(".advanced-emi-section");

    // Show/hide sections based on selected EMI type
    if (selectedValue === "Regular") {
      if (regularSection) regularSection.style.display = "block";
      if (advancedSection) advancedSection.style.display = "none";

      document.getElementById("tractor_regular").nextElementSibling.classList.add("checkedItem");
      document.getElementById("tractor_advanced").nextElementSibling.classList.remove("checkedItem");


    } else if (selectedValue === "Advanced") {
      if (regularSection) regularSection.style.display = "none";
      if (advancedSection) advancedSection.style.display = "block";

      document.getElementById("tractor_regular").nextElementSibling.classList.remove("checkedItem");
      document.getElementById("tractor_advanced").nextElementSibling.classList.add("checkedItem");

    }

    // Update values when radio button changes
    tractorLoanGetValues();
  }

if (document.querySelector('.tractor-loan-emi-calculator .calc_wrap')?.classList.contains('tractor_loan_emi')) {

  if (document.querySelector('.tractor-loan-emi-calculator .calc_wrap')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {
    // Add event listeners to radio buttons
    document
    .getElementById("tractor_regular")
    .addEventListener("change", handleTractorRadioChange);
  document
    .getElementById("tractor_advanced")
    .addEventListener("change", handleTractorRadioChange)

  document.querySelectorAll('input[name="tractorEmiFrequency"]').forEach(input => {
    input.addEventListener("change", tractorLoanGetValues)
  });

    // Initialize specific functionalities
    handleInputFocusBlur(".tractor-loan-calculator .inner_form_wrap input[type='text']", tractorLoanGetValues);
    initializeSliders(".range_main_wrap.tractor_loan_wrap", ["#tractorLoanAmount-Amt", "#tractorAdvLoanAmount-Amt", "#tractorInterestRate-Amt", "#tractorLoanTenure-Amt"], tractorLoanGetValues);
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    tractorLoanGetValues();
}
  // let tractorLoanAmount,
  //   tractorTotalInterest,
  //   tractorInterestRate,
  //   tractorLoanTenure,
  //   tractorEmi,
  //   tractorEmiFrequency,
  //   advanceLoanAmount; // Added variable for advance loan amount
  // const tractorSliderContainers = document.querySelectorAll(".range_main_wrap");


}


function scrollEventForCalc() {

  // Add event listeners to radio buttons
  document
    .getElementById("tractor_regular")
    .addEventListener("change", handleTractorRadioChange);
  document
    .getElementById("tractor_advanced")
    .addEventListener("change", handleTractorRadioChange);

  document.querySelectorAll('input[name="tractorEmiFrequency"]').forEach(input => {
    input.addEventListener("change", tractorLoanGetValues)
  })
  // Initialize specific functionalities
  handleInputFocusBlur(".tractor-loan-calculator .inner_form_wrap input[type='text']", tractorLoanGetValues);
  initializeSliders(".range_main_wrap.tractor_loan_wrap", ["#tractorLoanAmount-Amt", "#tractorAdvLoanAmount-Amt", "#tractorInterestRate-Amt", "#tractorLoanTenure-Amt"], tractorLoanGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  tractorLoanGetValues();

  window.removeEventListener("scroll", scrollEventForCalc);

}