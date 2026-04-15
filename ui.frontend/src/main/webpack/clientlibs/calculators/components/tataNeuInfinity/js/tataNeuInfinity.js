/* eslint-disable max-len */
import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, resetValuesMin } from "../../../js/calculatorsCommonScript";
if(document.querySelector(".calculatorsWrapper")?.classList.contains("tataNeuInfinityCalc")){
// Define specific getValues function
function tataNeuInfinityGetValues() {

  try {
    let groceriesRewards = parseFloat(document.getElementById("neuInfinitygroceriesRewards-Amt")?.value.replace(/,/g, "")) || 0;
    let electronicSpends = parseFloat(document.getElementById("neuInfinityelectronic-Amt")?.value.replace(/,/g, "")) || 0;
    let utilityRewardsRange = parseFloat(document.getElementById("utilityRewards-Amt")?.value.replace(/,/g, "")) || 0;
    let fashionRewardsRange = parseFloat(document.getElementById("fashionRewards-Amt")?.value.replace(/,/g, "")) || 0;
    let travelSpends = parseFloat(document.getElementById("travelSpend-Amt")?.value.replace(/,/g, "")) || 0;
    let jewelleryRange = parseFloat(document.getElementById("jewellery-Amt")?.value.replace(/,/g, "")) || 0;
    let HealthcareRange = parseFloat(document.getElementById("healthcare-Amt")?.value.replace(/,/g, "")) || 0;
    let fitnessEntmtRange = parseFloat(document.getElementById("fitnessEntmt-Amt")?.value.replace(/,/g, "")) || 0;
    let othereligibleCatRange = parseFloat(document.getElementById("othereligibleCat-Amt")?.value.replace(/,/g, "")) || 0;

    function getDiscountPercent(id) {
      var element = document.getElementById(id);
      var discountPercent = element?.getAttribute("data-discount-percent");
      return parseFloat(discountPercent) / 100;
    }

    // Calculate discount percentages from input elements or default values
    var groceryDiscount = getDiscountPercent("neuInfinitygroceriesRewards-Amt");
    var electronicDiscount = getDiscountPercent("neuInfinityelectronic-Amt");
    var utilityRewardDiscount = getDiscountPercent("utilityRewards-Amt");
    var fashionDiscount = getDiscountPercent("fashionRewards-Amt");
    var travelDiscount = getDiscountPercent("travelSpend-Amt");
    var jewelleryDiscount = getDiscountPercent("jewellery-Amt");
    var healthDiscount = getDiscountPercent("healthcare-Amt");
    var fitnessDiscount = getDiscountPercent("fitnessEntmt-Amt");
    var otherDiscount = getDiscountPercent("othereligibleCat-Amt");

    // Calculate rewards for each category based on max spends
    var neuPlusGroceryRewards = Math.round(groceriesRewards * groceryDiscount);
    var neuPlusElectronicRewards = Math.round(electronicSpends * electronicDiscount);
    var neuPlusUtilityReward = Math.round(utilityRewardsRange * utilityRewardDiscount);
    var neuPlusFashionRewards = Math.round(fashionRewardsRange * fashionDiscount);
    var neuPlusTravelRewards = Math.round(travelSpends * travelDiscount);
    var neuPlusJewelleryRewards = Math.round(jewelleryRange * jewelleryDiscount);
    var neuPlusHealthcareRewards = Math.round(HealthcareRange * healthDiscount);
    var neuPlusFitnessRewards = Math.round(fitnessEntmtRange * fitnessDiscount);
    var neuPlusOtherRewards = Math.round(othereligibleCatRange * otherDiscount);

    // Calculate total rewards points earned in a year
    var totalRewards =
      neuPlusGroceryRewards +
      neuPlusElectronicRewards +
      neuPlusUtilityReward +
      neuPlusFashionRewards +
      neuPlusTravelRewards +
      neuPlusJewelleryRewards +
      neuPlusHealthcareRewards +
      neuPlusFitnessRewards +
      neuPlusOtherRewards;
    var totalAnnualRewards = totalRewards * 12;
    const expenses = [
      groceriesRewards,
      electronicSpends,
      utilityRewardsRange,
      fashionRewardsRange,
      travelSpends,
      jewelleryRange,
      HealthcareRange,
      fitnessEntmtRange,
      othereligibleCatRange
    ];

    const total = expenses.reduce((acc, curr) => acc + curr, 0);

    // Monthly Savings % of total monthly spends
    var perMonthlySave = (totalRewards / total) * 100;
    // var perAnnualSave = perMonthlySave * 12;
    var perAnnualSave = perMonthlySave;

    var AnnualSave = isNaN(perAnnualSave) ? 0 : perAnnualSave;

    document.getElementById("tataNeuInfinityPlusResult").innerHTML = total.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("totaltataNeuInfinityPlusResult").innerHTML = total.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("totalAnnualRewards").innerHTML = totalAnnualRewards.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("totalAnnualpercentRewards").innerHTML = AnnualSave.toFixed(1) + "%";
    document.getElementById("tataNeuInfinityGrocery").innerHTML = neuPlusGroceryRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("tataNeuInfinityElectronic").innerHTML = neuPlusElectronicRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("tataNeuInfinityUtility").innerHTML = neuPlusUtilityReward.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("tataNeuInfinityFashion").innerHTML = neuPlusFashionRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("tataNeuInfinityTravel").innerHTML = neuPlusTravelRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("tataNeuInfinityJewellery").innerHTML = neuPlusJewelleryRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("tataNeuInfinityHealth").innerHTML = neuPlusHealthcareRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
    document.getElementById("fitnessRewards").innerHTML = neuPlusFitnessRewards.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("otherEligibleRewards").innerHTML = neuPlusOtherRewards.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  } catch (error) {
    // console.log("Error in tataNeuInfinityGetValues: ", error);
  }
}

function resetValues() {

  const tataInfinityInputIds = ["#neuInfinitygroceriesRewards-Amt", "#neuInfinityelectronic-Amt", "#utilityRewards-Amt", "#fashionRewards-Amt", "#travelSpend-Amt", "#jewellery-Amt", "#healthcare-Amt", "#fitnessEntmt-Amt", "#othereligibleCat-Amt"];

  resetValuesMin(".cc_range_wrap", tataInfinityInputIds);
  initializeSliders(".cc_range_wrap", tataInfinityInputIds, tataNeuInfinityGetValues);

  tataNeuInfinityGetValues();  // Recalculate with reset values
  document.getElementById('saving-calc-section').style.display = 'none';
  document.getElementById('annualBenefits').style.display = 'none';
  document.getElementById('thirdClm').style.display = 'none';
}

document.getElementById('resetBtn')?.addEventListener('click', resetValues);

if (document.querySelector('.box-container.calculatorsWrapper')?.classList.contains('tataNeuInfinityCalc')) {
  if (document.querySelector('.tata-neu-infinity .calcTabs')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {
  // Initialize specific functionalities
  handleInputFocusBlur(".cc_wraper input", tataNeuInfinityGetValues);

  initializeSliders(".cc_range_wrap", ["#neuInfinitygroceriesRewards-Amt", "#neuInfinityelectronic-Amt", "#utilityRewards-Amt", "#fashionRewards-Amt", "#travelSpend-Amt", "#jewellery-Amt", "#healthcare-Amt", "#fitnessEntmt-Amt", "#othereligibleCat-Amt"], tataNeuInfinityGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  tataNeuInfinityGetValues();
  }
}

// //onclick events
// if (window.innerWidth > 991) {
//   document.getElementById('calculate-savings')?.addEventListener('click', function () {
//     document.getElementById('secndClm').style.display = 'none';
//     document.getElementById('saving-calc-section').style.display = 'block';
//     document.getElementById('annualBenefits').style.display = 'inline-flex';
//   });

//   document.getElementById('detailed-summary')?.addEventListener('click', function () {
//     document.getElementById('saving-calc-section').style.display = 'none';
//     document.getElementById('annualBenefits').style.display = 'none';
//     document.getElementById('secndClm').style.display = 'none';
//     document.getElementById('thirdClm').style.display = 'block';
//     document.getElementById('saving-detailed-section').style.display = 'block';
//   });
// }
//onclick events
if (window.innerWidth > 991) {
  document.getElementById('calculate-savings')?.addEventListener('click', function () {
    const inputs = document.querySelectorAll(
      ".tata-neu-infinity .cc_range_wrap .input_wrap input"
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
      setTimeout(() => {
        errorMessage.style.display = "none";
      }, 5000);
    } else {
      document.getElementById('secndClm').style.display = 'none';
      document.getElementById('saving-calc-section').style.display = 'block';
      document.getElementById('annualBenefits').style.display = 'inline-flex';
    }
  });

  document.getElementById('detailed-summary')?.addEventListener('click', function () {
    document.getElementById('saving-calc-section').style.display = 'none';
    document.getElementById('annualBenefits').style.display = 'none';
    document.getElementById('secndClm').style.display = 'none';
    document.getElementById('thirdClm').style.display = 'block';
    document.getElementById('saving-detailed-section').style.display = 'block';
  });
}

function getHeaderHeight() {
  const header = document.querySelector('.desktop-header');
  const headerLevel2 = document.querySelector('.desktop-header .submenu');
  const stickyBar = document.querySelector('.sticky-bar');
  const stickyNavigation = document.querySelector('.sticky-navigation');
  const careersNavigation = document.querySelector('.careers-navigation');
  const mobileHeader = document.querySelector('.header-mobile');

  const headerHeight = header ? header.offsetHeight : 0;
  const headerInnerHeight = headerLevel2 ? headerLevel2.offsetHeight : 0;
  const stickyBarHeight = stickyBar ? stickyBar.offsetHeight : 0;
  const mobileHeaderHeight = mobileHeader ? mobileHeader.offsetHeight : 0;
  const stickyNavigationHeight = stickyNavigation ? stickyNavigation.offsetHeight : 0;
  const careersNavigationHeight = careersNavigation ? careersNavigation.offsetHeight : 0;

  return headerHeight + headerInnerHeight + mobileHeaderHeight + stickyBarHeight + stickyNavigationHeight + careersNavigationHeight + 10;
}

function handleCalculateSavings() {
  const isMobile = window.innerWidth < 991;
  const savingCalcSection = document.getElementById('saving-calc-section');
  const annualBenefits = document.getElementById('annualBenefits');
  const totalSpendSection = document.getElementById('secndClm');
  const errorMessageIfZero = document.getElementById('errorMessageIfZero');
  // Check if all expenses are zero
  const expenses = [
    parseFloat(document.getElementById("neuInfinityelectronic-Amt")?.value.replace(/,/g, "")),
    parseFloat(document.getElementById("neuInfinitygroceriesRewards-Amt")?.value.replace(/,/g, "")),
    parseFloat(document.getElementById("utilityRewards-Amt")?.value.replace(/,/g, "")),
    parseFloat(document.getElementById("travelSpend-Amt")?.value.replace(/,/g, "")),
    parseFloat(document.getElementById("fashionRewards-Amt")?.value.replace(/,/g, "")),
    parseFloat(document.getElementById("jewellery-Amt")?.value.replace(/,/g, ""))
  ];
  const allZero = expenses.every(val => val === 0);
  if (allZero === true) {
    event.preventDefault();
    errorMessageIfZero.style.display = 'block';
    // errorMessageIfZero.textContent = "Please update your expenses";
    setTimeout(() => errorMessageIfZero.style.display = 'none', 3000);
    return;
  } else {
    errorMessageIfZero.style.display = 'none';
  }

  const headerHeight = getHeaderHeight();

  if (isMobile) {
    // For mobile screens
    // console.log(1);
    savingCalcSection.classList.add('active');
    savingCalcSection.style.maxHeight = '100%'; // Adjust maxHeight for animation
    savingCalcSection.style.display = 'block';
    annualBenefits.style.display = 'inline-flex';
    const sectionTop = savingCalcSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
    window.scrollTo({ top: sectionTop, behavior: 'smooth' });
  } else {
    // For larger screens
    totalSpendSection.style.display = 'none';
    savingCalcSection.classList.add('active');
    annualBenefits.classList.add('active');
    savingCalcSection.style.maxHeight = savingCalcSection.scrollHeight + 'px'; // Adjust maxHeight for animation
  }

  // GIF handling
  // const gifs = document.querySelectorAll('.one-time-gif');
  // gifs.forEach(gif => {
  //   const tempSrc = gif.getAttribute('temp-img');
  //   if (tempSrc) {
  //     gif.setAttribute('src', tempSrc);
  //   }

  //   gif.style.display = 'block';

  //   setTimeout(() => {
  //     gif.style.display = 'none';
  //     gif.setAttribute('temp-img', gif.getAttribute('src'));
  //     gif.removeAttribute('src');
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
  const savingCalcSection = document.getElementById('saving-calc-section');
  const savingDetailedSection = document.getElementById('thirdClm');
  const savingDetailedSectionMain = document.getElementById('saving-detailed-section');

  const headerHeight = getHeaderHeight();

  if (isMobile) {
    // For mobile screens
    savingDetailedSection.style.display = 'block';
    savingDetailedSection.classList.add('active');
    savingDetailedSectionMain.style.maxHeight = '100%'; // Adjust maxHeight for animation
    const sectionTop = savingDetailedSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
    window.scrollTo({ top: sectionTop, behavior: 'smooth' });
  } else {
    // For larger screens
    savingCalcSection.classList.remove('active'); // Hide calculation section
    savingDetailedSection.classList.add('active'); // Show detailed section
    savingDetailedSection.style.maxHeight = savingDetailedSection.scrollHeight + 'px'; // Adjust maxHeight for animation
  }
}

//float sticky section
const targetElement = document.querySelector('.calculatorsWrapper');

const checkScroll = () => {
  try {
    const rect = targetElement?.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const scrollPosition = window.scrollY;

    // Check if the element is in the viewport
    if (scrollPosition > targetElement.offsetTop || windowHeight > 725) {
      document.querySelector('#secndClm').classList.add('active');
    } else {
      document.querySelector('#secndClm').classList.remove('active');
    }
  } catch (error) {
    // console.log("Error in tata neu Infinity checkscroll: ", error);
  }
};

// Add scroll event listener
window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);
// Attach the event listeners
document.getElementById('calculate-savings')?.addEventListener('click', handleCalculateSavings);
document.getElementById('detailed-summary')?.addEventListener('click', handleDetailedSummary);

function scrollEventForCalc() {

  // Initialize specific functionalities
  handleInputFocusBlur(".cc_wraper input", tataNeuInfinityGetValues);

  initializeSliders(".cc_range_wrap", ["#neuInfinitygroceriesRewards-Amt", "#neuInfinityelectronic-Amt", "#utilityRewards-Amt", "#fashionRewards-Amt", "#travelSpend-Amt", "#jewellery-Amt", "#healthcare-Amt", "#fitnessEntmt-Amt", "#othereligibleCat-Amt"], tataNeuInfinityGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  tataNeuInfinityGetValues();

  window.removeEventListener("scroll", scrollEventForCalc);
}
}