import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, resetValuesMin } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
if(document.querySelector(".calculatorsWrapper")?.classList.contains("bizFirstCalc")){
document.querySelectorAll('.bizFirstCalc [data-attributename]').forEach((dataAdd) => {
  dataAdd.setAttribute(dataAdd.dataset.attributename, dataAdd.dataset.attributevalue);
});

function bizFirstGetValues() {
  const months = 12;

  let emiSpends = parseFloat(document.getElementById("emi-spends")?.value.replace(/,/g, "")) || 0;
  let utilitySpends = parseFloat(document.getElementById("utility-spends")?.value.replace(/,/g, "")) || 0;
  let electronicsSpends = parseFloat(document.getElementById("electronics-spends")?.value.replace(/,/g, "")) || 0;
  let payzappSmartPaySpends = parseFloat(document.getElementById("Payzapp-SmartPay-Spend")?.value.replace(/,/g, "")) || 0;
  let dineingBenefitsSpends = parseFloat(document.getElementById("dining-benefits")?.value.replace(/,/g, "")) || 0;
  let otherSpends = parseFloat(document.getElementById("upi-other-spends")?.value.replace(/,/g, "")) || 0;
  let fuelSurcharge = parseFloat(document.getElementById("fuel-surcharge")?.value.replace(/,/g, "")) || 0;

  let feeWiaverSpends = Number(document.getElementById("fee-waiver-spends")?.getAttribute("data-fee-waiver-spends-value")); // Fee waiver
  let feeWaiverYearlySavingsValue = Number(document.getElementById("fee-waiver-Yearly-Savings")?.getAttribute("data-fee-waiver-value")); // Fee waiver



  let smartPayBenefitsYearlySavings = Number(document.getElementById("smartpay-benefits-yearly-savings")?.getAttribute("data-smartpay-value")); // SmartPay Benefits
  let smartbuyPayzappYearlySavings = Number(document.getElementById("smartbuy-payzapp-benefits-yearly-savings")?.getAttribute("data-smartbuy-payzapp-value")); // SmartBuy & Payzapp Benefits
  let milestoneMonthlySpends = Number(document.getElementById("milestone-spends")?.getAttribute("data-milestone-spendsValue")); // Milestone Savings
  let feeWaiverMonthlySpends = Number(document.getElementById("fee-waiver-spends")?.getAttribute("data-fee-waiver-spends-value")); // Fee Waiver Savings
  let totalSpendsfor2CP = utilitySpends + electronicsSpends + payzappSmartPaySpends;
  const totalSpends = emiSpends + totalSpendsfor2CP + dineingBenefitsSpends + fuelSurcharge + otherSpends


  //cashpoint spend


  const emiSpendCashPointsValue1 = Number(document.getElementById("emi-spends-cashpoints")?.getAttribute("data-emiCashponyValue1")) / 100;
  const emiSpendCashPointsValue2 = Number(document.getElementById("emi-spends-cashpoints")?.getAttribute("data-emiCashponyValue2"));
  let emiSpendCashpoints = (emiSpends * emiSpendCashPointsValue1) < emiSpendCashPointsValue2 ? (emiSpends * emiSpendCashPointsValue1) : emiSpendCashPointsValue2;

  const totalSpendsfor2CPCashPointsValue1 = Number(document.getElementById("total-SpendFor2cpCashPoints")?.getAttribute("data-emispend2cpValue1")) / 100;
  const totalSpendsfor2CPCashPointsValue2 = Number(document.getElementById("total-SpendFor2cpCashPoints")?.getAttribute("data-emispend2cpValue2"));
  let totalSpendsfor2CPCashpoints = (totalSpendsfor2CP * totalSpendsfor2CPCashPointsValue1) < totalSpendsfor2CPCashPointsValue2 ? (totalSpendsfor2CP * totalSpendsfor2CPCashPointsValue1) : totalSpendsfor2CPCashPointsValue2;
  let totalSpendsForOther = dineingBenefitsSpends + otherSpends;

  // Calculate 1% of total spends

  const otherUpiCashPointsValue1 = Number(document.getElementById("upi-other-spends-cashpoints")?.getAttribute("data-upiCashponyValue1")) / 100;
  const otherUpiCashPointsValue2 = Number(document.getElementById("upi-other-spends-cashpoints")?.getAttribute("data-upiCashponyValue2"));
  let calculatedCashpoints = totalSpendsForOther * otherUpiCashPointsValue1;

  // Apply condition to cap cashpoints at 500

  let otherSpendCashpoints = (calculatedCashpoints < otherUpiCashPointsValue2) ? calculatedCashpoints : otherUpiCashPointsValue2;


  const dinningCashPointsValue = Number(document.getElementById("dining-benefits-cashpoints")?.getAttribute("data-diningBenefitsValue1")) / 100;
  let dinningCashpoints = dineingBenefitsSpends * dinningCashPointsValue;

  const totalCashPoints = emiSpendCashpoints + dinningCashpoints + totalSpendsfor2CPCashpoints + otherSpendCashpoints;


  let annualSpends = totalSpends * months;
  let milestoneCashback = 0;

  const milestoneCashbackValue1 = Number(document.getElementById("milestone-cashback-discount")?.dataset.milestonecashbackvalue1);
  const milestoneCashbackValue2 = Number(document.getElementById("milestone-cashback-discount")?.dataset.milestonecashbackvalue2);
  const milestoneCashbackValue3 = Number(document.getElementById("milestone-cashback-discount")?.dataset.milestonecashbackvalue3);
  const milestoneCashbackValue4 = Number(document.getElementById("milestone-cashback-discount")?.dataset.milestonecashbackvalue4);
  const milestoneCashbackValue5 = Number(document.getElementById("milestone-cashback-discount")?.dataset.milestonecashbackvalue5);
  const milestoneCashbackValue6 = Number(document.getElementById("milestone-cashback-discount")?.dataset.milestonecashbackvalue6);
  const milestoneCashbackValue7 = Number(document.getElementById("milestone-cashback-discount")?.dataset.milestonecashbackvalue7);
  const milestoneCashbackValue8 = Number(document.getElementById("milestone-cashback-discount")?.dataset.milestonecashbackvalue8);



  if (annualSpends >= milestoneCashbackValue1) {
    milestoneCashback = milestoneCashbackValue2;
  } else if (annualSpends >= milestoneCashbackValue3) {
    milestoneCashback = milestoneCashbackValue4;
  } else if (annualSpends >= milestoneCashbackValue5) {
    milestoneCashback = milestoneCashbackValue6;
  } else if (annualSpends >= milestoneCashbackValue7) {
    milestoneCashback = milestoneCashbackValue8;
  } else {
    milestoneCashback = 0;
  }


  ////////////////////

  // REDIMPION OF CASHBACK

  const redemptionValue = Number(document.getElementById("total-Redemption")?.getAttribute("data-redemptionValue")) / 100;
  let emiSpendredemptionCashback = emiSpendCashpoints * redemptionValue;
  let totalredemptionCashback = totalCashPoints * redemptionValue;
  let milestoneCashbackRedemption = milestoneCashback * redemptionValue;
  let totalSpendsfor2CpRedemption = totalSpendsfor2CPCashpoints * redemptionValue;
  let dinningSpendRedemption = dinningCashpoints * redemptionValue;
  let otherSpendRedemption = otherSpendCashpoints * redemptionValue;

  // const totalRedemption = (emiSpendredemptionCashback + totalSpendsfor2CpRedemption +dinningSpendRedemption +otherSpendRedemption);
  const totalRedemption = totalCashPoints * redemptionValue;

  let diningCashbackDiscount = 0; // Default value

  const dinningCashbackvalue1 = Number(document.getElementById("dining-benefits-cashback")?.getAttribute("data-dinningCashbackValue1"));
  const dinningCashbackvalue2 = Number(document.getElementById("dining-benefits-cashback")?.getAttribute("data-dinningCashbackValue2"));
  const dinningCashbackvalue3 = Number(document.getElementById("dining-benefits-cashback")?.getAttribute("data-dinningCashbackValue3"));
  const dinningCashbackvalue4 = Number(document.getElementById("dining-benefits-cashback")?.getAttribute("data-dinningCashbackValue4")) / 100;

  if (dineingBenefitsSpends >= dinningCashbackvalue1) {
    if (dineingBenefitsSpends > dinningCashbackvalue2) {
      diningCashbackDiscount = dinningCashbackvalue3; // Capped at 200
    } else {
      diningCashbackDiscount = dineingBenefitsSpends * dinningCashbackvalue4; // 5% of spends
    }
  }


  let emiMontlySavings = emiSpendredemptionCashback
  let totalSpendsfor2CpMonthlySavings = totalSpendsfor2CpRedemption
  let emiYearlySavings = emiMontlySavings * months


  const fuelCashBackvalue1 = Number(document.getElementById("fuel-surcharge-cashback")?.getAttribute("data-fuelSurchargeValue1")) / 100;
  const fuelCashBackvalue2 = Number(document.getElementById("fuel-surcharge-cashback")?.getAttribute("data-fuelSurchargeValue2"));
  let fuelSurchargeWaiverCashback = Math.min(fuelSurcharge * fuelCashBackvalue1, fuelCashBackvalue2);

  const totalcashbackDiscount = diningCashbackDiscount + fuelSurchargeWaiverCashback;
  const dinningMonthlySavings = dinningSpendRedemption + diningCashbackDiscount
  const fuelMonthlySavings = fuelSurchargeWaiverCashback
  let otherSpendMonthlySavings = otherSpendRedemption

  //monthlySavings 
  const totalmonthlySavings = emiMontlySavings + totalSpendsfor2CpMonthlySavings + dinningMonthlySavings + fuelMonthlySavings + otherSpendMonthlySavings

  //yearlySavings
  let milestoneYearlySavings = milestoneCashbackRedemption
  let totalSpendFor2cpYearlySavings = totalSpendsfor2CpRedemption * months
  let dinngYearlySavings = dinningMonthlySavings * months
  const totalyearlySavings = totalmonthlySavings * months;
  let otherSpendsYearlySavings = otherSpendMonthlySavings * months
  let fuelYearlySavings = fuelMonthlySavings * months


  const feeWaiverYearlyvalue1 = Number(document.getElementById("fee-waiver-Yearly-Savings")?.getAttribute("data-feeWaiverYearlyValue1"));
  let feeWaiverYearlySavings = (totalSpends * months >= feeWiaverSpends) ? feeWaiverYearlySavingsValue : 0;


  const totalAnnualYearlySavings = totalyearlySavings + milestoneYearlySavings + smartbuyPayzappYearlySavings + smartPayBenefitsYearlySavings + feeWaiverYearlySavings

  const totalAnnualSpends = totalSpends * months

  const totalAnualPercent = (totalAnnualYearlySavings / totalAnnualSpends) * 100



  // cashback discount
  try {
    document.getElementById("milestone-spends").textContent = milestoneMonthlySpends.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("fee-waiver-spends").textContent = feeWaiverMonthlySpends.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");

    document.getElementById("emi-spends-cashpoints").textContent = emiSpendCashpoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("total-SpendFor2cpCashPoints").textContent = totalSpendsfor2CPCashpoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("upi-other-spends-cashpoints").textContent = otherSpendCashpoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("dining-benefits-cashpoints").textContent = dinningCashpoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");

    document.getElementById("emi-spends-redemption").textContent = emiSpendredemptionCashback.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("milestone-yearly-savings").textContent = milestoneYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");

    document.getElementById("dining-benefits-cashback").textContent = diningCashbackDiscount.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("fuel-surcharge-cashback").textContent = fuelSurchargeWaiverCashback.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");


    document.getElementById("total-spends").textContent = totalSpends.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");

    document.getElementById("smartbuy-payzapp-benefits-yearly-savings").textContent = smartbuyPayzappYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("smartpay-benefits-yearly-savings").textContent = smartPayBenefitsYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("fee-waiver-Yearly-Savings").innerHTML = feeWaiverYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("total-annualyearly-savings").innerHTML = totalAnnualYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("emi-spends-yearly-savings").textContent = emiYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("total-SpendFor2cpYearlySavings").innerHTML = totalSpendFor2cpYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("dining-benefits-yearly-savings").innerHTML = dinngYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("fuel-surcharge-yearly-savings").innerHTML = fuelYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("upi-other-spends-yearly-savings").innerHTML = otherSpendsYearlySavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");


  } catch (error) {
    void error
  }

  hideErrorMessage()
}

function resetValues() {
  const bizFirstInputIds = [
    "#emi-spends",
    "#utility-spends",
    "#electronics-spends",
    "#Payzapp-SmartPay-Spend",
    "#dining-benefits",
    "#fuel-surcharge",
    "#upi-other-spends"
  ];

  resetValuesMin(".cc_range_wrap", bizFirstInputIds);

  initializeSliders(
    ".cc_range_wrap",
    bizFirstInputIds,
    bizFirstGetValues
  );

  bizFirstGetValues(); // Recalculate with reset values
  document.getElementById("saving-calc-section").style.display = "none";
  document.getElementById("anuallSaving").style.display = "none";
  document.getElementById("thirdClm").style.display = "none";
}

document
  .getElementById("resetBtn")
  ?.addEventListener("click", resetValues);

if (document.querySelector('.calculatorsWrapper.bizFirstCalc .calcTabs')?.dataset.calclazy == 'false') {
  window.addEventListener("scroll", scrollEventForCalc);
} else {

  // Initialize specific functionalities
  handleInputFocusBlur(
    ".cc_wraper .inner_form_wrap input",
    bizFirstGetValues
  );

  initializeSliders(
    ".cc_range_wrap",
    [
      "#emi-spends",
      "#utility-spends",
      "#electronics-spends",
      "#Payzapp-SmartPay-Spend",
      "#dining-benefits",
      "#fuel-surcharge",
      "#upi-other-spends"
    ],
    bizFirstGetValues
  );

  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  bizFirstGetValues();
}



//onclick events
if (window.innerWidth > 991) {
  document
    .getElementById("calculate-savings")
    ?.addEventListener("click", function () {
      const inputs = document.querySelectorAll(
        ".bizFirstCalc .cc_range_wrap .input_wrap input"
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

        // Show la message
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
    parseFloat(
      document.getElementById("emi-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("utility-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("electronics-spends").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("Payzapp-SmartPay-Spend").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("dining-benefits").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("fuel-surcharge").value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("upi-other-spends").value.replace(/,/g, "")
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
    const tempSrc = gif?.getAttribute("temp-img");
    if (tempSrc) {
      gif.setAttribute("src", tempSrc);
    }

    gif.style.display = "block";

    setTimeout(() => {
      gif.style.display = "none";
      gif.setAttribute("temp-img", gif?.getAttribute("src"));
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


function scrollEventForCalc() {
  // Initialize specific functionalities
  handleInputFocusBlur(
    ".cc_wraper .inner_form_wrap input",
    bizFirstGetValues
  );

  initializeSliders(
    ".cc_range_wrap",
    [
      "#emi-spends",
      "#utility-spends",
      "#electronics-spends",
      "#Payzapp-SmartPay-Spend",
      "#dining-benefits",
      "#fuel-surcharge",
      "#upi-other-spends"
    ],
    bizFirstGetValues
  );

  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  bizFirstGetValues();
}
}