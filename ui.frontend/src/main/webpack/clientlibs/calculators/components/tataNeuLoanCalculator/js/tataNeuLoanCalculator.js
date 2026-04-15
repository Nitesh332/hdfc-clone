import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs,resetValuesMin } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
function tataNeoPlusGetValues() {
try {
  let groceriesRewards = parseFloat(document.getElementById("tataNeuGroceries-Amt").value.replace(/,/g, "")) || 0;
  let tataNeuElectronics = parseFloat(document.getElementById("tataNeuElectronics-Amt").value.replace(/,/g, "")) || 0;
  let tataNeuUtility = parseFloat(document.getElementById("tataNeuUtility-Amt").value.replace(/,/g, "")) || 0;
  let tataNeuFashion = parseFloat(document.getElementById("tataNeuFashion-Amt").value.replace(/,/g, "")) || 0;
  let tataNeuTravelHotel = parseFloat(document.getElementById("tataNeuTravelHotel-Amt").value.replace(/,/g, "")) || 0;
  let tataNeuJewelellery = parseFloat(document.getElementById("tataNeujewelellery-Amt").value.replace(/,/g, "")) || 0;
  let tataNeuHalthcare = parseFloat(document.getElementById("tataNeuHealthcare-Amt").value.replace(/,/g, "")) || 0;
  let tataNeuFitnessEnt = parseFloat(document.getElementById("tataNeuFitEntertainment-Amt").value.replace(/,/g, "")) || 0;
  let tataNeuOther = parseFloat(document.getElementById("tataNeuEligibleCategories-Amt").value.replace(/,/g, "")) || 0;

  function getDiscountPercent(id) {
    var element = document.getElementById(id);
    var discountPercent = element.getAttribute("data-discount-percent");
    return parseFloat(discountPercent) / 100;
  }

  // Calculate discount percentages from input elements or default values
  var groceryDiscount = getDiscountPercent("tataNeuGroceries-Amt");
  var electronicsDiscount = getDiscountPercent("tataNeuElectronics-Amt");
  var utilityDiscount = getDiscountPercent("tataNeuUtility-Amt");
  var fashionDiscount = getDiscountPercent("tataNeuFashion-Amt");
  var travelDiscount = getDiscountPercent("tataNeuTravelHotel-Amt");
  var jewelleryDiscount = getDiscountPercent("tataNeujewelellery-Amt");
  var healthcareDiscount = getDiscountPercent("tataNeuHealthcare-Amt");
  var fitnessDiscount = getDiscountPercent("tataNeuFitEntertainment-Amt");
  var otherDiscount = getDiscountPercent("tataNeuEligibleCategories-Amt");

  // Calculate rewards for each category based on max spends
  var neuPlusGroceryRewards = Math.round(groceriesRewards * groceryDiscount);
  var neuPlusFashionRewards = Math.round(tataNeuFashion * fashionDiscount);
  var neuPlusElectronicsRewards = Math.round(tataNeuElectronics * electronicsDiscount);
  var neuPlusTravelRewards = Math.round(tataNeuTravelHotel * travelDiscount);
  var neuPlusHealthcareRewards = Math.round(tataNeuHalthcare * healthcareDiscount);
  var neuPlusJewelleryRewards = Math.round(tataNeuJewelellery * jewelleryDiscount);
  var neuPlusFitnessRewards = Math.round(tataNeuFitnessEnt * fitnessDiscount);
  var neuPlusUtilityRewards = Math.round(tataNeuUtility * utilityDiscount);
  var neuPlusOtherRewards = Math.round(tataNeuOther * otherDiscount);

  // Calculate total rewards points earned in a year
  var tataNeuPlusTotalRewards =
    neuPlusGroceryRewards +
    neuPlusFashionRewards +
    neuPlusElectronicsRewards +
    neuPlusTravelRewards +
    neuPlusHealthcareRewards +
    neuPlusJewelleryRewards +
    neuPlusFitnessRewards +
    neuPlusUtilityRewards +
    neuPlusOtherRewards;
  const annualTataNeuPlusTotalRewards = tataNeuPlusTotalRewards * 12;
  const expenses = [
    groceriesRewards,
    tataNeuElectronics,
    tataNeuUtility,
    tataNeuFashion,
    tataNeuTravelHotel,
    tataNeuJewelellery,
    tataNeuHalthcare,
    tataNeuFitnessEnt,
    tataNeuOther
  ];

  const total = expenses.reduce((acc, curr) => acc + curr, 0);

  // Monthly Savings % of total monthly spends
  var perMonthlySave = (tataNeuPlusTotalRewards / total) * 100;

  var tataPlusAnnualSave = isNaN(perMonthlySave) ? 0 : perMonthlySave;
  document.getElementById("neuPlusGroceryRewards").innerHTML = neuPlusGroceryRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  document.getElementById("neuPlusElectronicsRewards").innerHTML = neuPlusElectronicsRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  document.getElementById("neuPlusUtilityRewards").innerHTML = neuPlusUtilityRewards.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("neuPlusFashionRewards").innerHTML = neuPlusFashionRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  document.getElementById("neuPlusTravelRewards").innerHTML = neuPlusTravelRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  document.getElementById("neuPlusJewelleryRewards").innerHTML = neuPlusJewelleryRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  document.getElementById("neuPlusHealthcareRewards").innerHTML = neuPlusHealthcareRewards.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("neuPlusFitnessRewards").innerHTML = neuPlusFitnessRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  document.getElementById("neuPlusOtherRewards").innerHTML = neuPlusOtherRewards.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("tataNeuPlusAnnualpercent").innerHTML = tataPlusAnnualSave.toFixed(1) + "%".toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("tataNeuPlusResult").innerHTML = total.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("totalTataNeuPlusResult").innerHTML = total.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("annualTataNeuPlusResult").innerHTML = annualTataNeuPlusTotalRewards.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
}catch (error) {
  // console.log("Error in tataNeoPlusGetValues: ", error);
}
}

function resetValuesToZero() {
  const inputIds = [
    "#tataNeuGroceries-Amt",
    "#tataNeuElectronics-Amt",
    "#tataNeuUtility-Amt",
    "#tataNeuFashion-Amt",
    "#tataNeuTravelHotel-Amt",
    "#tataNeujewelellery-Amt",
    "#tataNeuHealthcare-Amt",
    "#tataNeuFitEntertainment-Amt",
    "#tataNeuEligibleCategories-Amt"
  ];
  resetValuesMin(".cc_range_wrap", inputIds);

  initializeSliders(".cc_range_wrap", ["#tataNeuGroceries-Amt", "#tataNeuElectronics-Amt", "#tataNeuUtility-Amt", "#tataNeuTravelHotel-Amt", "#tataNeuFashion-Amt", "#tataNeujewelellery-Amt", "#tataNeuHealthcare-Amt", "#tataNeuFitEntertainment-Amt", "#tataNeuEligibleCategories-Amt"], tataNeoPlusGetValues);

  tataNeoPlusGetValues();  // Recalculate with reset values
  document.getElementById('saving-calc-section').style.display = 'none';
  document.getElementById('annualBenefits').style.display = 'none';
  document.getElementById('thirdClm').style.display = 'none';
}

document.getElementById('resetBtn')?.addEventListener('click', resetValuesToZero);


if (document.querySelector('.box-container.calculatorsWrapper')?.classList.contains('tataNeuPlusCalc')) {
  if (document.querySelector('.box-container.calculatorsWrapper.tataNeuPlusCalc .calcTabs')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {

    // Initialize specific functionalities
    handleInputFocusBlur(".cc_wraper input", tataNeoPlusGetValues);
    initializeSliders(".cc_range_wrap", ["#tataNeuGroceries-Amt", "#tataNeuElectronics-Amt", "#tataNeuUtility-Amt", "#tataNeuFashion-Amt", "#tataNeuTravelHotel-Amt", "#tataNeujewelellery-Amt", "#tataNeuHealthcare-Amt", "#tataNeuFitEntertainment-Amt", "#tataNeuEligibleCategories-Amt"], tataNeoPlusGetValues);
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    tataNeoPlusGetValues();

  }

//onclick events
if (window.innerWidth > 991) {
  document.getElementById('calculate-savings')?.addEventListener('click', function () {
    const inputs = document.querySelectorAll(
      ".tataNeuPlusCalc .cc_range_wrap .input_wrap input"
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
  const errorMessageIfZero = document.getElementById('errorMessageIfZero');
  const annualBenefits = document.getElementById('annualBenefits');
  const totalSpendSection = document.getElementById('secndClm');
  // Check if all expenses are zero
  const expenses = [
    parseFloat(document.getElementById("tataNeuGroceries-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("tataNeuElectronics-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("tataNeuUtility-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("tataNeuFashion-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("tataNeuTravelHotel-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("tataNeujewelellery-Amt").value.replace(/,/g, ""))
  ];
  const allZero = expenses.every(val => val === 0);
  if (allZero === true) {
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
  try{
  const rect = targetElement?.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  const scrollPosition = window.scrollY;

  // Check if the element is in the viewport
  if (scrollPosition > targetElement.offsetTop || windowHeight > 725) {
    document.querySelector('#secndClm').classList.add('active');
  } else {
    document.querySelector('#secndClm').classList.remove('active');
  }
}catch(error){
  // console.log("Error in tata neu plus checkscroll: ", error);
}
};

// Add scroll event listener
window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);
// Attach the event listeners
document.getElementById('calculate-savings')?.addEventListener('click', handleCalculateSavings);
document.getElementById('detailed-summary')?.addEventListener('click', handleDetailedSummary);
}

function scrollEventForCalc() {

  // Initialize specific functionalities
  handleInputFocusBlur(".cc_wraper input", tataNeoPlusGetValues);
  initializeSliders(".cc_range_wrap", ["#tataNeuGroceries-Amt", "#tataNeuElectronics-Amt", "#tataNeuUtility-Amt", "#tataNeuFashion-Amt", "#tataNeuTravelHotel-Amt", "#tataNeujewelellery-Amt", "#tataNeuHealthcare-Amt", "#tataNeuFitEntertainment-Amt", "#tataNeuEligibleCategories-Amt"], tataNeoPlusGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  tataNeoPlusGetValues();
  window.removeEventListener("scroll", scrollEventForCalc);
}