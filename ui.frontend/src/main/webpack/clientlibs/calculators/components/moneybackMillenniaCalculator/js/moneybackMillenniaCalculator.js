import {
  calculateEMI,
  handleInputFocusBlur,
  initializeSliders,
  validateNumericDotInputs,
  validateNumericInputs,
  restrictInputRange,
  resetValuesMin,
} from "../../../js/calculatorsCommonScript";

if(document.querySelector(".calculatorsWrapper")?.classList.contains("millenniaCalc")){
// Define specific getValues function
function MillenniaGetValues() {
  // [
  // "millenniaShopping-Amt",
  // "millenniaEntertainmentTravel-Amt",
  // "millenniaGroceries-Amt",
  // "millenniaDining-Amt",
  // "millenniaFuel-Amt",
  // "millenniaotherSpends-Amt"
  // ]
  //  function parseInputValue(inputId) {
  //   var inputValue = document.getElementById(inputId).value.trim();
  //   return inputValue !== "" ? parseInt(inputValue) : 0;
  // }
  let millenniaShopping =
    parseFloat(
      document.getElementById("millenniaShopping-Amt").value.replace(/,/g, "")
    ) || 0;
  let millenniaEntertainmentTravel =
    parseFloat(
      document
        .getElementById("millenniaEntertainmentTravel-Amt")
        .value.replace(/,/g, "")
    ) || 0;
  let millenniaGroceries =
    parseFloat(
      document.getElementById("millenniaGroceries-Amt").value.replace(/,/g, "")
    ) || 0;
  let millenniaDining =
    parseFloat(
      document.getElementById("millenniaDining-Amt").value.replace(/,/g, "")
    ) || 0;
  let millenniaFuel =
    parseFloat(
      document.getElementById("millenniaFuel-Amt").value.replace(/,/g, "")
    ) || 0;
  let millenniaotherSpends =
    parseFloat(
      document
        .getElementById("millenniaotherSpends-Amt")
        .value.replace(/,/g, "")
    ) || 0;

  const millenniaTotal =
    millenniaShopping +
    millenniaEntertainmentTravel +
    millenniaGroceries +
    millenniaDining +
    millenniaFuel +
    millenniaotherSpends;

  var groceriesRewardPoints =
    document
      .getElementById("millenniaGroceries-Amt")
      .getAttribute("data-reward-points") / 100;
  var groceriesRewardSpend = parseInt(
    document
      .getElementById("millenniaGroceries-Amt")
      .getAttribute("data-reward-spend")
  );

  var diningRewardPoints =
    document
      .getElementById("millenniaDining-Amt")
      .getAttribute("data-reward-points") / 100;

  var diningRewardSpend = parseInt(
    document
      .getElementById("millenniaDining-Amt")
      .getAttribute("data-reward-spend")
  );

  var fuelRewardPoints =
    parseInt(
      document
        .getElementById("millenniaFuel-Amt")
        .getAttribute("data-reward-points")
    ) / 100;

  var fuelRewardSpend = parseInt(
    document
      .getElementById("millenniaFuel-Amt")
      .getAttribute("data-reward-spend")
  );
  var otherRewardPoints =
    document
      .getElementById("millenniaotherSpends-Amt")
      .getAttribute("data-reward-points") / 100;

  var otherRewardSpend = parseInt(
    document
      .getElementById("millenniaotherSpends-Amt")
      .getAttribute("data-reward-spend")
  );

  var shoppingRewardPoints =
    document
      .getElementById("millenniaShopping-Amt")
      .getAttribute("data-reward-points") / 100;

  var travelRewardPoints =
    document
      .getElementById("millenniaEntertainmentTravel-Amt")
      .getAttribute("data-reward-points") / 100;

  var travelRewardSpend = parseInt(
    document
      .getElementById("millenniaEntertainmentTravel-Amt")
      .getAttribute("data-reward-spend")
  );

  var months = 12;

  // Per catagory Cashback

  // const shoppingCashbackValue1 = Number(
  //   document
  //     .getElementById("millenniaBenifit")
  //     .getAttribute("data-shoppingMonthlyCashback-value")
  // );
  // const shoppingCashbackValue2 = Number(
  //   document
  //     .getElementById("millenniaBenifit")
  //     .getAttribute("data-shoppingMonthlyCashback-value2")
  // );
  // const shoppingCashbackValue3 = Number(
  //   document
  //     .getElementById("millenniaBenifit")
  //     .getAttribute("data-shoppingMonthlyCashback-value3")
  // );

  // Shopping

  const shoppingMonthlyValue1 = Number(
    document
      .getElementById("millenniaBenifit")
      .getAttribute("data-shoppingMonthlyCashback-value1")
  );

  const shoppingMonthlyValue2 = Number(
    document
      .getElementById("millenniaBenifit")
      .getAttribute("data-shoppingMonthlyCashback-value2")
  );
  const shoppingMonthlyValue3 = Number(
    document
      .getElementById("millenniaBenifit")
      .getAttribute("data-shoppingMonthlyCashback-value3")
  );

  var shoppingMonthlyCashback =
    millenniaShopping > shoppingMonthlyValue1
      ? millenniaShopping * shoppingRewardPoints > shoppingMonthlyValue2
        ? shoppingMonthlyValue3
        : millenniaShopping * shoppingRewardPoints
      : 0;

  // Entertainment & Travel

  const travelMonthlyValue1 = Number(
    document
      .getElementById("millenniaBenifit")
      .getAttribute("data-travelMonthlyCashback-value1")
  );

  var travelMonthlyCashback =
    millenniaEntertainmentTravel >= travelMonthlyValue1 &&
    (millenniaShopping + millenniaEntertainmentTravel) * travelRewardPoints >=
      travelRewardSpend
      ? travelRewardSpend - shoppingMonthlyCashback
      : millenniaEntertainmentTravel >= travelMonthlyValue1
      ? millenniaEntertainmentTravel * travelRewardPoints
      : 0;

  // Groceries

  const groceriesMonthlyValue1 = Number(
    document
      .getElementById("millenniaBenifit")
      .getAttribute("data-groceriesMonthlyCashback-value1")
  );
  var groceriesMonthlyCashback =
    millenniaGroceries >= groceriesMonthlyValue1 &&
    (millenniaShopping + millenniaEntertainmentTravel + millenniaGroceries) *
      groceriesRewardPoints >=
      groceriesRewardSpend
      ? groceriesRewardSpend - shoppingMonthlyCashback - travelMonthlyCashback
      : millenniaGroceries >= groceriesMonthlyValue1
      ? millenniaGroceries * groceriesRewardPoints
      : 0;

  // Dining
  var diningMonthlyCashback =
    millenniaDining * diningRewardPoints > diningRewardSpend
      ? diningRewardSpend
      : millenniaDining * diningRewardPoints;

  var fuelMonthlyCashback =
    millenniaFuel * fuelRewardPoints > fuelRewardSpend
      ? fuelRewardSpend
      : millenniaFuel * fuelRewardPoints;

  // const fuelValue1 = Number(
  //   document.getElementById("millenniaBenifit").getAttribute("data-fuel-value1")
  // );
  // const fuelValue2 = Number(
  //   document.getElementById("millenniaBenifit").getAttribute("data-fuel-value2")
  // );
  // var fuelMonthlyCashback;

  // if (millenniaFuel >= fuelValue1 && millenniaFuel <= fuelValue2) {
  //   if (millenniaFuel * fuelRewardPoints > fuelRewardSpend) {
  //     fuelMonthlyCashback = fuelRewardSpend;
  //   } else {
  //     fuelMonthlyCashback = millenniaFuel * fuelRewardPoints;
  //   }
  // } else {
  //   fuelMonthlyCashback = 0;
  // }

  // Other Spends

  const otherMonthlyValue1 = Number(
    document
      .getElementById("millenniaBenifit")
      .getAttribute("data-otherMonthlyCashback-value1")
  );
  var otherMonthlyCashback =
    millenniaotherSpends >= otherMonthlyValue1 &&
    millenniaotherSpends * otherRewardPoints >= otherRewardSpend
      ? otherRewardSpend
      : millenniaotherSpends >= otherMonthlyValue1
      ? millenniaotherSpends * otherRewardPoints
      : 0;

  var shoppingYearlySpend = millenniaShopping * months;
  var travelYearlySpend = millenniaEntertainmentTravel * months;
  var groceriesYearlySpend = millenniaGroceries * months;
  var diningYearlySpend = millenniaDining * months;
  var fuelYearlySpend = millenniaFuel * months;
  var otherYearlySpend = millenniaotherSpends * months;

  var shoppingYearlyCashback = shoppingMonthlyCashback * months;
  var diningYearlyCashback = diningMonthlyCashback * months;
  var groceriesYearlyCashback = groceriesMonthlyCashback * months;
  var travelYearlyCashback = travelMonthlyCashback * months;
  var otherYearlyCashback = otherMonthlyCashback * months;
  var fuelYearlyCashback = fuelMonthlyCashback * months;

  var totalyearlySpends =
    groceriesYearlySpend +
    diningYearlySpend +
    fuelYearlySpend +
    otherYearlySpend +
    shoppingYearlySpend +
    travelYearlySpend;

  var totalyearlyCashback =
    shoppingYearlyCashback +
    diningYearlyCashback +
    groceriesYearlyCashback +
    travelYearlyCashback +
    otherYearlyCashback +
    fuelYearlyCashback;

  const additionalBenifitValue1 = Number(
    document
      .getElementById("millenniaBenifit")
      .getAttribute("data-additionalBenifit-value1")
  );

  const additionalBenifitValue2 = Number(
    document
      .getElementById("millenniaBenifit")
      .getAttribute("data-additionalBenifit-value2")
  );

  const additionalBenifitValue3 = Number(
    document
      .getElementById("millenniaBenifit")
      .getAttribute("data-additionalBenifit-value3")
  );

  var additionalBenefits =
    totalyearlySpends / additionalBenifitValue1 >= additionalBenifitValue2
      ? additionalBenifitValue3
      : 0;

  var totalSaving = totalyearlyCashback + additionalBenefits;
  document.getElementById("millenniaResult").innerHTML = millenniaTotal
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("total-savings").innerHTML = totalSaving
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("shoppingBenefits").innerHTML = shoppingYearlyCashback
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("entertainmentTravelBenefits").innerHTML =
    travelYearlyCashback
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
  document.getElementById("groceryBenefits").innerHTML = groceriesYearlyCashback
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("diningBenefits").innerHTML = diningYearlyCashback
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("fuelBenefits").innerHTML = fuelYearlyCashback
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("otherSpendsBenefits").innerHTML = otherYearlyCashback
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");

  hideErrorMessage();
}

function resetValuesToZero() {
  const inputIds = [
    "#millenniaShopping-Amt",
    "#millenniaEntertainmentTravel-Amt",
    "#millenniaGroceries-Amt",
    "#millenniaDining-Amt",
    "#millenniaFuel-Amt",
    "#millenniaotherSpends-Amt",
  ];

  resetValuesMin(".cc_range_wrap", inputIds);
  initializeSliders(
    ".cc_range_wrap",
    [
      "#millenniaShopping-Amt",
      "#millenniaEntertainmentTravel-Amt",
      "#millenniaGroceries-Amt",
      "#millenniaDining-Amt",
      "#millenniaFuel-Amt",
      "#millenniaotherSpends-Amt",
    ],
    MillenniaGetValues
  );

  MillenniaGetValues(); // Recalculate with reset values
  document.getElementById("saving-calc-section").style.display = "none";
  document.getElementById("anuallSaving").style.display = "none";
  document.getElementById("thirdClm").style.display = "none";
}

document
  .getElementById("resetBtn")
  ?.addEventListener("click", resetValuesToZero);

//   debugger


   
if (document.querySelector('.calculatorsWrapper.millenniaCalc  .calcTabs')?.dataset.calclazy == 'false') {
  window.addEventListener("scroll", scrollEventForCalc);
}
else {
  // Initialize specific functionalities
  handleInputFocusBlur(".cc_wraper .inner_form_wrap input", MillenniaGetValues);
  
  initializeSliders(
    ".cc_range_wrap",
    [
      "#millenniaShopping-Amt",
      "#millenniaEntertainmentTravel-Amt",
      "#millenniaGroceries-Amt",
      "#millenniaDining-Amt",
      "#millenniaFuel-Amt",
      "#millenniaotherSpends-Amt",
    ],
    MillenniaGetValues
  );
  
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");
  
  // Initial values
  MillenniaGetValues();

}


//onclick events
if (window.innerWidth > 991) {
  document
    .getElementById("calculate-savings")
    .addEventListener("click", function () {
      // Select all inputs inside .cc_range_wrap .input_wrap
      const inputs = document.querySelectorAll(
        ".millenniaCalc .cc_range_wrap .input_wrap input"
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
      document.getElementById("millenniaShopping-Amt").value.replace(/,/g, "")
    ),
    parseFloat(
      document
        .getElementById("millenniaEntertainmentTravel-Amt")
        .value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("millenniaGroceries-Amt").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("millenniaDining-Amt").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("millenniaFuel-Amt").value.replace(/,/g, "")
    ),
    parseFloat(
      document
        .getElementById("millenniaotherSpends-Amt")
        .value.replace(/,/g, "")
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

function hideErrorMessage() {
  const errorMessage = document.getElementById("errorMessageIfZero");
  if (errorMessage) {
    errorMessage.style.display = "none";
  }
}

// Attach event listeners to all input elements, including text inputs and range sliders
document.querySelectorAll("input").forEach((input) => {
  input.addEventListener("input", hideErrorMessage); // For text inputs
});

document.querySelectorAll('input[type="range"]').forEach((slider) => {
  slider.addEventListener("input", hideErrorMessage); // For sliders
});


function scrollEventForCalc(){
  // Initialize specific functionalities
handleInputFocusBlur(".cc_wraper .inner_form_wrap input", MillenniaGetValues);

initializeSliders(
  ".cc_range_wrap",
  [
    "#millenniaShopping-Amt",
    "#millenniaEntertainmentTravel-Amt",
    "#millenniaGroceries-Amt",
    "#millenniaDining-Amt",
    "#millenniaFuel-Amt",
    "#millenniaotherSpends-Amt",
  ],
  MillenniaGetValues
);

validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");

// Initial values
MillenniaGetValues();

window.removeEventListener("scroll", scrollEventForCalc);
}
}