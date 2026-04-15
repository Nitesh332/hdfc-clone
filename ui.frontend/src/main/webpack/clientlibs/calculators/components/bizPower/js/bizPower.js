import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs,resetValuesMin } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
if(document.querySelector(".calculatorsWrapper")?.classList.contains("bizPowerCalc")){
function bizPowerGetValues() {

  let googleAdsSpends = parseFloat(document.getElementById("google-ads-spends").value.replace(/,/g, "")) || 0;
  let metaAdsSpends = parseFloat(document.getElementById("meta-ads-spends").value.replace(/,/g, "")) || 0;
  let relianceDigitalSpends = parseFloat(document.getElementById("reliance-digital-spends").value.replace(/,/g, "")) || 0;
  let incomeTaxSpends = parseFloat(document.getElementById("income-tax-spends").value.replace(/,/g, "")) || 0;
  let gstSpends = parseFloat(document.getElementById("gst-spends").value.replace(/,/g, "")) || 0;
  let billSpends = parseFloat(document.getElementById("bill-spends").value.replace(/,/g, "")) || 0;
  let flightHotelSpends = parseFloat(document.getElementById("flight-hotel-spends").value.replace(/,/g, "")) || 0;
  let businessToolsSpends = parseFloat(document.getElementById("business-tools-spends").value.replace(/,/g, "")) || 0;
  let swiggyDineoutSpends = parseFloat(document.getElementById("swiggy-dineout-spends").value.replace(/,/g, "")) || 0;
  let otherSpends = parseFloat(document.getElementById("other-spends").value.replace(/,/g, "")) || 0;
  let feeWaiverSpendsValue = Number(document.getElementById("fee-waiver-spends").getAttribute("data-fee-waiver-spends-value"));

  let welcomeYearlyBenifits = Number(document.getElementById("formulas-value").getAttribute("data-WelcomeYearlyBenifits-Value"));
  let loungeYearlyBenifits = Number(document.getElementById("formulas-value").getAttribute("data-lounge-value"));
  let smartbuyPayzappYearlyBenifits = Number(document.getElementById("formulas-value").getAttribute("data-Smartbuy-payzapp-value"));
  let smartpayYearlyBenifits = Number(document.getElementById("formulas-value").getAttribute("data-smartpay-value"));
  // var feeWaiverYearlyBenifits = Number(document.getElementById("fee-waiver").getAttribute("data-fee-waiver-value"));

  const months = 12;

  let totalMonthlyBusinessSpends = googleAdsSpends + metaAdsSpends + relianceDigitalSpends + incomeTaxSpends + gstSpends + billSpends + flightHotelSpends + businessToolsSpends;

  let totalSpends = totalMonthlyBusinessSpends + swiggyDineoutSpends + otherSpends;

  const resultval = Number(document.getElementById("resultVal").getAttribute("data-result-val"));
// console.log(resultval,'resultval')

  let result = totalSpends * months >= feeWaiverSpendsValue ? resultval : 0;

  
  document
    .getElementById("fee-waiver")
    .setAttribute("data-fee-waiver-value", result);
  let feeWaiverYearlyBenifits = Number(
    document.getElementById("fee-waiver").getAttribute("data-fee-waiver-value")
  );

  const BusinessRewardValue1 = Number(document.getElementById("totalbusiness-reward-points").getAttribute("data-BusinessValue1"));
  const BusinessRewardValue2 = Number(document.getElementById("totalbusiness-reward-points").getAttribute("data-BusinessValue2"));
  const BusinessRewardValue3 = Number(document.getElementById("totalbusiness-reward-points").getAttribute("data-BusinessValue3"));
  const BusinessRewardValue4 = Number(document.getElementById("totalbusiness-reward-points").getAttribute("data-BusinessValue4"));
  const BusinessRewardValue5 = Number(document.getElementById("totalbusiness-reward-points").getAttribute("data-BusinessValue5"));

  let rewardPointsOnBusinessSpends;

  if (totalSpends > BusinessRewardValue1) {
    if (totalMonthlyBusinessSpends > BusinessRewardValue2) {
      rewardPointsOnBusinessSpends = (((totalMonthlyBusinessSpends - BusinessRewardValue2) * BusinessRewardValue3 / BusinessRewardValue4) + (BusinessRewardValue2 * BusinessRewardValue5 / BusinessRewardValue4));
    } else {
      rewardPointsOnBusinessSpends = (totalMonthlyBusinessSpends * BusinessRewardValue5 / BusinessRewardValue4);
    }
  } else if (totalSpends <= BusinessRewardValue1) {
    rewardPointsOnBusinessSpends = (billSpends * BusinessRewardValue3 / BusinessRewardValue4);
  } else {
    rewardPointsOnBusinessSpends = 0;
  }

  const swiggyRewardValue1 = Number(document.getElementById("swiggy-dineout-reward-points").getAttribute("data-SwiggyReward-Value1"));
  const swiggyRewardValue2 = Number(document.getElementById("swiggy-dineout-reward-points").getAttribute("data-SwiggyReward-Value2"));


  let swiggyRewardPoints = swiggyDineoutSpends * swiggyRewardValue1 / swiggyRewardValue2

  const otherRewardValue1 = Number(document.getElementById("other-reward-points").getAttribute("data-OtherReward-Value1"));
  const otherRewardValue2 = Number(document.getElementById("other-reward-points").getAttribute("data-OtherReward-Value2"));

  const otherRedimptionValue1 = Number(document.getElementById("other-redemption").getAttribute("data-OtherRedimption-Value1")) / 100;
  var otherRewardSpends = otherSpends * otherRewardValue1 / otherRewardValue2

  var totalRewardPoints = rewardPointsOnBusinessSpends + swiggyRewardPoints + otherRewardSpends

  const totalRewardPointsSumValue = Number(document.getElementById("totalRewardPointsSum").getAttribute("data-totalRewardPointsSum-value"));
  // console.log(totalRewardPointsSumValue,'totalRewardPointsSumValue')

  var totalRewardPointsSum  = totalRewardPoints > totalRewardPointsSumValue ? totalRewardPointsSumValue : totalRewardPoints;
  var totalRewardPointsRedemption = totalRewardPoints * otherRedimptionValue1;
  // console.log("totalRewardPointsRedemption",totalRewardPointsRedemption)

  //redimption
  const businessRedimptionValue1 = Number(document.getElementById("totalbusiness-redemption").getAttribute("data-BusinessRedimption-Value1")) / 100;
  const swiggyRedimptionValue1 = Number(document.getElementById("swiggy-dineout-redemption").getAttribute("data-SwiggyRedimption-Value1")) / 100;

  var businessRedimption = rewardPointsOnBusinessSpends * businessRedimptionValue1;
  var swiggyRedimption = swiggyRewardPoints * swiggyRedimptionValue1
  var otherRedimption = otherRewardSpends * otherRedimptionValue1

  // var totalRedimptions = businessRedimption + swiggyRedimption + otherRedimption

  var totalRedimptions = totalRewardPointsSum *otherRedimptionValue1


  //Cashback Diascount

  const swiggyCashbackValue1 = Number(document.getElementById("swiggy-dineout-monthly-Cashback-points").getAttribute("swiggyCashbackValue1"));
  const swiggyCashbackValue2 = Number(document.getElementById("swiggy-dineout-monthly-Cashback-points").getAttribute("swiggyCashbackValue2"));
  const swiggyCashbackValue3 = Number(document.getElementById("swiggy-dineout-monthly-Cashback-points").getAttribute("swiggyCashbackValue3"));
  const swiggyCashbackValue4 = Number(document.getElementById("swiggy-dineout-monthly-Cashback-points").getAttribute("swiggyCashbackValue4"));

  let swiggyCashbackDiscount;

  if (swiggyDineoutSpends >= swiggyCashbackValue1) {
    if (swiggyDineoutSpends > swiggyCashbackValue2) {
      swiggyCashbackDiscount = swiggyCashbackValue3;
    } else {
      swiggyCashbackDiscount = swiggyDineoutSpends * swiggyCashbackValue4 / 100;
    }
  } else {
    swiggyCashbackDiscount = 0;
  }




  const milestoneCashbackValue1 = Number(document.getElementById("milestone-cashback-discount").getAttribute("milestoneCashbackValue1"));
  const milestoneCashbackValue2 = Number(document.getElementById("milestone-cashback-discount").getAttribute("milestoneCashbackValue2"));
  const milestoneCashbackValue3 = Number(document.getElementById("milestone-cashback-discount").getAttribute("milestoneCashbackValue3"));
  const milestoneCashbackValue4 = Number(document.getElementById("milestone-cashback-discount").getAttribute("milestoneCashbackValue4"));
  const milestoneCashbackValue5 = Number(document.getElementById("milestone-cashback-discount").getAttribute("milestoneCashbackValue5"));
  const milestoneCashbackValue6 = Number(document.getElementById("milestone-cashback-discount").getAttribute("milestoneCashbackValue6"));
  const milestoneCashbackValue7 = Number(document.getElementById("milestone-cashback-discount").getAttribute("milestoneCashbackValue7"));
  const milestoneCashbackValue8 = Number(document.getElementById("milestone-cashback-discount").getAttribute("milestoneCashbackValue8"));
  const milestoneCashbackValue9 = Number(document.getElementById("milestone-cashback-discount").getAttribute("milestoneCashbackValue9"));

  let milestoneCashback =
    totalMonthlyBusinessSpends * milestoneCashbackValue1 >= milestoneCashbackValue2 ? milestoneCashbackValue3 :
      totalSpends * months >= milestoneCashbackValue4 ? milestoneCashbackValue5 :
        totalSpends * months >= milestoneCashbackValue6 ? milestoneCashbackValue7 :
          totalSpends * months >= milestoneCashbackValue8 ? milestoneCashbackValue9 : 0;

  // var totalCashbackDiscount = swiggyCashbackDiscount + milestoneCashback
  var totalCashbackDiscount = swiggyCashbackDiscount 

  //Monthly Savings
  var BusinessMonthlySavings = businessRedimption;
  var swiggyMonthlySavings = swiggyCashbackDiscount + swiggyRedimption
  var otherMonthlySavings = otherRedimption
  // var totalmonthlySavings = BusinessMonthlySavings + swiggyMonthlySavings + otherMonthlySavings
  var totalmonthlySavings = totalRedimptions+totalCashbackDiscount

  // console.log(totalRedimptions,totalCashbackDiscount,'totalmonthlySavings')

  // console.log("BusinessMonthlySavings + swiggyMonthlySavings + otherMonthlySavings",BusinessMonthlySavings ,swiggyMonthlySavings , otherMonthlySavings)

  //YearlySavings
  var BusinessYearlySavings = BusinessMonthlySavings * months;
  var swiggyYearlySavings = swiggyMonthlySavings * months
  var otherYearlySavings = otherMonthlySavings * months
  var welcomeYearlySavings = welcomeYearlyBenifits
  var milestoneYearlySavings = milestoneCashback
  var loungeYearlySavings = loungeYearlyBenifits
  var smartbuyPayzappYearlySavings = smartbuyPayzappYearlyBenifits
  var smartpayYearlySavings = smartpayYearlyBenifits
  var feeWaiverYearlySavings = feeWaiverYearlyBenifits

  var totalYearlySavings = totalmonthlySavings*months

  // console.log(totalYearlySavings,'totalYweaerlySaving')
  var totalSavings = totalYearlySavings + welcomeYearlySavings + milestoneYearlySavings + loungeYearlySavings + smartbuyPayzappYearlySavings + smartpayYearlySavings + feeWaiverYearlySavings


// console.log(totalYearlySavings , welcomeYearlySavings , milestoneYearlySavings , loungeYearlySavings , smartbuyPayzappYearlySavings , smartpayYearlySavings , feeWaiverYearlySavings)

  var totalSpendsOnSavings = totalSpends * months
  // var totalSavingYearlyPercent = (totalSavings / totalSpendsOnSavings) * 100


  document.getElementById("totalSpends").innerHTML = totalSpends.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("welcome-benefits").innerHTML = welcomeYearlyBenifits.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("milestone-yearly-savings").innerHTML = milestoneYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("lounge-benefits-yearly-savings").innerHTML = loungeYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("smartbuy-payzapp-benefits-yearly-savings").innerHTML = smartbuyPayzappYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("smartpay-benefits-yearly-savings").innerHTML = smartpayYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("fee-waiver").innerHTML = feeWaiverYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("fee-waiver-spends").innerHTML = feeWaiverSpendsValue.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("business-yearly-savings").innerHTML = BusinessYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("total-annualyearly-savings").innerHTML = totalSavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("swiggy-dineout-yearly-savings").innerHTML = swiggyYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("other-yearly-savings").innerHTML = otherYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  hideErrorMessage();
}

function resetValuesToZero() {
  const inputIds = [
    "#google-ads-spends",
    "#meta-ads-spends",
    "#reliance-digital-spends",
    "#income-tax-spends",
    "#gst-spends",
    "#bill-spends",
    "#flight-hotel-spends",
    "#business-tools-spends",
    "#swiggy-dineout-spends",
    "#other-spends",
  ];


  resetValuesMin(".cc_range_wrap", inputIds);

  initializeSliders(
    ".cc_range_wrap",
    [
      "#google-ads-spends",
      "#meta-ads-spends",
      "#reliance-digital-spends",
      "#income-tax-spends",
      "#gst-spends",
      "#bill-spends",
      "#flight-hotel-spends",
      "#business-tools-spends",
      "#swiggy-dineout-spends",
      "#other-spends",
    ],
    bizPowerGetValues
  );

  bizPowerGetValues(); // Recalculate with reset values
  document.getElementById("saving-calc-section").style.display = "none";
  document.getElementById("anuallSaving").style.display = "none";
  document.getElementById("thirdClm").style.display = "none";
}

document
  .getElementById("resetBtn")
  ?.addEventListener("click", resetValuesToZero);

  if (document.querySelector('.box-container.calculatorsWrapper')?.classList.contains('bizPowerCalc')) {
    if (document.querySelector('.bizPowerCalc .calcTabs')?.dataset.calclazy == 'false') {
      window.addEventListener("scroll", scrollEventForCalc);
    } else {
   // Initialize specific functionalities
handleInputFocusBlur(
  ".cc_wraper .inner_form_wrap input",
  bizPowerGetValues
);

initializeSliders(
  ".cc_range_wrap",
  [
    "#google-ads-spends",
    "#meta-ads-spends",
    "#reliance-digital-spends",
    "#income-tax-spends",
    "#gst-spends",
    "#bill-spends",
    "#flight-hotel-spends",
    "#business-tools-spends",
    "#swiggy-dineout-spends",
    "#other-spends",
  ],
  bizPowerGetValues
);

validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");

// Initial values
bizPowerGetValues();
    }
  }

// Initialize specific functionalities
handleInputFocusBlur(
  ".cc_wraper .inner_form_wrap input",
  bizPowerGetValues
);

initializeSliders(
  ".cc_range_wrap",
  [
    "#google-ads-spends",
    "#meta-ads-spends",
    "#reliance-digital-spends",
    "#income-tax-spends",
    "#gst-spends",
    "#bill-spends",
    "#flight-hotel-spends",
    "#business-tools-spends",
    "#swiggy-dineout-spends",
    "#other-spends",
  ],
  bizPowerGetValues
);

validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");

// Initial values
bizPowerGetValues();

//onclick events
if (window.innerWidth > 991) {
  document.getElementById('calculate-savings').addEventListener('click', function () {

    // Select all inputs inside .cc_range_wrap .input_wrap
    const inputs = document.querySelectorAll(".bizPowerCalc .cc_range_wrap .input_wrap input");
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
      document.getElementById("google-ads-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("meta-ads-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("reliance-digital-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("gst-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("bill-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("flight-hotel-spends").value.replace(/,/g, "")
    ),
    parseFloat(document.getElementById("business-tools-spends").value.replace(/,/g, "")),
    parseFloat(document.getElementById("swiggy-dineout-spends").value.replace(/,/g, "")),
    parseFloat(document.getElementById("other-spends").value.replace(/,/g, "")),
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
  bizPowerGetValues
);

initializeSliders(
  ".cc_range_wrap",
  [
    "#google-ads-spends",
    "#meta-ads-spends",
    "#reliance-digital-spends",
    "#income-tax-spends",
    "#gst-spends",
    "#bill-spends",
    "#flight-hotel-spends",
    "#business-tools-spends",
    "#swiggy-dineout-spends",
    "#other-spends",
  ],
  bizPowerGetValues
);

validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");

// Initial values
bizPowerGetValues();
  window.removeEventListener("scroll", scrollEventForCalc);
}
}