
/* eslint-disable max-len */
import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, resetValuesMin } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
if(document.querySelector(".calculatorsWrapper")?.classList.contains("bizGrowCalc")){
function bizGrowGetValues() {
  const months = 12;
  let dmartGrocerySpends = parseFloat(document.getElementById("dmartGrocery-spends").value.replace(/,/g, "")) || 0;
  let payzappSmartPaySpends = parseFloat(document.getElementById("payzapp-smartpay-spends").value.replace(/,/g, "")) || 0;
  let eportalIncometaxSpends = parseFloat(document.getElementById("eportal-incometax-spends").value.replace(/,/g, "")) || 0;
  let gstSpends = parseFloat(document.getElementById("gst-spends").value.replace(/,/g, "")) || 0;
  let flightHotelSpends = parseFloat(document.getElementById("flight-hotel-spends").value.replace(/,/g, "")) || 0;
  let businessToolsSpends = parseFloat(document.getElementById("businesstools-spends").value.replace(/,/g, "")) || 0;
  let businessTaxSpends = parseFloat(document.getElementById("businessTax-spends").value.replace(/,/g, "")) || 0;

  const totalmonthlyBusinessSpend = dmartGrocerySpends + payzappSmartPaySpends + eportalIncometaxSpends + gstSpends + flightHotelSpends + businessToolsSpends + businessTaxSpends;


  let swiggyDineoutSpends = parseFloat(document.getElementById("swiggy-dineout-spends").value.replace(/,/g, "")) || 0;
  let fuelSurchargeSpends = parseFloat(document.getElementById("fuel-surcharge-spends").value.replace(/,/g, "")) || 0;
  let otherSpends = parseFloat(document.getElementById("other-spends").value.replace(/,/g, "")) || 0;

  // attributes

  const milestonespends = Number(document.getElementById("milestone-spends").getAttribute("data-milestone-spends-value"));
  const smartBuyPayZapYearlySavings = Number(document.getElementById("formula-div").getAttribute("data-Smartbuy-payzapp-value"));
  const smartBuyYearlySavings = Number(document.getElementById("formula-div").getAttribute("data-smartpay-value"));
  // const feeWaiverYearlySavings = Number(document.getElementById("fee-waiver").getAttribute("data-fee-waiver-value"));
  const feeWaiverSpends = Number(document.getElementById("fee-waiver-spends").getAttribute("data-fee-waiver-spends-value"));


  const totalMonthlySpends = totalmonthlyBusinessSpend + swiggyDineoutSpends + fuelSurchargeSpends + otherSpends;


  const resultValue = Number(document.getElementById("resultvalue").getAttribute("data-result-Value1"));


  let result = totalMonthlySpends * months >= feeWaiverSpends ? resultValue : 0;
  document
    .getElementById("formula-div")
    .setAttribute("data-fee-waiver-value", result);
  const feeWaiverYearlySavings = Number(document.getElementById("formula-div").getAttribute("data-fee-waiver-value")
  );


  var monthlyCashPointsOnBusinessSpends = 0;

  const businessValue1 = Number(document.getElementById("totalbusiness-reward-points").getAttribute("data-BusinessValue1"));
  const businessValue2 = Number(document.getElementById("totalbusiness-reward-points").getAttribute("data-BusinessValue2"));
  const businessValue3 = Number(document.getElementById("totalbusiness-reward-points").getAttribute("data-BusinessValue3"));
  const businessValue4 = Number(document.getElementById("totalbusiness-reward-points").getAttribute("data-BusinessValue4"));
  const businessValue5 = Number(document.getElementById("totalbusiness-reward-points").getAttribute("data-BusinessValue5"));


  if (totalMonthlySpends > businessValue1) {
    if (totalmonthlyBusinessSpend > businessValue2) {
      // If business spend is greater than 11250
      monthlyCashPointsOnBusinessSpends =
        ((totalmonthlyBusinessSpend - businessValue2) * businessValue3 / businessValue4) + (businessValue2 * businessValue5 / businessValue4);
    } else {
      // If business spend is less than or equal to 11250
      monthlyCashPointsOnBusinessSpends = totalmonthlyBusinessSpend * businessValue5 / businessValue4;
    }
  } else if (totalMonthlySpends <= businessValue1) {
    monthlyCashPointsOnBusinessSpends = totalmonthlyBusinessSpend * businessValue3 / businessValue4;
  } else {
    monthlyCashPointsOnBusinessSpends = 0; // Default case
  }


  const swiggyDineoutCashbackValue1 = Number(document.getElementById("swiggy-dineout-reward-points").getAttribute('data-SwiggyReward-Value1'))
  const swiggyDineoutCashbackValue2 = Number(document.getElementById("swiggy-dineout-reward-points").getAttribute('data-SwiggyReward-Value2'))
  let swiggyDineoutCashPoints = swiggyDineoutSpends * swiggyDineoutCashbackValue1 / swiggyDineoutCashbackValue2;

  const otherSpendValue1 = Number(document.getElementById('other-reward-points').getAttribute('data-OtherReward-Value1'));
  const otherSpendValue2 = Number(document.getElementById('other-reward-points').getAttribute('data-OtherReward-Value2'));

  let otherSpendsCashPoints = otherSpends * otherSpendValue1 / otherSpendValue2;


  const totalCashPoints = monthlyCashPointsOnBusinessSpends + swiggyDineoutCashPoints + otherSpendsCashPoints;

  const totalCashPointsSumValue1 = Number(document.getElementById('totalCashPointsSumValue1').getAttribute('data-TotalReward-Value1'));
  // console.log(totalCashPointsSumValue1)
  const totalCashPointsSum = totalCashPoints > totalCashPointsSumValue1 ? totalCashPointsSumValue1 : totalCashPoints



  const datamilestonevalue1 = Number(document.getElementById('milestone-reward-points').getAttribute('data-milestone-value1'));
  const datamilestonevalue2 = Number(document.getElementById('milestone-reward-points').getAttribute('data-milestone-value2'));
  const datamilestonevalue3 = Number(document.getElementById('milestone-reward-points').getAttribute('data-milestone-value3'));
  const datamilestonevalue4 = Number(document.getElementById('milestone-reward-points').getAttribute('data-milestone-value4'));
  const datamilestonevalue5 = Number(document.getElementById('milestone-reward-points').getAttribute('data-milestone-value5'));
  const datamilestonevalue6 = Number(document.getElementById('milestone-reward-points').getAttribute('data-milestone-value6'));
  const datamilestonevalue7 = Number(document.getElementById('milestone-reward-points').getAttribute('data-milestone-value7'));
  const datamilestonevalue8 = Number(document.getElementById('milestone-reward-points').getAttribute('data-milestone-value8'));

  let milestoneCashPoints =
    totalMonthlySpends * months >= datamilestonevalue1 ? datamilestonevalue2 :
      totalMonthlySpends * months >= datamilestonevalue3 ? datamilestonevalue4 :
        totalMonthlySpends * months >= datamilestonevalue5 ? datamilestonevalue6 :
          totalMonthlySpends * months >= datamilestonevalue7 ? datamilestonevalue8 : 0;

  // cashBack section
  let swiggyDineoutCashback = 0;
  const swiggyDineoutValue1 = Number(document.getElementById("swiggy-dineout-monthly-Cashback-points").getAttribute('swiggyCashbackValue1'));
  const swiggyDineoutValue2 = Number(document.getElementById("swiggy-dineout-monthly-Cashback-points").getAttribute('swiggyCashbackValue2'));
  const swiggyDineoutValue3 = Number(document.getElementById("swiggy-dineout-monthly-Cashback-points").getAttribute('swiggyCashbackValue3'));
  const swiggyDineoutValue4 = Number(document.getElementById("swiggy-dineout-monthly-Cashback-points").getAttribute('swiggyCashbackValue4')) / 100;


  if (swiggyDineoutSpends >= swiggyDineoutValue1) {
    if (swiggyDineoutSpends > swiggyDineoutValue2) {
      swiggyDineoutCashback = swiggyDineoutValue3; // Flat cashback for spends greater than 4000
    } else {
      swiggyDineoutCashback = swiggyDineoutSpends * swiggyDineoutValue4; // 5% cashback for spends between 2500 and 4000
    }
  } else {
    swiggyDineoutCashback = 0; // No cashback for spends below 2500
  }


  const fuelSurchargeValue1 = Number(document.getElementById("fuel-surcharge-monthly-Cashback-points").getAttribute('data-fuel-cashbackValue1')) / 100;
  const fuelSurchargeValue2 = Number(document.getElementById("fuel-surcharge-monthly-Cashback-points").getAttribute('data-fuel-cashbackValue2'));

  let fuelSurchargeCashback = Math.min(fuelSurchargeValue1 * fuelSurchargeSpends, fuelSurchargeValue2);


  const totalCashbackPoints = swiggyDineoutCashback + fuelSurchargeCashback;


  const totalMonthlyCashbackDiscount = monthlyCashPointsOnBusinessSpends + swiggyDineoutCashPoints + otherSpendsCashPoints;


  // redemption section
  const totalRedimptionValue1 = Number(document.getElementById("total-redemption").getAttribute('data-TotalRedimption-Value1')) / 100;
  // let totalRedemptionPoints = totalCashPoints * totalRedimptionValue1;

  let totalRedemptionPoints = totalCashPointsSum * totalRedimptionValue1
  // console.log("Total Redemption Points:", totalRedemptionPoints);


  const milestoneRedemptionValue1 = Number(document.getElementById("milestone-redemption").getAttribute('data-milestone-Redimption-Value1')) / 100;
  let milestoneRedemptionPoints = milestoneCashPoints * milestoneRedemptionValue1;


  //redimption

  let totalMonthlybusinessSpendRedemption = monthlyCashPointsOnBusinessSpends * totalRedimptionValue1
  let swiggyDineoutRedemption = swiggyDineoutCashPoints * totalRedimptionValue1
  let otherSpendsRedemption = otherSpendsCashPoints * totalRedimptionValue1


  // console.log("Milestone Redemption Points:", milestoneRedemptionPoints);  


  let monthlyBusinessSavings = totalMonthlybusinessSpendRedemption
  let monthlySwiggyDineoutSavings = swiggyDineoutRedemption + swiggyDineoutCashback
  let fuelSurchargeSavings = fuelSurchargeCashback
  let otherSpendsSavings = otherSpendsRedemption

  let yearlyBusinessSavings = monthlyBusinessSavings * months
  let yearlySwiggyDineoutSavings = monthlySwiggyDineoutSavings * months
  let yearlyFuelSurchargeSavings = fuelSurchargeSavings * months
  let yearlyOtherSpendsSavings = otherSpendsSavings * months

  const totalMonthlySavings = totalRedemptionPoints + totalCashbackPoints


  const totalYearlySavings = totalMonthlySavings * months;
  // console.log(totalMonthlySavings,'totalMonthlySavings');

  const milestoneYearlySavings = milestoneRedemptionPoints


  const totalSpendsOnYearlySavings = totalYearlySavings + milestoneYearlySavings + smartBuyPayZapYearlySavings + smartBuyYearlySavings + feeWaiverYearlySavings


  const totalannuallySpends = totalMonthlySpends * months

  const totalYearlyPercent = (totalSpendsOnYearlySavings / totalannuallySpends) * 100;


  document.getElementById('swiggy-dineout-reward-points').innerHTML = swiggyDineoutCashPoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById('other-reward-points').innerHTML = otherSpendsCashPoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");

  document.getElementById('swiggy-dineout-monthly-Cashback-points').innerHTML = swiggyDineoutCashback.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById('fuel-surcharge-monthly-Cashback-points').innerHTML = fuelSurchargeCashback.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");

  document.getElementById('totalSpends').innerHTML = totalMonthlySpends.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");


  document.getElementById('milestone-spends').innerHTML = milestonespends.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById('milestone-reward-points').innerHTML = milestoneCashPoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById('milestone-redemption').innerHTML = milestoneRedemptionPoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById('milestone-yearly-savings').innerHTML = milestoneYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");


  document.getElementById('smartbuy-payzapp-benefits-yearly-savings').innerHTML = smartBuyPayZapYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById('smartpay-benefits-yearly-savings').innerHTML = smartBuyYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById('fee-waiver').innerHTML = feeWaiverYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById('fee-waiver-spends').innerHTML = feeWaiverSpends.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById('total-annualyearly-savings').innerHTML = totalSpendsOnYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");

  hideErrorMessage();
}

function resetValuesToZero() {
  const inputIds = [
    "dmartGrocery-spends",
    "payzapp-smartpay-spends",
    "eportal-incometax-spends",
    "gst-spends",
    "flight-hotel-spends",
    "businesstools-spends",
    "businessTax-spends",
    "swiggy-dineout-spends",
    "fuel-surcharge-spends",
    "other-spends",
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
      "#dmartGrocery-spends",
      "#payzapp-smartpay-spends",
      "#eportal-incometax-spends",
      "#gst-spends",
      "#flight-hotel-spends",
      "#businesstools-spends",
      "#businessTax-spends",
      "#swiggy-dineout-spends",
      "#fuel-surcharge-spends",
      "#other-spends",
    ],
    bizGrowGetValues
  );

  bizGrowGetValues(); // Recalculate with reset values
  document.getElementById("saving-calc-section").style.display = "none";
  document.getElementById("anuallSaving").style.display = "none";
  document.getElementById("thirdClm").style.display = "none";
}

document
  .getElementById("resetBtn")
  ?.addEventListener("click", resetValuesToZero);




if (document.querySelector('.box-container.calculatorsWrapper')?.classList.contains('bizGrowCalc')) {
  if (document.querySelector('.bizGrowCalc .calcTabs')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {
    // Initialize specific functionalities
    handleInputFocusBlur(
      ".cc_wraper .inner_form_wrap input",
      bizGrowGetValues
    );

    initializeSliders(
      ".cc_range_wrap",
      [
        "#dmartGrocery-spends",
        "#payzapp-smartpay-spends",
        "#eportal-incometax-spends",
        "#gst-spends",
        "#flight-hotel-spends",
        "#businesstools-spends",
        "#businessTax-spends",
        "#swiggy-dineout-spends",
        "#fuel-surcharge-spends",
        "#other-spends",
      ],
      bizGrowGetValues
    );

    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    bizGrowGetValues();
  }
}

//onclick events
if (window.innerWidth > 991) {
  document.getElementById('calculate-savings').addEventListener('click', function () {

    // Select all inputs inside .cc_range_wrap .input_wrap
    const inputs = document.querySelectorAll(".bizGrowCalc .cc_range_wrap .input_wrap input");
    let allZero = true;

    // Check if all inputs are zero
    inputs.forEach(input => {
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
    }
    else {
      document.getElementById('total-mSpend-section').style.display = 'none';
      document.getElementById('secndClm').style.display = 'none';
      document.getElementById('saving-calc-section').style.display = 'block';
      document.getElementById('anuallSaving').style.display = 'inline-flex';
    }
  });

  document.getElementById('detailed-summary').addEventListener('click', function () {
    document.getElementById('saving-calc-section').style.display = 'none';
    document.getElementById('anuallSaving').style.display = 'none';
    document.getElementById('secndClm').style.display = 'none';
    document.getElementById('thirdClm').style.display = 'block';
    document.getElementById('saving-detailed-section').style.display = 'block';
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
      document.getElementById("dmartGrocery-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("payzapp-smartpay-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("eportal-incometax-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("gst-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("flight-hotel-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("businesstools-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("businessTax-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("swiggy-dineout-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("fuel-surcharge-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("other-spends").value.replace(/,/g, "")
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
    anuallSaving.style.display = "inline-block";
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


// Attach event listeners to all input elements, including text inputs and range sliders
document.querySelectorAll("input").forEach((input) => {
  input.addEventListener("input", hideErrorMessage); // For text inputs
});

document.querySelectorAll('input[type="range"]').forEach((slider) => {
  slider.addEventListener("input", hideErrorMessage); // For sliders
});
function scrollEventForCalc() {
   // Initialize specific functionalities
   handleInputFocusBlur(
    ".cc_wraper .inner_form_wrap input",
    bizGrowGetValues
  );

  initializeSliders(
    ".cc_range_wrap",
    [
      "#dmartGrocery-spends",
      "#payzapp-smartpay-spends",
      "#eportal-incometax-spends",
      "#gst-spends",
      "#flight-hotel-spends",
      "#businesstools-spends",
      "#businessTax-spends",
      "#swiggy-dineout-spends",
      "#fuel-surcharge-spends",
      "#other-spends",
    ],
    bizGrowGetValues
  );

  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  bizGrowGetValues();

  window.removeEventListener("scroll", scrollEventForCalc);
}
}