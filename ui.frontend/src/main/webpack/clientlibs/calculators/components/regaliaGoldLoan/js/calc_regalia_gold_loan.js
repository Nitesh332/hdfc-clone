import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs } from "../../../js/calculatorsCommonScript";
if(document.querySelector(".calculatorsWrapper")?.classList.contains("regaliaCalc")){
// Define specific getValues function
function regaliaGoldLoanGetValues() {

  try {
    const months = 12;
    const domesticLoungeVisitsAmt12 = Number(
      document
        .getElementById("annualregaliabenifit")
        .getAttribute("data-domesticLoungeVisitsAmt12-value")
    );
    const domesticLoungeVisitsAmt6 = Number(
      document
        .getElementById("annualregaliabenifit")
        .getAttribute("data-domesticLoungeVisitsAmt6-value")
    );
    const vistaraSilverWelcomeBenifit = Number(
      document
        .getElementById("annualregaliabenifit")
        .getAttribute("data-vistaraSilverWelcomeBenifit-value")
    );
    const feeWaiver = parseInt(
      document
        .getElementById("annualregaliabenifit")
        .getAttribute("data-feeWaiver-value")
    );

    let flightBooking =
      parseFloat(
        document.getElementById("flightBooking-Amt")?.value.replace(/,/g, "")
      ) || 0;
    let groceriesRewards =
      parseFloat(
        document.getElementById("groceriesRewards-Amt")?.value.replace(/,/g, "")
      ) || 0;
    let diningRewardsRange =
      parseFloat(
        document.getElementById("diningRewards-Amt")?.value.replace(/,/g, "")
      ) || 0;
    let lifestyleBrands =
      parseFloat(
        document.getElementById("lifestyleBrands-Amt")?.value.replace(/,/g, "")
      ) || 0;
    let shoppingRewardsRange =
      parseFloat(
        document.getElementById("shoppingRewards-Amt")?.value.replace(/,/g, "")
      ) || 0;
    let regaliaGoldPortal =
      parseFloat(
        document.getElementById("regaliaGoldPortal-Amt")?.value.replace(/,/g, "")
      ) || 0;

    // Function to calculate the annual benefit

    const calculateBenifitValue1 = Number(
      document
        .getElementById("annualregaliabenifit")
        .getAttribute("data-calculateBenifitValue1")
    );

    const calculateBenifitValue2 = Number(
      document
        .getElementById("annualregaliabenifit")
        .getAttribute("data-calculateBenifitValue2")
    );

    const calculateBenifitValue3 = Number(
      document
        .getElementById("annualregaliabenifit")
        .getAttribute("data-calculateBenifitValue3")
    );

    const calculateBenifitValue4 = Number(
      document
        .getElementById("annualregaliabenifit")
        .getAttribute("data-calculateBenifitValue4")
    );

    const calculateBenifitValue6 = Number(
      document
        .getElementById("annualregaliabenifit")
        .getAttribute("data-calculateBenifitValue6")
    );

    function calculateBenefit(monthlySpend) {
      return (
        ((monthlySpend * months) / calculateBenifitValue1) *
        calculateBenifitValue2 *
        calculateBenifitValue3 *
        calculateBenifitValue4 +
        calculateBenifitValue1 * calculateBenifitValue6 * months
      );
    }

    const expenses = [
      flightBooking,
      groceriesRewards,
      diningRewardsRange,
      lifestyleBrands,
      shoppingRewardsRange,
      regaliaGoldPortal,
    ];

    const total = expenses.reduce((acc, curr) => acc + curr, 0);

    // const welcomeBenefits = 3800;

    // const annualTotal = ((total * months) / 150) * 4 * 0.65;

    const domesticLoungeVisitsfor6Value = Number(
      document
        .getElementById("annualregaliabenifit")
        .getAttribute("data-domesticLoungeVisitsfor6Value")
    );
    const domesticLoungeVisitsfor12 = domesticLoungeVisitsAmt12 * months;
    const domesticLoungeVisitsfor6 =
      domesticLoungeVisitsAmt6 * domesticLoungeVisitsfor6Value;

    //5X rewards on select Merchants
    var fiveRewardsOnMerchantValue1 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-fiveRewardsOnMerchant-value1");

    var fiveRewardsOnMerchantValue2 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-fiveRewardsOnMerchant-value2");
    var fiveRewardsOnMerchant =
      (lifestyleBrands * fiveRewardsOnMerchantValue1) /
      fiveRewardsOnMerchantValue2;

    const merchantsbenifit = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-annualBenefitOnSelectedMerchants-value");
    const merchantsbenifitPerecentage = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-selectMerchant-percent");
    // var annualBenefitOnSelectedMerchants = formulajs.IF(fiveRewardsOnMerchant <= 5000, fiveRewardsOnMerchant, 5000) * months * 0.65;
    var annualBenefitOnSelectedMerchants =
      (fiveRewardsOnMerchant <= merchantsbenifit
        ? fiveRewardsOnMerchant
        : merchantsbenifit) *
      months *
      merchantsbenifitPerecentage;
    ("annualBenefitOnSelectedMerchants");

    //4RPs on Domestic Lounge Visits

    var smartBuyMerchantAnnualBenefitValue = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-smartBuyMerchantAnnualBenefit-value");

    var smartBuyMerchantAnnualBenefitpercentValue1 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-smartBuyMerchantAnnualBenefit-percentValue1");
    var smartBuyMerchantAnnualBenefitpercentValue2 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-smartBuyMerchantAnnualBenefit-percentValue2");
    var smartBuyMerchantAnnualBenefitpercentValue3 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-smartBuyMerchantAnnualBenefit-percentValue3");

    var smartBuyMerchantAnnualBenefit =
      ((regaliaGoldPortal * months) / smartBuyMerchantAnnualBenefitValue) *
      smartBuyMerchantAnnualBenefitpercentValue1 *
      smartBuyMerchantAnnualBenefitpercentValue2 *
      smartBuyMerchantAnnualBenefitpercentValue3;

    const annualBenefit = calculateBenefit(flightBooking);

    //4RPs on daily and Retail Spends (like Grocery, Apparel, Bill Pay, Insuranceetc)
    var totalSpends =
      groceriesRewards + diningRewardsRange + shoppingRewardsRange;

    var annualSpendsValue1 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-annualSpends-value1");
    var annualSpendsValue2 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-annualSpends-value2");
    var annualSpendsValue3 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-annualSpends-value3");

    // var annualSpendsValue2 = document;

    var annualSpends =
      ((totalSpends * months) / annualSpendsValue1) *
      annualSpendsValue2 *
      annualSpendsValue3;

    const monthlyAnnualTotal =
      totalSpends + shoppingRewardsRange + regaliaGoldPortal + flightBooking;

    const datastatic1value = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-static1-value");
    const static1 = monthlyAnnualTotal * datastatic1value;
    const static2 = monthlyAnnualTotal * months;

    const premiumVoucherAnnualBenefitvalue1 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-premiumVoucherAnnualBenefit-value1");
    const premiumVoucherAnnualBenefitvalue2 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-premiumVoucherAnnualBenefit-value2");

    const premiumVoucherAnnualBenefit = parseInt(
      static1 >= premiumVoucherAnnualBenefitvalue1
        ? premiumVoucherAnnualBenefitvalue2
        : 0
    );

    const milestoneAnnualBenefitvalue1 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-milestoneAnnualBenefit-value1");
    const milestoneAnnualBenefitvalue2 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-milestoneAnnualBenefit-value2");
    const milestoneAnnualBenefitvalue3 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-milestoneAnnualBenefit-value3");
    const milestoneAnnualBenefitvalue4 = document
      .getElementById("annualregaliabenifit")
      .getAttribute("data-milestoneAnnualBenefit-value4");

    const milestoneAnnualBenefit = parseInt(
      static2 >= milestoneAnnualBenefitvalue1
        ? milestoneAnnualBenefitvalue2
        : static2 >= milestoneAnnualBenefitvalue3
          ? milestoneAnnualBenefitvalue4
          : 0
    );

    const annualTotalBenifit =
      annualBenefit +
      feeWaiver +
      domesticLoungeVisitsfor12 +
      domesticLoungeVisitsfor6 +
      vistaraSilverWelcomeBenifit +
      annualSpends +
      annualBenefitOnSelectedMerchants +
      smartBuyMerchantAnnualBenefit +
      premiumVoucherAnnualBenefit +
      milestoneAnnualBenefit;

    document.getElementById("regaliaGoldLoanResult").innerHTML = total
      .toLocaleString("en-IN", { maximumFractionDigits: 2 })
      .replace(/\.0+$/, "");
    document.getElementById("regaliaFeeWaiver").innerHTML = feeWaiver
      .toLocaleString("en-IN", { maximumFractionDigits: 2 })
      .replace(/\.0+$/, "");
    document.getElementById("domesticLoungeVisitsfor12").innerHTML =
      domesticLoungeVisitsfor12
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
    document.getElementById("domesticLoungeVisitsfor6").innerHTML =
      domesticLoungeVisitsfor6
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
    document.getElementById("vistaraSilverWelcomeBenifit").innerHTML =
      vistaraSilverWelcomeBenifit
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
    document.getElementById("premiumVoucherAnnualBenefit").innerHTML =
      premiumVoucherAnnualBenefit
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
    document.getElementById("milestoneAnnualBenefit").innerHTML =
      milestoneAnnualBenefit
        .toLocaleString("en-IN", { maximumFractionDigits: 2 })
        .replace(/\.0+$/, "");
    document.getElementById("ragaliaAnnualBenifit").innerHTML = annualTotalBenifit
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
    document.getElementById("dailyRetailSpendsTotal").innerHTML = annualSpends
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
  } catch (error) {
    // console.log("Error in regaliaGoldLoanGetValues: ", error);
  }
}

function resetValuesToZero() {
  const inputIds = [
    "flightBooking-Amt",
    "groceriesRewards-Amt",
    "diningRewards-Amt",
    "lifestyleBrands-Amt",
    "shoppingRewards-Amt",
    "regaliaGoldPortal-Amt",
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
      "#flightBooking-Amt",
      "#groceriesRewards-Amt",
      "#diningRewards-Amt",
      "#lifestyleBrands-Amt",
      "#shoppingRewards-Amt",
      "#regaliaGoldPortal-Amt",
    ],
    regaliaGoldLoanGetValues
  );

  regaliaGoldLoanGetValues(); // Recalculate with reset values
  document.getElementById("saving-calc-section").style.display = "none";
  document.getElementById("anuallSaving").style.display = "none";
  document.getElementById("thirdClm").style.display = "none";
}

document.getElementById("resetBtn")?.addEventListener("click", resetValuesToZero);


  if (document.querySelector('.calculatorsWrapper')?.classList.contains('regaliaCalc')) {
    
    if (document.querySelector('.calculatorsWrapper.regaliaCalc .calcTabs')?.dataset.calclazy == 'false') {
      window.addEventListener("scroll", scrollEventForCalc);
    } else {
      // Initialize specific functionalities
      handleInputFocusBlur(
      ".cc_wraper .inner_form_wrap input",
      regaliaGoldLoanGetValues
    );
    
    initializeSliders(
      ".cc_range_wrap",
      [
        "#flightBooking-Amt",
        "#groceriesRewards-Amt",
        "#diningRewards-Amt",
        "#shoppingRewards-Amt",
        "#lifestyleBrands-Amt",
        "#regaliaGoldPortal-Amt",
      ],
      regaliaGoldLoanGetValues
    );
    
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");
    
    // Initial values
    regaliaGoldLoanGetValues();
  }



//onclick events
if (window.innerWidth > 991) {
  document.getElementById("calculate-savings")?.addEventListener("click", function () {
      // Select all inputs inside .regaliaCalc .cc_range_wrap .input_wrap
      const inputs = document.querySelectorAll(
        ".regaliaCalc .cc_range_wrap .input_wrap input"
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
    .getElementById("detailed-summary")?.addEventListener("click", function () {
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
      document.getElementById("flightBooking-Amt")?.value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("groceriesRewards-Amt")?.value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("diningRewards-Amt")?.value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("lifestyleBrands-Amt")?.value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("shoppingRewards-Amt")?.value.replace(/,/g, "")
    ),
    parseFloat(
      document.getElementById("regaliaGoldPortal-Amt")?.value.replace(/,/g, "")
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
  // const gifs = document.querySelectorAll(".one-time-gif");
  // gifs.forEach((gif) => {
  //   const tempSrc = gif.getAttribute("temp-img");
  //   if (tempSrc) {
  //     gif.setAttribute("src", tempSrc);
  //   }

  //   gif.style.display = "block";

  //   setTimeout(() => {
  //     gif.style.display = "none";
  //     gif.setAttribute("temp-img", gif.getAttribute("src"));
  //     gif.removeAttribute("src");
  //   }, 3000);
  // });

  const gifs = document.querySelectorAll('.one-time-gif');
  gifs.forEach(gif => {
    const tempSrc = gif.getAttribute('temp-img');
    if (tempSrc && !gif.src) {
      // If tempSrc exists and src is not set, set the src from tempSrc
      gif.setAttribute('src', tempSrc);
    }
    gif.style.display = 'block';
    setTimeout(() => {
      gif.style.display = 'none';
      // Save current src to temp-img if src is not null
      if (gif.getAttribute('src')) {
        gif.setAttribute('temp-img', gif.getAttribute('src'));
        gif.removeAttribute('src');
      }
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
document.getElementById("calculate-savings")?.addEventListener("click", handleCalculateSavings);
document.getElementById("detailed-summary")?.addEventListener("click", handleDetailedSummary);


try {
  // Function to hide the error message
  function hideErrorMessage() {
    const errorMessage = document.getElementById("errorMessageIfZero");
    if (errorMessage) {
      errorMessage.style.display = "none";
    }
  }




  // Attach event listeners to inputs and sliders
  document.querySelectorAll("input").forEach((input) => {
    input?.addEventListener("input", hideErrorMessage); // For text inputs
  });

  document.querySelectorAll('input[type="range"]').forEach((slider) => {
    slider?.addEventListener("input", hideErrorMessage); // For sliders
  });

  // Example: Call hideErrorMessage manually if regaliaGoldLoanGetValues modifies UI
  // function regaliaGoldLoanGetValues() {
  //   // Existing logic here

  //   // Hide the error message

  // }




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

    // if (showError) {
    //   if (errorMessage) {
    //     errorMessage.textContent = "Field can't be empty and must be more than zero";
    //     errorMessage.style.display = "block";
    //   }
    // } else {
    //   if (errorMessage) {
    //     errorMessage.style.display = "none";
    //   }
    // }
  }

  document.querySelectorAll("input").forEach((input) => {
    input?.addEventListener("input", validateInputsAndToggleError);
  });

  document.querySelectorAll('input[type="range"]').forEach((slider) => {
    slider?.addEventListener("input", validateInputsAndToggleError);
  });
  


} catch (error) {
  console.warn(error);
}

}




function scrollEventForCalc() {

  // Initialize specific functionalities
  handleInputFocusBlur(
    ".cc_wraper .inner_form_wrap input",
    regaliaGoldLoanGetValues
  );

  initializeSliders(
    ".cc_range_wrap",
    [
      "#flightBooking-Amt",
      "#groceriesRewards-Amt",
      "#diningRewards-Amt",
      "#shoppingRewards-Amt",
      "#lifestyleBrands-Amt",
      "#regaliaGoldPortal-Amt",
    ],
    regaliaGoldLoanGetValues
  );

  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  regaliaGoldLoanGetValues();

  window.removeEventListener("scroll", scrollEventForCalc);
}
}