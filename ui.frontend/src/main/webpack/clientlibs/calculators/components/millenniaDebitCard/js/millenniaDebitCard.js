import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, resetValuesMin } from "../../../js/calculatorsCommonScript";
if(document.querySelector('.calculatorsWrapper')?.classList.contains('mdcCalc')){
// Define specific getValues function
function milleniaDebitCardGetValues() {

  let onlineSpends  = parseFloat(document.getElementById("mdconlinespends-Amt").value.replace(/,/g, "")) || 0;
  let offlineSpends  = parseFloat(document.getElementById("mdcOfflinespends-Amt").value.replace(/,/g, "")) || 0;
  let smartBuy  = parseFloat(document.getElementById("mdcPayzapp-Amt").value.replace(/,/g, "")) || 0;
  let walletSpends  = parseFloat(document.getElementById("mdcWallets-Amt").value.replace(/,/g, "")) || 0;
  let autoPayDc  = parseFloat(document.getElementById("mdcAutopay-Amt").value.replace(/,/g, "")) || 0;

  const totalInputSum = onlineSpends + offlineSpends + walletSpends + smartBuy + autoPayDc;
  const debitmilleniaannualspends = totalInputSum * 12;

  //PDC CASHBACK LOGIC
  const onlineCashback = (onlineSpends * 2.5) / 100;
  const offlineCashback = (offlineSpends * 1) / 100;
  const walletCashback = (walletSpends * 1) / 100;
  // const apparelEntertainmentCashback = (apparelEntertainment * 0.5) / 100;
  const smartBuyCashback = (smartBuy * 5) / 100;
  const autoPayDcCashback = (autoPayDc * 5) / 100;

  const categoriesSum =
    onlineCashback +
    offlineCashback +
    walletCashback;

  // Calculate category cashback
  const categoryCashback = categoriesSum > 400 ? 400 : categoriesSum;

  // Total PayZapp & SmartBuy Cashback
  const totalSmartBuyCashback =
    smartBuyCashback > 1000 ? 1000 : smartBuyCashback;
  const totalAutoPayDcCashback =
    autoPayDcCashback > 150 ? 150 : autoPayDcCashback;
  const totalCashback =
    categoryCashback +
    totalSmartBuyCashback +
    totalAutoPayDcCashback;
  const debitmilleniaannualbenefits = totalCashback * 12;
  const totalSavings = ((totalCashback / totalInputSum) * 100).toFixed(2);

  // console.log(
  //   categoryCashback,
  //   totalSmartBuyCashback,
  //   totalAutoPayDcCashback
  // );
  // console.log("totalCashback",totalCashback);
  // console.log("totalSavings",totalSavings);
  // console.log("totalSavings",totalSavings);
  // console.log("totalSavings",totalSavings);


  ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  // var defaultDiscounts = {
  //   grocery: 10,
  //   electronics: 10,
  //   utility: 5,
  //   fashion: 10,
  //   travel: 10,
  //   jewellery: 5,
  //   healthcare: 10,
  //   fitness: 5,
  //   other: 1.5
  // };

  // function getDiscountPercent(id, category) {
  //   var element = document.getElementById(id);
  //   var discountPercent = element.getAttribute("data-discount-percent");
  //   return discountPercent ? parseFloat(discountPercent) / 100 : defaultDiscounts[category] / 100;
  // }

  // // Calculate discount percentages from input elements or default values
  // var groceryDiscount = getDiscountPercent("mdconlinespends-Amt", "grocery");
  // var electronicDiscount = getDiscountPercent("mdcOfflinespends-Amt", "electronics");
  // var utilityRewardDiscount = getDiscountPercent("mdcPayzapp-Amt", "utility");
  // var fashionDiscount = getDiscountPercent("mdcWallets-Amt", "fashion");
  // var travelDiscount = getDiscountPercent("mdcAutopay-Amt", "travel");
  // var jewelleryDiscount = getDiscountPercent("jewellery-Amt", "jewellery");
  // var healthDiscount = getDiscountPercent("healthcare-Amt", "healthcare");
  // var fitnessDiscount = getDiscountPercent("fitnessEntmt-Amt", "fitness");
  // var otherDiscount = getDiscountPercent("othereligibleCat-Amt", "other");


  // // Calculate rewards for each category based on max spends
  // var neuPlusGroceryRewards = Math.round(groceriesRewards * groceryDiscount);
  // var neuPlusElectronicRewards = Math.round(electronicSpends * electronicDiscount);
  // var neuPlusUtilityReward = Math.round(utilityRewardsRange * utilityRewardDiscount);
  // var neuPlusFashionRewards = Math.round(fashionRewardsRange * fashionDiscount);
  // var neuPlusTravelRewards = Math.round(travelSpends * travelDiscount);
  // var neuPlusJewelleryRewards = Math.round(jewelleryRange * jewelleryDiscount);
  // var neuPlusHealthcareRewards = Math.round(HealthcareRange * healthDiscount);
  // var neuPlusFitnessRewards = Math.round(fitnessEntmtRange * fitnessDiscount);
  // var neuPlusOtherRewards = Math.round(othereligibleCatRange * otherDiscount);



  // // Calculate total rewards points earned in a year
  // var totalRewards =
  //   neuPlusGroceryRewards +
  //   neuPlusElectronicRewards +
  //   neuPlusUtilityReward +
  //   neuPlusFashionRewards +
  //   neuPlusTravelRewards +
  //   neuPlusJewelleryRewards +
  //   neuPlusHealthcareRewards +
  //   neuPlusFitnessRewards +
  //   neuPlusOtherRewards;



  // var totalAnnualRewards = totalRewards * 12;


  // const expenses = [
  //   groceriesRewards,
  //   electronicSpends,
  //   utilityRewardsRange,
  //   fashionRewardsRange,
  //   travelSpends,
  //   jewelleryRange,
  //   HealthcareRange,
  //   fitnessEntmtRange,
  //   othereligibleCatRange
  // ];

  // const total = expenses.reduce((acc, curr) => acc + curr, 0);

  // // Monthly Savings % of total monthly spends
  // var perMonthlySave = (totalRewards / total) * 100;
  // // var perAnnualSave = perMonthlySave * 12;
  // var perAnnualSave = perMonthlySave;

  // var AnnualSave = isNaN(perAnnualSave) ? 0 : perAnnualSave;

  // Function to hide elements with zero cashback
  const cashbackValues = [
    {spends:onlineSpends,id:"mdconlinespends"},
    {spends:offlineSpends,id:"mdcOfflinespends"},
    {spends:walletSpends,id:"mdcWallets"}    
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




  document.getElementById("mcdResult").innerHTML = totalInputSum.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  // document.getElementById("totaltataNeuInfinityPlusResult").innerHTML = debitmilleniaannualspends.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  document.getElementById("mcdannualSavings").innerHTML = debitmilleniaannualbenefits.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  // document.getElementById("totalAnnualpercentRewards").innerHTML = totalSavings + "%";
  document.getElementById("mcdTotalCashbackResult").innerHTML = (categoryCashback * 12).toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("mcdPayzappResult").innerHTML = (totalSmartBuyCashback * 12).toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  document.getElementById("mcdAutopayResult").innerHTML = (totalAutoPayDcCashback * 12).toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  // document.getElementById("tataNeuInfinityFashion").innerHTML = neuPlusFashionRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  // document.getElementById("tataNeuInfinityTravel").innerHTML = neuPlusTravelRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  // document.getElementById("tataNeuInfinityJewellery").innerHTML = neuPlusJewelleryRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  // document.getElementById("tataNeuInfinityHealth").innerHTML = neuPlusHealthcareRewards.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
  // document.getElementById("fitnessRewards").innerHTML = neuPlusFitnessRewards.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  // document.getElementById("otherEligibleRewards").innerHTML = neuPlusOtherRewards.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  hideErrorMessage()
}


function resetValues() {

  const tataInfinityInputIds = ["#mdconlinespends-Amt", "#mdcOfflinespends-Amt",  "#mdcWallets-Amt", "#mdcPayzapp-Amt", "#mdcAutopay-Amt"]

  resetValuesMin(".cc_range_wrap", tataInfinityInputIds);
  initializeSliders(".cc_range_wrap", tataInfinityInputIds, milleniaDebitCardGetValues);

  milleniaDebitCardGetValues();  // Recalculate with reset values
  document.getElementById('saving-calc-section').style.display = 'none';
  document.getElementById('annualBenefits').style.display = 'none';
  document.getElementById('thirdClm').style.display = 'none';
}

document.getElementById('tataInfinityResetBtn').addEventListener('click', resetValues);


//   debugger

// Initialize specific functionalities
handleInputFocusBlur(".cc_wraper input", milleniaDebitCardGetValues);

initializeSliders(".cc_range_wrap", ["#mdconlinespends-Amt", "#mdcOfflinespends-Amt",  "#mdcWallets-Amt", "#mdcPayzapp-Amt", "#mdcAutopay-Amt"], milleniaDebitCardGetValues);
validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");

// Initial values
milleniaDebitCardGetValues();






//onclick events
if (window.innerWidth > 991) {

  document
      .getElementById("calculate-savings")
      .addEventListener("click", function () {
        // Select all inputs inside .businessDCard .cc_range_wrap .input_wrap
        const inputs = document.querySelectorAll(
          ".mdcCalc .cc_range_wrap .input_wrap input"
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
    parseFloat(document.getElementById("mdcOfflinespends-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("mdconlinespends-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("mdcPayzapp-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("mdcAutopay-Amt").value.replace(/,/g, "")),
    parseFloat(document.getElementById("mdcWallets-Amt").value.replace(/,/g, ""))
    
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
  const gifs = document.querySelectorAll('.one-time-gif');
  gifs.forEach(gif => {
    const tempSrc = gif.getAttribute('temp-img');
    if (tempSrc) {
      gif.setAttribute('src', tempSrc);
    }

    gif.style.display = 'block';

    setTimeout(() => {
      gif.style.display = 'none';
      gif.setAttribute('temp-img', gif.getAttribute('src'));
      gif.removeAttribute('src');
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
}