import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, resetValuesMin } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
if(document.querySelector(".calculatorsWrapper")?.classList.contains("platinumDCard")){
function debitCardBusinessGetValues() {
    
  const months = 12;

  let pDCTaxPaymentAmt =
    parseFloat(
      document.getElementById("pDCSupermarket-Amt").value.replace(/,/g, "")
    ) || 0;
  let pDCTelUtilityAmt =
    parseFloat(
      document.getElementById("pDCTelUtility-Amt").value.replace(/,/g, "")
    ) || 0;
  let pDCGroceriesAmt =
    parseFloat(
      document.getElementById("pDCGroceries-Amt").value.replace(/,/g, "")
    ) || 0;
  let pDCRestaurantAmt =
    parseFloat(
      document.getElementById("pDCRestaurant-Amt").value.replace(/,/g, "")
    ) || 0;
  let pDCPaySmartAmt =
    parseFloat(
      document.getElementById("pDCPaySmart-Amt").value.replace(/,/g, "")
    ) || 0;
  let pDCAutopayDCardAmt =
    parseFloat(
      document.getElementById("pDCAutopayDCard-Amt").value.replace(/,/g, "")
    ) || 0;
  let pDCOtherSpendsAmt =
    parseFloat(
      document.getElementById("pDCEntertainment-Amt").value.replace(/,/g, "")
    ) || 0;

  var pDCTaxPayCashbackDataVal = Number(document.getElementById("pDCSavings").getAttribute("pDCTaxPayCashbackDataVal"));
  var pDCTelUtilitiesCashbackDataVal = Number(document.getElementById("pDCSavings").getAttribute("pDCTelUtilitiesCashbackDataVal"));
  var pDCGroceryCashbackDataVal = Number(document.getElementById("pDCSavings").getAttribute("pDCGroceryCashbackDataVal"));
  var pDCRestaurantsCashbackDataVal = Number(document.getElementById("pDCSavings").getAttribute("pDCRestaurantsCashbackDataVal"));
  var pDCEntertainmentCashbackDataval = Number(document.getElementById("pDCSavings").getAttribute("pDCEntertainmentCashbackDataval"));
  var pDCSmartBuyCashbackDataVal = Number(document.getElementById("pDCSavings").getAttribute("pDCSmartBuyCashbackDataVal"));
  var pDCAutoPayDcCashbackDataVal = Number(document.getElementById("pDCSavings").getAttribute("pDCAutoPayDcCashbackDataVal"));
  var categoriesSumDataVal = Number(document.getElementById("pDCSavings").getAttribute("categoriesSumDataVal"));
  var pDCTotalSmartBuyCashbackDataVal = Number(document.getElementById("pDCSavings").getAttribute("pDCTotalSmartBuyCashbackDataVal"));
  var pDCTotalAutoPayDcCashbackDataVal = Number(document.getElementById("pDCSavings").getAttribute("pDCTotalAutoPayDcCashbackDataVal"));

  const expenses = [
    pDCTaxPaymentAmt,
    pDCTelUtilityAmt,
    pDCGroceriesAmt,
    pDCRestaurantAmt,
    pDCPaySmartAmt,
    pDCAutopayDCardAmt,
    pDCOtherSpendsAmt
];

const pDCTotal = expenses.reduce((acc, curr) => acc + curr, 0);


  // BDC CASHBACK LOGIC start here
     const pDCTaxPayCashback = (pDCTaxPaymentAmt * pDCTaxPayCashbackDataVal) / 100;
     const pDCTelUtilitiesCashback = (pDCTelUtilityAmt * pDCTelUtilitiesCashbackDataVal) / 100;
     const pDCGroceryCashback = (pDCGroceriesAmt * pDCGroceryCashbackDataVal) / 100;
     const pDCRestaurantsCashback = (pDCRestaurantAmt * pDCRestaurantsCashbackDataVal) / 100;
     const pDCEntertainmentCashback = (pDCOtherSpendsAmt * pDCEntertainmentCashbackDataval) / 100;  //other Spend in entertainment
     const pDCSmartBuyCashback = (pDCPaySmartAmt * pDCSmartBuyCashbackDataVal) / 100;
     const pDCAutoPayDcCashback = (pDCAutopayDCardAmt * pDCAutoPayDcCashbackDataVal) / 100;
 
     const categoriesSum = pDCTaxPayCashback + pDCTelUtilitiesCashback + pDCGroceryCashback + pDCRestaurantsCashback + pDCEntertainmentCashback
     
     // Calculate category cashback
     const pDCCategoryCashback = categoriesSum > categoriesSumDataVal ? categoriesSumDataVal : categoriesSum;
 
     // Total PayZapp & SmartBuy Cashback
     const pDCTotalSmartBuyCashback =pDCSmartBuyCashback > pDCTotalSmartBuyCashbackDataVal ? pDCTotalSmartBuyCashbackDataVal : pDCSmartBuyCashback;
     const pDCTotalAutoPayDcCashback =pDCAutoPayDcCashback > pDCTotalAutoPayDcCashbackDataVal ? pDCTotalAutoPayDcCashbackDataVal : pDCAutoPayDcCashback;
 
     const pDCTotalCashback = pDCCategoryCashback+pDCTotalSmartBuyCashback+ pDCTotalAutoPayDcCashback;
    //  const totalSavings = ((pDCTotalCashback / pDCTotal) * 100).toFixed(2);


  // annual cashbacks
  const pDCCategoryCashbackAnnualSvg = pDCCategoryCashback * months;
  const pDCTotalSmartBuyCashbackAnnualSvg = pDCTotalSmartBuyCashback * months;
  const pDCTotalAutoPayDcCashbackAnnualSvg = pDCTotalAutoPayDcCashback * months;
  const totalPDCAnnualSvg = pDCTotalCashback * months;


  const cashbackValues = [
    {spends:pDCTaxPaymentAmt,id:"taxPaymentCashBack"},
    {spends:pDCTelUtilityAmt,id:"telUtilitiesCashback"},
    {spends:pDCGroceriesAmt,id:"groceriesCashback"},    
    {spends:pDCRestaurantAmt,id:"restaurantsCashback"},    
    {spends:pDCOtherSpendsAmt,id:"apEntertainmentCashback"} 
  ];
   
  let allZero = true;
 
  // Loop through each cashback category
  cashbackValues.forEach((val) => {
    // debugger
    const element = document.getElementById(val.id);
    // console.log(element.target.value)
    // const value = parseFloat(document.getElementById(val.id).value.replace(/,/g, ""))
    if (val.spends === 0 && element) {
      // debugger
      element.style.display = "none";
    } else {
      element.style.display = "block";
      allZero = false;
    }
    const textCont = document.querySelector(".label-section .text_cont");
    if (textCont) {  // Ensure textCont exists before modifying styles
      if (allZero) {
        textCont.style.marginBottom = "0px";
      } else {
        textCont.style.marginBottom = "20px";
      }
    }
  });
 
  
  // BDC logic end here

  // display Detailed cashback break-up

  document.getElementById("pDCTotalMSpends").innerHTML = pDCTotal.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("pDCCategoryCashback").innerHTML = pDCCategoryCashbackAnnualSvg.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("pDCTotalSmartBuyCashback").innerHTML =pDCTotalSmartBuyCashbackAnnualSvg.toLocaleString("en-IN", { maximumFractionDigits:0 }).replace(/\.0+$/, "");
  document.getElementById("pDCTotalAutoPayDcCashback").innerHTML =pDCTotalAutoPayDcCashbackAnnualSvg.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("totalPDCAnnualSvg").innerHTML = totalPDCAnnualSvg.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");

  validateInputsAndToggleError();
  hideErrorMessage();
}

function resetValuesToZero() {
  const inputIds = [
    "pDCSupermarket-Amt",
    "pDCTelUtility-Amt",
    "pDCGroceries-Amt",
    "pDCRestaurant-Amt",
    "pDCPaySmart-Amt",
    "pDCAutopayDCard-Amt",
    "pDCEntertainment-Amt",
  ];

  inputIds.forEach((id) => {
    const input = document.getElementById(id);
    if (input) {
      input.value = 0; // Reset value to 0
    }
  });

  initializeSliders(
    ".cc_range_wrap",
    [
        "#pDCTelUtility-Amt",
        "#pDCGroceries-Amt",
     "#pDCSupermarket-Amt",
     "#pDCRestaurant-Amt",
     "#pDCEntertainment-Amt",
     "#pDCPaySmart-Amt",
     "#pDCAutopayDCard-Amt",
    ],
    debitCardBusinessGetValues
  );

  debitCardBusinessGetValues(); // Recalculate with reset values
  document.getElementById("saving-calc-section").style.display = "none";
  document.getElementById("anuallSaving").style.display = "none";
  document.getElementById("thirdClm").style.display = "none";
}

document
  .getElementById("pDCResetBtn")
  ?.addEventListener("click", resetValuesToZero);
  

if (document.querySelector('.calculatorsWrapper.platinumDCard .calcTabs')?.dataset.calclazy == 'false') {
  window.addEventListener("scroll", scrollEventForCalc);
} else {
  // Initialize specific functionalities
  handleInputFocusBlur(
    ".cc_wraper .inner_form_wrap input",
    debitCardBusinessGetValues
  );

  initializeSliders(
    ".cc_range_wrap",
    [
      "#pDCTelUtility-Amt",
      "#pDCGroceries-Amt",
      "#pDCSupermarket-Amt",
      "#pDCRestaurant-Amt",
      "#pDCEntertainment-Amt",
      "#pDCPaySmart-Amt",
      "#pDCAutopayDCard-Amt",
    ],
    debitCardBusinessGetValues
  );

  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  debitCardBusinessGetValues();

}

//onclick events
if (window.innerWidth > 991) {
  document
    .getElementById("calculate-savings")
    .addEventListener("click", function () {
      // Select all inputs inside .platinumDCard .cc_range_wrap .input_wrap
      const inputs = document.querySelectorAll(
        ".platinumDCard .cc_range_wrap .input_wrap input"
      );
      let allZero = true;

      // Check if all inputs are zero
      inputs.forEach((input) => {
        if (parseFloat(input.value) !== 0) {
          allZero = false;
        }
      });

      if (allZero) {
        // Prevent further action
        event.preventDefault();

        // Show error message
        const errorMessage = document.getElementById("errorMessageIfZero");
        errorMessage.style.display = "block";

        // Hide the error message after 5 seconds
        // setTimeout(() => {
        errorMessage.style.display = "none";
        // }, 5000);
      } else {
        document.getElementById("total-mSpend-section").style.display = "none";
        document.getElementById("secndClm").style.display = "none";
        document.getElementById("saving-calc-section").style.display = "block";
        document.getElementById("anuallSaving").style.display = "inline-flex";
      }
    });

  document
    .getElementById("detailed-summary")
    .addEventListener("click", function () {
      document.getElementById("saving-calc-section").style.display = "none";
      document.getElementById("anuallSaving").style.display = "none";
      document.getElementById("secndClm").style.display = "none";
      document.getElementById("thirdClm").style.display = "block";
      document.getElementById("saving-detailed-section").style.display =
        "block";
    });
}

function getHeaderHeight() {
  const header = document.querySelector(".desktop-header");
  const headerLevel2 = document.querySelector(".desktop-header .submenu");
  const stickyBar = document.querySelector(".sticky-bar");
  const stickyNavigation = document.querySelector(".sticky-navigation");
  const careersNavigation = document.querySelector(".careers-navigation");
  const mobileHeader = document.querySelector(".header-mobile");

  const headerHeight = header ? header.offsetHeight : 0;
  const headerInnerHeight = headerLevel2 ? headerLevel2.offsetHeight : 0;
  const stickyBarHeight = stickyBar ? stickyBar.offsetHeight : 0;
  const mobileHeaderHeight = mobileHeader ? mobileHeader.offsetHeight : 0;
  const stickyNavigationHeight = stickyNavigation
    ? stickyNavigation.offsetHeight
    : 0;
  const careersNavigationHeight = careersNavigation
    ? careersNavigation.offsetHeight
    : 0;

  return (
    headerHeight +
    headerInnerHeight +
    mobileHeaderHeight +
    stickyBarHeight +
    stickyNavigationHeight +
    careersNavigationHeight +
    10
  );
}

function handleCalculateSavings() {
  const isMobile = window.innerWidth < 991;
  const savingCalcSection = document.getElementById("saving-calc-section");
  const anuallSaving = document.getElementById("anuallSaving");
  const totalSpendSection = document.getElementById("total-mSpend-section");
  const secndClm = document.getElementById("secndClm");
  const errorMessageIfZero = document.getElementById("errorMessageIfZero");
  // Check if all expenses are zero

  const expenses = [
    parseFloat(
      document.getElementById("pDCSupermarket-Amt").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("pDCTelUtility-Amt").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("pDCGroceries-Amt").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("pDCRestaurant-Amt").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("pDCPaySmart-Amt").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("pDCAutopayDCard-Amt").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("pDCEntertainment-Amt").value.replace(/,/g, "")
    ),
  ];
  const allZero = expenses.every((val) => val === 0);
  if (allZero === true) {
    errorMessageIfZero.style.display = "block";
    // errorMessageIfZero.textContent = "Please update your expenses";
    // setTimeout(() => (
    // errorMessageIfZero.style.display = "none"
    // ), 3000);
    return;
  } else {
    errorMessageIfZero.style.display = "none";
  }

  const headerHeight = getHeaderHeight();

  if (isMobile) {
    // For mobile screens
    savingCalcSection.classList.add("active");
    savingCalcSection.style.maxHeight = "100%"; // Adjust maxHeight for animation
    savingCalcSection.style.display = "block";
    anuallSaving.style.display = "inline-flex";
    // savingDetailedSectionMain.style.display = "block";
    document.getElementById("saving-detailed-section").style.display =
    "block";
    const sectionTop =
      savingCalcSection.getBoundingClientRect().top +
      window.pageYOffset -
      headerHeight;
    window.scrollTo({ top: sectionTop, behavior: "smooth" });
  } else {
    // For larger screens
    totalSpendSection.style.display = "none";
    secndClm.style.display = "none";
    savingCalcSection.classList.add("active");
    savingCalcSection.style.maxHeight = savingCalcSection.scrollHeight + "px"; // Adjust maxHeight for animation
  }

  // GIF handling
  const gifs = document.querySelectorAll(".one-time-gif");
  gifs.forEach((gif) => {
    const tempSrc = gif.getAttribute("temp-img");
    if (tempSrc) {
      gif.setAttribute("src", tempSrc);
    }

    gif.style.display = "block";

    setTimeout(() => {
      gif.style.display = "none";
      gif.setAttribute("temp-img", gif.getAttribute("src"));
      gif.removeAttribute("src");
    }, 3000);
  });
}

function handleDetailedSummary() {
  const isMobile = window.innerWidth < 991;
  const savingCalcSection = document.getElementById("saving-calc-section");
  const savingDetailedSection = document.getElementById("thirdClm");
  const savingDetailedSectionMain = document.getElementById(
    "saving-detailed-section"
  );

  const headerHeight = getHeaderHeight();

  if (isMobile) {
    // For mobile screens
    savingDetailedSection.style.display = "block";
    savingDetailedSection.classList.add("active");
    savingDetailedSectionMain.style.maxHeight = "100%"; // Adjust maxHeight for animation
    const sectionTop =
      savingDetailedSection.getBoundingClientRect().top +
      window.pageYOffset -
      headerHeight;
    window.scrollTo({ top: sectionTop, behavior: "smooth" });
  } else {
    // For larger screens
    savingCalcSection.classList.remove("active"); // Hide calculation section
    savingDetailedSection.classList.add("active"); // Show detailed section
    savingDetailedSection.style.maxHeight =
      savingDetailedSection.scrollHeight + "px"; // Adjust maxHeight for animation
  }
}

//float sticky section
const targetElement = document.querySelector(".calculatorsWrapper");

const checkScroll = () => {
  const rect = targetElement.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  const scrollPosition = window.scrollY;

  // Check if the element is in the viewport
  if (scrollPosition > targetElement.offsetTop || windowHeight > 725) {
    document.querySelector("#secndClm").classList.add("active");
  } else {
    document.querySelector("#secndClm").classList.remove("active");
  }
};

// Add scroll event listener
window.addEventListener("scroll", checkScroll);
window.addEventListener("load", checkScroll);
// Attach the event listeners
document
  .getElementById("calculate-savings")
  .addEventListener("click", handleCalculateSavings);
document
  .getElementById("detailed-summary")
  .addEventListener("click", handleDetailedSummary);


// Function to hide the error message
function hideErrorMessage() {
  const errorMessage = document.getElementById("errorMessageIfZero");
  if (errorMessage) {
    errorMessage.style.display = "none";
  }
}

// Attach event listeners to inputs and sliders
document.querySelectorAll("input").forEach((input) => {
  input.addEventListener("input", hideErrorMessage); // For text inputs
});

document.querySelectorAll('input[type="range"]').forEach((slider) => {
  slider.addEventListener("input", hideErrorMessage); // For sliders
});



// Function to check inputs and handle error message
function validateInputsAndToggleError() {
  const errorMessage = document.getElementById("errorMessageIfZero");
  let showError = false;

  document.querySelectorAll("input").forEach((input) => {
    const value = input.value.trim();

    if (value === "" || parseFloat(value) <= 0) {
      showError = true;
    }
  });  
}

document.querySelectorAll("input").forEach((input) => {
  input.addEventListener("input", validateInputsAndToggleError);
});

document.querySelectorAll('input[type="range"]').forEach((slider) => {
  slider.addEventListener("input", validateInputsAndToggleError);
});


function scrollEventForCalc() {
// Initialize specific functionalities
handleInputFocusBlur(
  ".cc_wraper .inner_form_wrap input",
  debitCardBusinessGetValues
);

initializeSliders(
  ".cc_range_wrap",
  [
    "#pDCTelUtility-Amt",
    "#pDCGroceries-Amt",
    "#pDCSupermarket-Amt",
    "#pDCRestaurant-Amt",
    "#pDCEntertainment-Amt",
    "#pDCPaySmart-Amt",
    "#pDCAutopayDCard-Amt",
  ],
  debitCardBusinessGetValues
);

validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");

// Initial values
debitCardBusinessGetValues();
}
}