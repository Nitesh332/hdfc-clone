import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs,resetValuesMin } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
if(document.querySelector(".calculatorsWrapper")?.classList.contains("irctcCalc")){
function irctcGetValues() {
  const months = 12;
  let irctcSmartBuy =
    parseFloat(
      document.getElementById("irctc-Smartbuy").value.replace(/,/g, "")
    ) || 0;

  let irctcFuelSpends =
    parseFloat(
      document.getElementById("irctc-fuelSpend-Amt").value.replace(/,/g, "")
    ) || 0;
  let irctcOtherSpends =
    parseFloat(
      document.getElementById("irctcOtherSpend-Amt").value.replace(/,/g, "")
    ) || 0;

  const expenses = [irctcSmartBuy, irctcFuelSpends, irctcOtherSpends];

  const total = expenses.reduce((acc, curr) => acc + curr, 0);

  let totalSpends = irctcSmartBuy + irctcFuelSpends + irctcOtherSpends;

  let irctc_reward_5pct =
    document.getElementById("irctc_5pct").getAttribute("data-reward-percent") /
    100;

  let irctc_reward_1pct =
    document.getElementById("irctc_1pct").getAttribute("data-reward-percent") /
    100;

  let otherCategorySpendValue =
    document
      .getElementById("irctcBenifit")
      .getAttribute("other-category-spend") / 100;

  let fuelSpendDataRewardValue =
    document
      .getElementById("irctcBenifit")
      .getAttribute("fuel-spend-dataReward-value") / 100;

  const datamaxRewardAmount = Number(
    document.getElementById("irctcBenifit").getAttribute("data-maxRewardAmount")
  );

  const maxRewardAmount = datamaxRewardAmount;
  const monthlyRewardPoints = Math.min(
    irctcSmartBuy * irctc_reward_5pct,
    maxRewardAmount
  );
  const irctc_5pctAnnualSavings = monthlyRewardPoints * months;

  const monthlyRewardforonepercent = Math.min(
    irctcSmartBuy * irctc_reward_1pct,
    maxRewardAmount
  );

  const annualSavingsforonepercent = monthlyRewardforonepercent * months;

  const hdfcSmartBuyValue1 =
    Number(
      document
        .getElementById("irctcBenifit")
        .getAttribute("data-hdfcSmartBuy-value1")
    ) / 100;
  const hdfcSmartBuyValue2 = Number(
    document
      .getElementById("irctcBenifit")
      .getAttribute("data-hdfcSmartBuy-value2")
  );

  const hdfcSmartBuy =
    Math.min(irctcSmartBuy * hdfcSmartBuyValue1, hdfcSmartBuyValue2) * months;

  const annualsavingOnotherCategory =
    irctcOtherSpends * otherCategorySpendValue * months;

  const maxfuelrewasValue = Number(
    document.getElementById("irctcBenifit").getAttribute("data-maxfuelrewas")
  );
  const maxfuelrewas = maxfuelrewasValue;
  let monthlyRewardforFuel =
    Math.min(irctcFuelSpends * fuelSpendDataRewardValue, maxfuelrewas) * months;

  const totalMilestonebeniftsValue1 = Number(
    document
      .getElementById("irctcBenifit")
      .getAttribute("data-totalMilestonebeniftsValue1")
  );
  const totalMilestonebeniftsValue2 = Number(
    document
      .getElementById("irctcBenifit")
      .getAttribute("data-totalMilestonebeniftsValue2")
  );
  const totalMilestonebeniftsValue3 = Number(
    document
      .getElementById("irctcBenifit")
      .getAttribute("data-totalMilestonebeniftsValue3")
  );

  const totalMilestonebenifts =
    total * totalMilestonebeniftsValue1 >= totalMilestonebeniftsValue2
      ? totalMilestonebeniftsValue3
      : 0;

  const welcomeVoucher = Number(
    document.getElementById("irctcBenifit").getAttribute("data-welcomeVoucher")
  );
  // Travel Benefit
  const travelVoucher = Number(
    document.getElementById("irctcBenifit").getAttribute("data-travelVoucher")
  );

  const annualFeeWaiverValue1 = Number(
    document
      .getElementById("irctcBenifit")
      .getAttribute("data-annualFeeWaiverValue1")
  );
  const annualFeeWaiverValue2 = Number(
    document
      .getElementById("irctcBenifit")
      .getAttribute("data-annualFeeWaiverValue2")
  );

  const annualFeeWaiver =
    total * months >= annualFeeWaiverValue1 ? annualFeeWaiverValue2 : 0;

  document.getElementById("irctc_5pct").innerHTML = irctc_5pctAnnualSavings
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("irctc_1pct").innerHTML = annualSavingsforonepercent
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("hdfcSmartBuy").innerHTML = hdfcSmartBuy
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("monthlyRewardforFuel").innerHTML =
    monthlyRewardforFuel
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
  document.getElementById("annualsavingOnotherCategory").innerHTML =
    annualsavingOnotherCategory
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
  document.getElementById("totalMilestonebenifts").innerHTML =
    totalMilestonebenifts
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
  document.getElementById("welcomeVoucher").innerHTML = welcomeVoucher
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("travelVoucher").innerHTML = travelVoucher
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("annualFeeWaiver").innerHTML = annualFeeWaiver
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");

  ////

  document.getElementById("irctcResult").innerHTML = total
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");

  const annuallySavings =
    irctc_5pctAnnualSavings +
    annualSavingsforonepercent +
    hdfcSmartBuy +
    annualsavingOnotherCategory +
    monthlyRewardforFuel +
    totalMilestonebenifts +
    welcomeVoucher +
    travelVoucher +
    annualFeeWaiver;

  document.getElementById("irctcAnnualBenifit").innerHTML = annuallySavings
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");


  hideErrorMessage();
}

function resetValues() {

  const irctcInputIds = ["#irctc-Smartbuy", "#irctc-fuelSpend-Amt", "#irctcOtherSpend-Amt"];
  resetValuesMin(".cc_range_wrap", irctcInputIds);

  initializeSliders(
    ".cc_range_wrap",
    irctcInputIds,
    irctcGetValues
  );

  irctcGetValues(); // Recalculate with reset values
  document.getElementById("saving-calc-section").style.display = "none";
  document.getElementById("anuallSaving").style.display = "none";
  document.getElementById("thirdClm").style.display = "none";
}

document
  .getElementById("resetBtn")
  .addEventListener("click", resetValues);

  if (document.querySelector('.calculatorsWrapper.irctcCalc .calcTabs')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } 
  else{
    // Initialize specific functionalities
    handleInputFocusBlur(".cc_wraper .inner_form_wrap input", irctcGetValues);
    
    initializeSliders(
      ".cc_range_wrap",
      ["#irctc-Smartbuy", "#irctc-fuelSpend-Amt", "#irctcOtherSpend-Amt"],
      irctcGetValues
    );
    
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");
    
    // Initial values
    irctcGetValues();
  }


//onclick events
if (window.innerWidth > 991) {
  document
    .getElementById("calculate-savings")
    .addEventListener("click", function () {
      // Select all inputs inside .irctcCalc .cc_range_wrap .input_wrap
      const inputs = document.querySelectorAll(
        ".irctcCalc .cc_range_wrap .input_wrap input"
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
        //   errorMessage.style.display = "none";
        // }, 5000);
      } else {
        document.getElementById("total-mSpend-section").style.display = "none";
        document.getElementById("secndClm").style.display = "none";
        document.getElementById("saving-calc-section").style.display = "block";
        document.getElementById("anuallSaving").style.display = "inline-flex";
        // errorMessage.style.display = "none";
      }
    });

  document
    .getElementById("detailed-summary")
    .addEventListener("click", function () {
      document.getElementById("saving-calc-section").style.display = "none";
      document.getElementById("anuallSaving").style.display = "none";
      document.getElementById("secndClm").style.display = "none";
      document.getElementById("thirdClm").style.display = "block";
      document.getElementById("saving-detailed-section").style.display = "block";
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
      document.getElementById("irctc-Smartbuy").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("irctc-fuelSpend-Amt").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("irctcOtherSpend-Amt").value.replace(/,/g, "")
    ),
  ];
  const allZero = expenses.every((val) => val === 0);
  if (allZero === true) {
    errorMessageIfZero.style.display = "block";
    // errorMessageIfZero.textContent = "Please update your expenses";
    // setTimeout(() => (errorMessageIfZero.style.display = "none"), 3000);
    return;
  } else {
    errorMessageIfZero.style.display = "none";
  }

  const headerHeight = getHeaderHeight();

  if (isMobile) {
    // For mobile screens
    savingCalcSection.classList.add("active");
    // savingCalcSection.style.maxHeight = "100%"; // Adjust maxHeight for animation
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
    // savingCalcSection.style.maxHeight = savingCalcSection.scrollHeight + "px"; // Adjust maxHeight for animation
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
    savingDetailedSectionMain.style.display = "block";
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
    // savingDetailedSection.style.maxHeight =
    //   savingDetailedSection.scrollHeight + "px"; // Adjust maxHeight for animation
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

// // Example: Call hideErrorMessage manually if irctcGetValues modifies UI
// function irctcGetValues() {
//   // Existing logic here

//   // Hide the error message
//   hideErrorMessage();
// }


function scrollEventForCalc(){
  handleInputFocusBlur(".cc_wraper .inner_form_wrap input", irctcGetValues);
    
    initializeSliders(
      ".cc_range_wrap",
      ["#irctc-Smartbuy", "#irctc-fuelSpend-Amt", "#irctcOtherSpend-Amt"],
      irctcGetValues
    );
    
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");
    
    // Initial values
    irctcGetValues();
    window.removeEventListener("scroll", scrollEventForCalc);
}
}