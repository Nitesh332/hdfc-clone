import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI ,pageRedirect,removeCommas} from "../../../js/calculatorsCommonScript";
if(document.querySelector(".calculatorsWrapper")?.classList.contains("working-capital-calculator")){
const radioButtons = document.querySelectorAll(
  'input[name="workingCapitalradio"]'
);

// console.log("enter==>")

radioButtons.forEach((radio) => {
  radio.addEventListener("change", function () {
      workingCapitalGetValues()
  });
});

const workingCapitalPercentVal=document.getElementById("workingCapitalPercent");
const workingCapitalManufacturingPercent=Number(workingCapitalPercentVal.getAttribute("data-manufacturingPercent"));
const workingCapitalServicePercent=Number(workingCapitalPercentVal.getAttribute("data-servicePercent"));
const workingCapitalTradingPercent=Number(workingCapitalPercentVal.getAttribute("data-tradingPercent"));
const workingCapitalOthersPercent=Number(workingCapitalPercentVal.getAttribute("data-othersPercent"));
// Calculate EMI and update result
function calculateWorkingCapital(workingCapitalSalesTurnover, workingCapitalActivity) {
  
  let workingCapitalLoanAmt = 0;

  switch (workingCapitalActivity) {
      case 'Manufacturing':
          workingCapitalLoanAmt = workingCapitalSalesTurnover * workingCapitalManufacturingPercent;
          break;
      case 'Service':
          workingCapitalLoanAmt = workingCapitalSalesTurnover * workingCapitalServicePercent;
          break 
      case 'Trading':
          workingCapitalLoanAmt = workingCapitalSalesTurnover * workingCapitalTradingPercent;
          break
      case 'Others':
          workingCapitalLoanAmt = workingCapitalSalesTurnover * workingCapitalOthersPercent;
          break;
  }

  // const rateOfInterest = interestRate / 100;
  // const monthlyPayment = Math.round(((loanAmount * rateOfInterest) / 360) * 30);
  return { workingCapitalLoanAmt }
}

function workingCapitalGetValues() {
  const workingCapitalSalesTurnover = parseFloat(document.getElementById('workingCapital-Amt').value.replace(/,/g, "")) || 0;
  const workingCapitalActivity = document.getElementById('workingCapitalActivity').textContent;
  const workingCapitalIsProfitable = document.querySelector('input[name="workingCapitalradio"]:checked').value;

  // console.log("workingCapitalActivity", workingCapitalActivity);

  const { workingCapitalLoanAmt } = calculateWorkingCapital(
    workingCapitalSalesTurnover,
    workingCapitalActivity
  );

  const levelonesymbol = document.getElementById('workingCapitalEmiPrincipalAmt').getAttribute('data-levelOneSymbol');

  if (workingCapitalIsProfitable === "Yes") {
        document.getElementById("workingCapitalEmiPrincipalAmt").innerHTML = `${levelonesymbol} ${workingCapitalLoanAmt.toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "")}`;

      document.querySelector("#wCapitalWrap").style.display="flex"
      document.getElementById("wCapitalWrapResponse").style.display="none";

      // console.log(workingCapitalLoanAmt, "workingCapitalLoanAmt");
  } else {
      document.getElementById("workingCapitalEmiPrincipalAmt").innerHTML = "Please click on 'Request Callback' & our representative will contact you for a customized deal.";
      document.querySelector("#wCapitalWrap").style.display="none"
      document.getElementById("wCapitalWrapResponse").style.display="flex";
  }
}

//dropdown component
// Select the .selector-wraplist element
const selectorbtn = document.querySelector(".select-btn");
const selectorWrapList = document.querySelector(".selector-wraplist");

selectorbtn.addEventListener("click", function (event) {
event.stopPropagation();
selectorWrapList.classList.toggle("active");
const options = selectorWrapList.querySelector(".options");
if (options.style.display === "none" || options.style.display === "") {
  options.style.display = "block";
} else {
  options.style.display = "none";
}
});

function initialHighlightOption() {
  const intialHighLight = document.getElementById("workingCapitalActivity").innerText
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

// Close the dropdown if clicked anywhere outside the .selector-wraplist
document.addEventListener("click", function (event) {
 const selectedOption = event.target.closest('.select-option');
  if (selectedOption) {
    selectedHighlightOption(selectedOption);
  }
if (!selectorWrapList.contains(event.target)) {
  selectorWrapList.classList.remove("active"); // Remove 'active' class
  const options = selectorWrapList.querySelector(".options");
  options.style.display = "none"; // Hide the options
}
});

// Handle option selection
const options = document.querySelectorAll(".selector-wraplist .select-option");
options.forEach(function (option) {
option.addEventListener("click", function (event) {
  // Get the selected option's text content
  const selectedText = this.querySelector(".option-text").textContent;

  const sBtnText = selectorWrapList.querySelector(".sBtn-text");
  sBtnText.textContent = selectedText; // Change the text to the selected option
  selectorWrapList.classList.remove("active");
  const optionsList = selectorWrapList.querySelector(".options");
  optionsList.style.display = "none";

  workingCapitalGetValues()
});

});

  if (document.querySelector('.calculatorsWrapper.working-capital-calculator .calcTabs')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  }
  else {
    handleInputFocusBlur(".working-capital-calculator .inner_form_wrap input[type='tel']", workingCapitalGetValues);
    initializeSliders(".range_main_wrap.working_capital_emi_wrap", ["#workingCapital-Amt"], workingCapitalGetValues);
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");
    
    // Initial values
    document.addEventListener("DOMContentLoaded", function () {
      workingCapitalGetValues();
      initialHighlightOption()
    });

  }


  function scrollEventForCalc() {
// Initialize specific functionalities
handleInputFocusBlur(".working-capital-calculator .inner_form_wrap input[type='tel']", workingCapitalGetValues);
initializeSliders(".range_main_wrap.working_capital_emi_wrap", ["#workingCapital-Amt"], workingCapitalGetValues);
validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");
initialHighlightOption()

  // Initial values
  document.addEventListener("DOMContentLoaded", function () {
    workingCapitalGetValues();
  });
}
 
}