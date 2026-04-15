/* eslint-disable max-len */
import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, resetValuesMin } from "../../../js/calculatorsCommonScript";
if(document.querySelector('.calculatorsWrapper')?.classList.contains('cash-credit-calculator')){
const cashCreditRadioButtons = document.querySelectorAll(
  'input[name="cashCreditProfitable"]'
);

cashCreditRadioButtons.forEach((radio) => {
  radio.addEventListener("change", function () {
      cashcreditGetValues()
  });
});

const percentVal=document.getElementById("cashCreditPercent");
const manufacturingPercent=Number(percentVal.getAttribute("data-manufacturingPercent"));
const servicePercent=Number(percentVal.getAttribute("data-servicePercent"));
const tradingPercent=Number(percentVal.getAttribute("data-tradingPercent"));
const othersPercent=Number(percentVal.getAttribute("data-othersPercent"));
const currencySymbol = document.querySelector(".cash-credit .rupee") ? document.querySelector(".cash-credit .rupee").innerText : "";
// Calculate EMI and update result
function calculateCashCredit(cashCreditloanAmount, cashCreditBusinessActivity) {
 
  let cashCreditloanAmt = 0;

  switch (cashCreditBusinessActivity) {
      case 'Manufacturing':
          cashCreditloanAmt = cashCreditloanAmount * manufacturingPercent;
          break;
      case 'Service':
          cashCreditloanAmt = cashCreditloanAmount * servicePercent;
          break
      case 'Trading':
          cashCreditloanAmt = cashCreditloanAmount * tradingPercent;
          break;
      case 'Others':
          cashCreditloanAmt = cashCreditloanAmount * othersPercent;
          break;
  }

  // const rateOfInterest = interestRate / 100;
  // const monthlyPayment = Math.round(((loanAmount * rateOfInterest) / 360) * 30);
  return { cashCreditloanAmt }
}

function cashcreditGetValues() {
  // let loanAmountInput = document.getElementById("cashCreditSalesTurnover-Amt").value;
  // const businessActivity = document.getElementById("businessActivity").textContent;
  // debugger
  const cashCreditSalesTurnover = parseFloat(document.getElementById('cashCreditSalesTurnover-Amt').value.replace(/,/g, "")) || 0;
  const cashCreditBusinessActivity = document.getElementById('cashCreditBusinessActivity').textContent;
  const cashCreditIsProfitable = document.querySelector('input[name="cashCreditProfitable"]:checked').value;
  // const cashCreditResultElement = document.getElementById('cashCreditResult');
  // const cashCrediterrorMsg =document.getElementById("cash-credit-error-msg");
  // const cashCreditTermCondition =document.getElementById("term-condition");


  // let loanAmount = parseFloat(loanAmountInput.replace(/,/g, "")) || parseFloat(document.querySelector("#goldFixedLoanRange.slider").noUiSlider.get());
  // let interestRate = parseFloat(document.getElementById("goldEmiInterest").value);


  // if (loanAmount ) {
    const { cashCreditloanAmt } = calculateCashCredit(
      cashCreditSalesTurnover,
      cashCreditBusinessActivity,
      // cashCreditIsProfitable
      
    );

    
    // Display the appropriate message based on profitability
    if (cashCreditIsProfitable === "Yes") {
      // const cashCreditUnit = loanAmount < 1 ? "Lakh" : "Lakhs"; // Determine singular or plural
      // cashCreditResultElement.innerHTML = `Congratulations! You are eligible for a Working Capital facility of ₹ ${loanAmount.toFixed(2)} ${cashCreditUnit}`;
      document.getElementById("cashCreditLoanAmt").innerHTML = `${currencySymbol} ${cashCreditloanAmt.toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "")}`;
       document.querySelector("#cashCreditWrap").style.display="flex"
       document.getElementById("CCResponse").style.display="none";


     
      // cashCreditResultElement.style.color = "green"; // Optional: Make the success message green
  } else {
      // document.getElementById("cashCreditLoanAmt").innerHTML = "Please click on 'Request Callback' & our representative will contact you for a customized deal.";
      // cashCreditResultElement.style.color = "blue"; 
      // cashCreditTermCondition.style.display="none";
      
      document.querySelector("#cashCreditWrap").style.display="none"
      document.getElementById("CCResponse").style.display="flex";
  }
}

// Select elements
const selectorBtn = document.querySelector(".select-btn");
const selectorWrapList = document.querySelector(".selector-wraplist");
const sBtnText = selectorWrapList.querySelector(".sBtn-text");
const optionsList = selectorWrapList.querySelector(".options");
const options = document.querySelectorAll(".selector-wraplist .select-option");

// Track current selected text
let currentSelectedText = sBtnText.textContent.trim();

// Toggle dropdown visibility
selectorBtn.addEventListener("click", function (event) {
event.stopPropagation();
selectorWrapList.classList.toggle("active");

if (optionsList.style.display === "none" || optionsList.style.display === "") {
  optionsList.style.display = "block";

  // Show 'active' class on currently selected option
  document.querySelectorAll(".option-text").forEach(function (textEl) {
    if (textEl.textContent.trim() === currentSelectedText) {
      textEl.classList.add("active");
    } else {
      textEl.classList.remove("active");
    }
  });

} else {
  optionsList.style.display = "none";
}
});

  function initialHighlightOption() {
  const intialHighLight = document.getElementById("cashCreditBusinessActivity").innerText
    document.querySelectorAll(".option-text").forEach(option => {
    if (intialHighLight == option.innerText) {
      option.classList.add('active');
    } 
  });
}

function selectedHighlightOption(selectedOption) {
  const innerOption = selectedOption.querySelector('.option-text');

  // Safeguard: if no .option-text found, exit function
  if (!innerOption) return;

  const compare = innerOption.innerText;
  document.querySelectorAll(".option-text").forEach(option => {
    if (compare !== option.innerText) {
      option.classList.remove('active');
    } else {
      option.classList.add('active');
    }
  });
}
// Close dropdown on outside click
document.addEventListener("click", function (event) {
  const selectedOption = event.target.closest('.select-option');
  if (selectedOption) {
    selectedHighlightOption(selectedOption);
  }
if (!selectorWrapList.contains(event.target)) {
  selectorWrapList.classList.remove("active");
  optionsList.style.display = "none";
}
});

// Handle option selection
options.forEach(function (option) {
option.addEventListener("click", function () {
  const clickedText = this.querySelector(".option-text").textContent.trim();

  // Only update if a new option is selected
  if (clickedText !== currentSelectedText) {
    currentSelectedText = clickedText;

    // Update text and active class
    sBtnText.textContent = clickedText;

    document.querySelectorAll(".option-text").forEach(function (textEl) {
      textEl.classList.remove("active");
    });
    this.querySelector(".option-text").classList.add("active");

    // Call the relevant function
    cashcreditGetValues();
  }

  // Close dropdown
  selectorWrapList.classList.remove("active");
  optionsList.style.display = "none";
});
});

if (document.querySelector('.box-container.calculatorsWrapper')?.classList.contains('cash-credit-calculator')) {
  if (document.querySelector('.cash-credit-calculator .calcTabs')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {
// Initialize specific functionalities
handleInputFocusBlur(".cash-credit-calculator .inner_form_wrap input[type='tel']", cashcreditGetValues);
initializeSliders(".range_main_wrap.cash_credit_wrap", ["#cashCreditSalesTurnover-Amt"], cashcreditGetValues);
validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");

// Initial values
cashcreditGetValues();
initialHighlightOption()
  }
}


function scrollEventForCalc() {

 // Initialize specific functionalities
handleInputFocusBlur(".cash-credit-calculator .inner_form_wrap input[type='tel']", cashcreditGetValues);
initializeSliders(".range_main_wrap.cash_credit_wrap", ["#cashCreditSalesTurnover-Amt"], cashcreditGetValues);
validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");

// Initial values
cashcreditGetValues();
  initialHighlightOption()
  window.removeEventListener("scroll", scrollEventForCalc);
}
}