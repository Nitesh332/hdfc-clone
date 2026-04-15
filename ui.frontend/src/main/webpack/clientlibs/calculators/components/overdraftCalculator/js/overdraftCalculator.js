import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI ,pageRedirect,removeCommas} from "../../../js/calculatorsCommonScript";
if(document.querySelector(".calculatorsWrapper")?.classList.contains("overdraft-calculator")){
const radioButtons = document.querySelectorAll(
    'input[name="overDraftProfitable"]'
  );
  
  radioButtons.forEach((radio) => {
    radio.addEventListener("change", function () {
        overDraftGetValues()
    });
  });
  
  
  const overdraftPercentVal=document.getElementById("overdraftPercent");
  const overdraftManufacturingPercent=Number(overdraftPercentVal.getAttribute("data-manufacturingPercent"));
  const overdraftServicePercent=Number(overdraftPercentVal.getAttribute("data-servicePercent"));
  const overdraftTradingPercent=Number(overdraftPercentVal.getAttribute("data-tradingPercent"));
  const overdraftOthersPercent=Number(overdraftPercentVal.getAttribute("data-othersPercent"));
  // Calculate EMI and update result
  function calculateOverdraft(overdraftloanAmount, overDraftBusinessActivity) {
    
    let overdraftloanAmt = 0;
  
    switch (overDraftBusinessActivity) {
        case 'Manufacturing':
            overdraftloanAmt = overdraftloanAmount * overdraftManufacturingPercent;
            break;
        case 'Service':
            overdraftloanAmt = overdraftloanAmount * overdraftServicePercent;
            break
        case 'Trading':
            overdraftloanAmt = overdraftloanAmount * overdraftTradingPercent;
            break;
        case 'Others':
            overdraftloanAmt = overdraftloanAmount * overdraftOthersPercent;
            break;
    }
    return { overdraftloanAmt }
  }
  
  function overDraftGetValues() {
    const overdraftSalesTurnover = parseFloat(document.getElementById('overdraft-Amt').value.replace(/,/g, "")) || 0;
    const overDraftBusinessActivity = document.getElementById('overDraftBusinessActivity').textContent;
    const overdraftIsProfitable = document.querySelector('input[name="overDraftProfitable"]:checked').value;
  
      const { overdraftloanAmt } = calculateOverdraft(
        overdraftSalesTurnover,
        overDraftBusinessActivity,
        
      );
  
      
      // Display the appropriate message based on profitability
      if (overdraftIsProfitable === "Yes") {
        let levelOneSymbol = document.getElementById("overDraftPrincipalAmt").getAttribute("data-levelOneSymbol");
        document.getElementById("overDraftPrincipalAmt").innerHTML = `${levelOneSymbol} ${overdraftloanAmt.toLocaleString("en-IN", { maximumFractionDigits: 0 })
        .replace(/\.0+$/, "")}`;
        document.querySelector("#overdraftWrap").style.display="flex"
        document.getElementById("overdraftResponse").style.display="none";
    } else {
        document.querySelector("#overdraftWrap").style.display="none"
        document.getElementById("overdraftResponse").style.display="flex";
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
  const intialHighLight = document.getElementById("overDraftBusinessActivity").innerText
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
  
    overDraftGetValues()
  });
  
  });

  if (document.querySelector('.calculatorsWrapper.overdraft-calculator .calcTabs')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  }
  else {
    // Initialize specific functionalities
    handleInputFocusBlur(".overdraft-calculator .inner_form_wrap input[type='tel']", overDraftGetValues);
    initializeSliders(".range_main_wrap.overDraft_emi_wrap", ["#overdraft-Amt"], overDraftGetValues);
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");
    
    // Initial values
    overDraftGetValues();
    initialHighlightOption()

  }

  function scrollEventForCalc() {
      // Initialize specific functionalities
  handleInputFocusBlur(".overdraft-calculator .inner_form_wrap input[type='tel']", overDraftGetValues);
  initializeSliders(".range_main_wrap.overDraft_emi_wrap", ["#overdraft-Amt"], overDraftGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");
  initialHighlightOption()
  
  // Initial values
  overDraftGetValues();
  window.removeEventListener("scroll", scrollEventForCalc);
  }
}
