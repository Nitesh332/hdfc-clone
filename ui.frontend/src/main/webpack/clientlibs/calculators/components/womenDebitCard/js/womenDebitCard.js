import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, resetValuesMin } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
if(document.querySelector(".calculatorsWrapper")?.classList.contains("womenDebitCardCalc")){
// Define specific getValues function
function womenDebitCardGetValues() {
  const months = 12
  let womenTelecomRewards = parseFloat(document.getElementById("womenTelecom-Amt").value.replace(/,/g, "")) || 0;
  let womenGroceriesSpend = parseFloat(document.getElementById("women-Groceries-Amt").value.replace(/,/g, "")) || 0;
  let womenresturantSpend = parseFloat(document.getElementById("womenResturant-Amt").value.replace(/,/g, "")) || 0;
  let womesPayzapSmartbuySpend = parseFloat(document.getElementById("womes-PayzapSmartbuy-Amt").value.replace(/,/g, "")) || 0;
  let womenAutopaySpends = parseFloat(document.getElementById("womenAutopaySpend-Amt").value.replace(/,/g, "")) || 0;
  let womenAppareEntertainmentSpend = parseFloat(document.getElementById("women-apparel-Amt").value.replace(/,/g, "")) || 0;



  const womenTelecomValue1 = Number(document.getElementById("womenTelecom-Amt").getAttribute("data-discount-percent")) / 100;
  const womenTelecomValue2 = Number(document.getElementById("womenTelecom-Amt").getAttribute("data-discount-value"));

  const womenGroceriesvalue1 = Number(document.getElementById("women-Groceries-Amt").getAttribute("data-discount-percent")) / 100;
  const womenGroceriesvalue2 = Number(document.getElementById("women-Groceries-Amt").getAttribute("data-discount-value"));


  const womenResturantValue1 = Number(document.getElementById("womenResturant-Amt").getAttribute("data-discount-percent")) / 100;
  const womenResturantValue2 = Number(document.getElementById("womenResturant-Amt").getAttribute("data-discount-value"));


  const womesPayzapSmartbuyValue1 = Number(document.getElementById("womes-PayzapSmartbuy-Amt").getAttribute("data-discount-percent")) / 100;
  const womesPayzapSmartbuyValue2 = Number(document.getElementById("womes-PayzapSmartbuy-Amt").getAttribute("data-discount-value"));


  const womenAutopaySpendValue1 = Number(document.getElementById("womenAutopaySpend-Amt").getAttribute("data-discount-percent")) / 100;
  const womenAutopaySpendValue2 = Number(document.getElementById("womenAutopaySpend-Amt").getAttribute("data-discount-value"));



  const womenapparelValue1 = Number(document.getElementById("women-apparel-Amt").getAttribute("data-discount-percent")) / 100;
  const womenapparelValue2 = Number(document.getElementById("women-apparel-Amt").getAttribute("data-discount-value"));





  const utilityCashback = (womenTelecomRewards * womenTelecomValue1) / womenTelecomValue2;
  const grocerySuperMarketCashback = (womenGroceriesSpend * womenGroceriesvalue1) / womenGroceriesvalue2;
  const restaurantCashback = (womenresturantSpend * womenResturantValue1) / womenResturantValue2;
  const apparelEntertainmentCashback = (womenAppareEntertainmentSpend * womenapparelValue1) / womenapparelValue2;
  const smartBuyCashback = (womesPayzapSmartbuySpend * womesPayzapSmartbuyValue1) / womesPayzapSmartbuyValue2;
  const autoPayDcCashback = (womenAutopaySpends * womenAutopaySpendValue1) / womenAutopaySpendValue2;


  //   var defaultDiscounts = {
  //     grocery: 10,
  //     electronics: 10,
  //     utility: 5,
  //     fashion: 10,
  //     travel: 10,
  //     jewellery: 5,
  //     healthcare: 10,
  //     fitness: 5,
  //     other: 1.5
  //   };

  //   function getDiscountPercent(id, category) {
  //     var element = document.getElementById(id);
  //     var discountPercent = element.getAttribute("data-discount-percent");
  //     return discountPercent ? parseFloat(discountPercent) / 100 : defaultDiscounts[category] / 100;
  //   }

  // Calculate discount percentages from input elements or default values
  //   var groceryDiscount = getDiscountPercent("womenTelecom-Amt", "grocery");
  //   var electronicDiscount = getDiscountPercent("women-Groceries-Amt", "electronics");
  //   var utilityRewardDiscount = getDiscountPercent("womenResturant-Amt", "utility");
  //   var fashionDiscount = getDiscountPercent("womes-PayzapSmartbuy-Amt", "fashion");
  //   var travelDiscount = getDiscountPercent("womenAutopaySpend-Amt", "travel");
  //   var jewelleryDiscount = getDiscountPercent("women-apparel-Amt", "jewellery");
  //   var healthDiscount = getDiscountPercent("healthcare-Amt", "healthcare");
  //   var fitnessDiscount = getDiscountPercent("fitnessEntmt-Amt", "fitness");
  //   var otherDiscount = getDiscountPercent("othereligibleCat-Amt", "other");


  // Calculate rewards for each category based on max spends
  //   var neuPlusGroceryRewards = Math.round(womenTelecomRewards * groceryDiscount);
  //   var neuPlusElectronicRewards = Math.round(womenGroceriesSpend * electronicDiscount);
  //   var neuPlusUtilityReward = Math.round(womenresturantSpend * utilityRewardDiscount);
  //   var neuPlusFashionRewards = Math.round(womesPayzapSmartbuySpend * fashionDiscount);
  //   var neuPlusTravelRewards = Math.round(womenAutopaySpends * travelDiscount);
  //   var neuPlusJewelleryRewards = Math.round(womenAppareEntertainmentSpend * jewelleryDiscount);
  //   var neuPlusHealthcareRewards = Math.round(HealthcareRange * healthDiscount);
  //   var neuPlusFitnessRewards = Math.round(fitnessEntmtRange * fitnessDiscount);
  //   var neuPlusOtherRewards = Math.round(othereligibleCatRange * otherDiscount);



  // Calculate total rewards points earned in a year
  //   var totalRewards =
  //     neuPlusGroceryRewards +
  //     neuPlusElectronicRewards +
  //     neuPlusUtilityReward +
  //     neuPlusFashionRewards +
  //     neuPlusTravelRewards +
  //     neuPlusJewelleryRewards 




  //   var totalAnnualRewards = totalRewards * 12;


  const expenses = [
    womenTelecomRewards,
    womenGroceriesSpend,
    womenresturantSpend,
    womesPayzapSmartbuySpend,
    womenAutopaySpends,
    womenAppareEntertainmentSpend,

  ];

  const total = expenses.reduce((acc, curr) => acc + curr, 0);



  // 


  const categoriesSum =
    utilityCashback +
    grocerySuperMarketCashback +
    restaurantCashback +
    apparelEntertainmentCashback


  // Calculate category cashback
  const categoryCashbackValue1 = Number(document.getElementById("womenSavings").getAttribute("categoryCashbackValue1"))
  const categoryCashback = categoriesSum > categoryCashbackValue1 ? categoryCashbackValue1 : categoriesSum;


  // Total PayZapp & SmartBuy Cashback

  const totalSmartBuyCashbackValue1 = Number(document.getElementById("womenSavings").getAttribute("totalSmartBuyCashbackValue1"))
  const totalSmartBuyCashback =
    smartBuyCashback > totalSmartBuyCashbackValue1 ? totalSmartBuyCashbackValue1 : smartBuyCashback;

  const totalAutoPayDcCashbackValue1 = Number(document.getElementById("womenSavings").getAttribute("totalAutoPayDcCashbackValue1"))
  const totalAutoPayDcCashback =
    autoPayDcCashback > totalAutoPayDcCashbackValue1 ? totalAutoPayDcCashbackValue1 : autoPayDcCashback;
  const totalCashback =
    (categoryCashback +
      totalSmartBuyCashback +
      totalAutoPayDcCashback) * months


  const annualTotalcategoryCashback = categoryCashback * months
  const annualTotalSmartBuyCashback = totalSmartBuyCashback * months
  const annualTotalAutoPayDcCashback = totalAutoPayDcCashback * months



  // const totalSavings = ((totalCashback / total) * 100).toFixed(2);



  // Function to hide elements with zero cashback
  const cashbackValues = [
    { spends: utilityCashback, id: "utilityCashback" },
    { spends: grocerySuperMarketCashback, id: "grocerySuperMarketCashback" },
    { spends: restaurantCashback, id: "restaurantCashback" },
    { spends: apparelEntertainmentCashback, id: "apparelEntertainmentCashback" }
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




  document.getElementById("womenDebitCardResult").innerHTML = total.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  document.getElementById("totalAnnualRewards").innerHTML = totalCashback.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("totalcategoryCashback").innerHTML = annualTotalcategoryCashback.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("totalSmartBuyCashback").innerHTML = annualTotalSmartBuyCashback.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("totalAutoPayDcCashback").innerHTML = annualTotalAutoPayDcCashback.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  hideErrorMessage();
}


function resetValues() {

  const tataInfinityInputIds = ["#womenTelecom-Amt", "#women-Groceries-Amt", "#womenResturant-Amt", "#women-apparel-Amt", "#womes-PayzapSmartbuy-Amt", "#womenAutopaySpend-Amt"]

  resetValuesMin(".cc_range_wrap", tataInfinityInputIds);
  initializeSliders(".cc_range_wrap", tataInfinityInputIds, womenDebitCardGetValues);

  womenDebitCardGetValues();  // Recalculate with reset values
  document.getElementById('saving-calc-section').style.display = 'none';
  document.getElementById('annualBenefits').style.display = 'none';
  document.getElementById('thirdClm').style.display = 'none';
}

document.getElementById('womenDebitCardResetBtn').addEventListener('click', resetValues);


//   debugger


if (document.querySelector('.calculatorsWrapper.womenDebitCardCalc .calcTabs')?.dataset.calclazy == 'false') {
  window.addEventListener("scroll", scrollEventForCalc);
} else {
  // Initialize specific functionalities
  handleInputFocusBlur(".cc_wraper input", womenDebitCardGetValues);
  
  initializeSliders(".cc_range_wrap", ["#womenTelecom-Amt", "#women-Groceries-Amt", "#womenResturant-Amt", "#women-apparel-Amt", "#womes-PayzapSmartbuy-Amt", "#womenAutopaySpend-Amt",], womenDebitCardGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");
  
  // Initial values
  womenDebitCardGetValues();
}






//onclick events
if (window.innerWidth > 991) {



  // document.getElementById('calculate-savings').addEventListener('click', function () {
  //   document.getElementById('secndClm').style.display = 'none';
  //   document.getElementById('saving-calc-section').style.display = 'block';
  //   document.getElementById('annualBenefits').style.display = 'inline-flex';
  // });

  document
    .getElementById("calculate-savings")
    .addEventListener("click", function () {
      // Select all inputs inside .businessDCard .cc_range_wrap .input_wrap
      const inputs = document.querySelectorAll(
        ".womenDebitCardCalc .cc_range_wrap .input_wrap input"
      );
      let allZero = true;

      // Check if all inputs are zero
      inputs.forEach((input) => {
        if (parseFloat(input.value) !== 0) {
          allZero = false;
        }
      });
      const errorMessage = document.getElementById("errorMessageIfZero");
      if (allZero) {
        // Prevent further action
        event.preventDefault();

        // Show error message

        errorMessage.style.display = "block";

        // Hide the error message after 5 seconds
        // setTimeout(() => {

        // }, 5000);
      } else {
        errorMessage.style.display = "none";
        document.getElementById("total-mSpend-section").style.display = "none";
        document.getElementById("secndClm").style.display = "none";
        document.getElementById("saving-calc-section").style.display = "block";
        document.getElementById("annualBenefits").style.display = "inline-flex";
      }
    });

  document.getElementById('detailed-summary').addEventListener('click', function () {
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
    parseFloat(document.getElementById("women-Groceries-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("womenTelecom-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("womenResturant-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("womenAutopaySpend-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("womes-PayzapSmartbuy-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("women-apparel-Amt").value.replace(/,/g, ""))
  ];
  const allZero = expenses.every(val => val === 0);
  if (allZero === true) {
    errorMessageIfZero.style.display = 'block';
    // errorMessageIfZero.textContent = "Please update your expenses";
    // setTimeout(() => errorMessageIfZero.style.display = 'none', 3000);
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
  const rect = targetElement.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  const scrollPosition = window.scrollY;

  // Check if the element is in the viewport
  if (scrollPosition > targetElement.offsetTop || windowHeight > 725) {
    document.querySelector('#secndClm').classList.add('active');
  } else {
    document.querySelector('#secndClm').classList.remove('active');
  }
};

// Add scroll event listener
window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);
// Attach the event listeners
document.getElementById('calculate-savings').addEventListener('click', handleCalculateSavings);
document.getElementById('detailed-summary').addEventListener('click', handleDetailedSummary);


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
    handleInputFocusBlur(".cc_wraper input", womenDebitCardGetValues);
  
    initializeSliders(".cc_range_wrap", ["#womenTelecom-Amt", "#women-Groceries-Amt", "#womenResturant-Amt", "#women-apparel-Amt", "#womes-PayzapSmartbuy-Amt", "#womenAutopaySpend-Amt",], womenDebitCardGetValues);
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");
    
    // Initial values
    womenDebitCardGetValues();
}
}