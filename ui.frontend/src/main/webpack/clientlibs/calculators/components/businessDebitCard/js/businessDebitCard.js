import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, resetValuesMin } from "../../../js/calculatorsCommonScript";
// Define specific getValues function
if(document.querySelector(".calculatorsWrapper")?.classList.contains("businessDCard")){
function debitCardBusinessGetValues() {
    
  const months = 12;

  let bDCTaxPaymentAmt =
    parseFloat(
      document.getElementById("bDCTaxPayment-Amt").value.replace(/,/g, "")
    ) || 0;
  let bDCTelUtilityAmt =
    parseFloat(
      document.getElementById("bDCTelUtility-Amt").value.replace(/,/g, "")
    ) || 0;
  let bDCGroceriesAmt =
    parseFloat(
      document.getElementById("bDCGroceries-Amt").value.replace(/,/g, "")
    ) || 0;
  let bDCRestaurantAmt =
    parseFloat(
      document.getElementById("bDCRestaurant-Amt").value.replace(/,/g, "")
    ) || 0;
  let bDCPaySmartAmt =
    parseFloat(
      document.getElementById("bDCPaySmart-Amt").value.replace(/,/g, "")
    ) || 0;
  let bDCAutopayDCardAmt =
    parseFloat(
      document.getElementById("bDCAutopayDCard-Amt").value.replace(/,/g, "")
    ) || 0;
  let bDCEntertainmentAmt =
    parseFloat(
      document.getElementById("bDCEntertainment-Amt").value.replace(/,/g, "")
    ) || 0;

  let bDCTaxPayCashbackDataVal = Number(document.getElementById("bDCSavings").getAttribute("bDCTaxPayCashbackDataVal"));
  let bDCTelUtilitiesCashbackDataVal = Number(document.getElementById("bDCSavings").getAttribute("bDCTelUtilitiesCashbackDataVal"));
  let bDCGroceryCashbackDataVal = Number(document.getElementById("bDCSavings").getAttribute("bDCGroceryCashbackDataVal"));
  let bDCRestaurantsCashbackDataVal = Number(document.getElementById("bDCSavings").getAttribute("bDCRestaurantsCashbackDataVal"));
  let bDCEntertainmentCashbackDataval = Number(document.getElementById("bDCSavings").getAttribute("bDCEntertainmentCashbackDataval"));
  let bDCSmartBuyCashbackDataVal = Number(document.getElementById("bDCSavings").getAttribute("bDCSmartBuyCashbackDataVal"));
  let bDCAutoPayDcCashbackDataVal = Number(document.getElementById("bDCSavings").getAttribute("bDCAutoPayDcCashbackDataVal"));
  let categoriesSumDataVal = Number(document.getElementById("bDCSavings").getAttribute("categoriesSumDataVal"));
  let bDCTotalSmartBuyCashbackDataVal = Number(document.getElementById("bDCSavings").getAttribute("bDCTotalSmartBuyCashbackDataVal"));
  let bDCTotalAutoPayDcCashbackDataVal = Number(document.getElementById("bDCSavings").getAttribute("bDCTotalAutoPayDcCashbackDataVal"));

  const expenses = [
    bDCTaxPaymentAmt,
    bDCTelUtilityAmt,
    bDCGroceriesAmt,
    bDCRestaurantAmt,
    bDCPaySmartAmt,
    bDCAutopayDCardAmt,
    bDCEntertainmentAmt
];

const bDCTotal = expenses.reduce((acc, curr) => acc + curr, 0);


  // BDC CASHBACK LOGIC start here
     const bDCTaxPayCashback = (bDCTaxPaymentAmt * bDCTaxPayCashbackDataVal) / 100;
     const bDCTelUtilitiesCashback = (bDCTelUtilityAmt * bDCTelUtilitiesCashbackDataVal) / 100;
     const bDCGroceryCashback = (bDCGroceriesAmt * bDCGroceryCashbackDataVal) / 100;
     const bDCRestaurantsCashback = (bDCRestaurantAmt * bDCRestaurantsCashbackDataVal) / 100;
     const bDCEntertainmentCashback = (bDCEntertainmentAmt * bDCEntertainmentCashbackDataval) / 100;  
     const bDCSmartBuyCashback = (bDCPaySmartAmt * bDCSmartBuyCashbackDataVal) / 100;
     const bDCAutoPayDcCashback = (bDCAutopayDCardAmt * bDCAutoPayDcCashbackDataVal) / 100;
 
     const categoriesSum = bDCTaxPayCashback + bDCTelUtilitiesCashback + bDCGroceryCashback + bDCRestaurantsCashback + bDCEntertainmentCashback
     
     // Calculate category cashback
     const bDCCategoryCashback = categoriesSum > categoriesSumDataVal ? categoriesSumDataVal : categoriesSum;
 
     // Total PayZapp & SmartBuy Cashback
     const bDCTotalSmartBuyCashback =bDCSmartBuyCashback > bDCTotalSmartBuyCashbackDataVal ? bDCTotalSmartBuyCashbackDataVal : bDCSmartBuyCashback;
     const bDCTotalAutoPayDcCashback =bDCAutoPayDcCashback > bDCTotalAutoPayDcCashbackDataVal ? bDCTotalAutoPayDcCashbackDataVal : bDCAutoPayDcCashback;
 
     const bDCTotalCashback = bDCCategoryCashback+bDCTotalSmartBuyCashback+ bDCTotalAutoPayDcCashback;
    //  const totalSavings = ((bDCTotalCashback / bDCTotal) * 100).toFixed(2);


  // annual cashbacks
  const bDCCategoryCashbackAnnualSvg = bDCCategoryCashback * months;
  const bDCTotalSmartBuyCashbackAnnualSvg = bDCTotalSmartBuyCashback * months;
  const bDCTotalAutoPayDcCashbackAnnualSvg = bDCTotalAutoPayDcCashback * months;
  const totalBDCAnnualSvg = bDCTotalCashback * months;


  const cashbackValues = [
    {spends:bDCTaxPaymentAmt,id:"taxPaymentCashBack"},
    {spends:bDCTelUtilityAmt,id:"telUtilitiesCashback"},
    {spends:bDCGroceriesAmt,id:"groceriesCashback"},    
    {spends:bDCRestaurantAmt,id:"restaurantsCashback"},    
    {spends:bDCEntertainmentAmt,id:"apEntertainmentCashback"} 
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

  document.getElementById("bDCTotalMSpends").innerHTML = bDCTotal.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("bDCCategoryCashback").innerHTML = bDCCategoryCashbackAnnualSvg.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("bDCTotalSmartBuyCashback").innerHTML =bDCTotalSmartBuyCashbackAnnualSvg.toLocaleString("en-IN", { maximumFractionDigits:0 }).replace(/\.0+$/, "");
  document.getElementById("bDCTotalAutoPayDcCashback").innerHTML =bDCTotalAutoPayDcCashbackAnnualSvg.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("totalBDCAnnualSvg").innerHTML = totalBDCAnnualSvg.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");

  // validateInputsAndToggleError();
  hideErrorMessage();
}


function resetValues() {
  const businessDCValues = [
    "#bDCTaxPayment-Amt",
    "#bDCTelUtility-Amt",
    "#bDCGroceries-Amt",
    "#bDCRestaurant-Amt",
    "#bDCPaySmart-Amt",
    "#bDCAutopayDCard-Amt",
    "#bDCEntertainment-Amt",
  ]

  resetValuesMin(".cc_range_wrap", businessDCValues);
  initializeSliders(".cc_range_wrap", businessDCValues, debitCardBusinessGetValues);

  debitCardBusinessGetValues();  // Recalculate with reset values
  document.getElementById('saving-calc-section').style.display = 'none';
  document.getElementById('annualBenefits').style.display = 'none';
  document.getElementById('thirdClm').style.display = 'none';
}

document.getElementById("bDCResetBtn").addEventListener("click", resetValues);


if (document.querySelector('.calculatorsWrapper.businessDCard .calcTabs')?.dataset.calclazy == 'false') {
  window.addEventListener("scroll", scrollEventForCalc);
} 
else {
  
  // Initialize specific functionalities
  handleInputFocusBlur(".cc_wraper .inner_form_wrap input",debitCardBusinessGetValues
  );
  
  initializeSliders(
    ".cc_range_wrap",
    [
      "#bDCTaxPayment-Amt",
      "#bDCTelUtility-Amt",
      "#bDCGroceries-Amt",
      "#bDCRestaurant-Amt",
      "#bDCEntertainment-Amt",
      "#bDCPaySmart-Amt",
      "#bDCAutopayDCard-Amt",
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
      // Select all inputs inside .businessDCard .cc_range_wrap .input_wrap
      const inputs = document.querySelectorAll(
        ".businessDCard .cc_range_wrap .input_wrap input"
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
        // errorMessage.style.display = "none";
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
    parseFloat(document.getElementById("bDCTaxPayment-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("bDCTelUtility-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("bDCGroceries-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("bDCRestaurant-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("bDCEntertainment-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("bDCPaySmart-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("bDCAutopayDCard-Amt").value.replace(/,/g, "")),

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
  const gifs = document.querySelectorAll('.one-time-gif');
  gifs.forEach(gif => {
    let originalSrc = gif.getAttribute('data-src'); // Store original src

    if (!originalSrc) {
      originalSrc = gif.getAttribute('src');
      gif.setAttribute('data-src', originalSrc);
    }

    // Force reload GIF by appending a timestamp
    gif.setAttribute('src', `${originalSrc}?t=${new Date().getTime()}`);

    gif.style.display = 'block';

    setTimeout(() => {
      gif.style.display = 'none';
      gif.setAttribute('src', ''); // Remove src to stop it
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
    document.getElementById("saving-detailed-section").style.display =
    "block";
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
// function validateInputsAndToggleError() {
//   const errorMessage = document.getElementById("errorMessageIfZero");
//   let showError = false;

//   document.querySelectorAll("input").forEach((input) => {
//     const value = input.value.trim();

//     if (value === "" || parseFloat(value) <= 0) {
//       showError = true;
//     }
//   });

//   // if (showError) {
//   //   if (errorMessage) {
//   //     errorMessage.textContent = "Field can't be empty and must be more than zero";
//   //     errorMessage.style.display = "block";
//   //   }
//   // } else {
//   //   if (errorMessage) {
//   //     errorMessage.style.display = "none";
//   //   }
//   // }
// }

// document.querySelectorAll("input").forEach((input) => {
//   input.addEventListener("input", validateInputsAndToggleError);
// });

// document.querySelectorAll('input[type="range"]').forEach((slider) => {
//   slider.addEventListener("input", validateInputsAndToggleError);
// });


function scrollEventForCalc() {
  // Initialize specific functionalities
  handleInputFocusBlur(".cc_wraper .inner_form_wrap input", debitCardBusinessGetValues
  );

  initializeSliders(
    ".cc_range_wrap",
    [
      "#bDCTaxPayment-Amt",
      "#bDCTelUtility-Amt",
      "#bDCGroceries-Amt",
      "#bDCRestaurant-Amt",
      "#bDCEntertainment-Amt",
      "#bDCPaySmart-Amt",
      "#bDCAutopayDCard-Amt",
    ],
    debitCardBusinessGetValues
  );

  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  debitCardBusinessGetValues();

  window.removeEventListener("scroll", scrollEventForCalc);
}
}