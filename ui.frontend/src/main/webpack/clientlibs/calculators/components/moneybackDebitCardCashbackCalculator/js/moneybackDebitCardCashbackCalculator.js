import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, resetValuesMin } from "../../../js/calculatorsCommonScript";

if(document.querySelector(".calculatorsWrapper")?.classList.contains("moneybackDebitCalc")){
// Function to hide the error message
function hideErrorMessage() {
  const errorMessage = document.getElementById("errorMessageIfZero");
  if (errorMessage) {
    errorMessage.style.display = "none";
  }
}

// Define specific getValues function
function debitMoneybackGetValues() {
    const MBDCfuel = parseFloat(document.getElementById("MBDCfuel").value.replace(/,/g, "")) || 0;
    const MBDCapparel = parseFloat(document.getElementById("MBDCapparel").value.replace(/,/g, "")) || 0;
    const MBDCinsurance = parseFloat(document.getElementById("MBDCinsurance").value.replace(/,/g, "")) || 0;
    const MBDCeducation = parseFloat(document.getElementById("MBDCeducation").value.replace(/,/g, "")) || 0;
    const MBDCgrocery = parseFloat(document.getElementById("MBDCgrocery").value.replace(/,/g, "")) || 0;
    const MBDCsmartBuy = parseFloat(document.getElementById("MBDCsmartBuy").value.replace(/,/g, "")) || 0;
    const MBDCautoPayDc = parseFloat(document.getElementById("MBDCautoPayDc").value.replace(/,/g, "")) || 0;
  
  
  
    var MBDCCategoriesSum = Number(document.getElementById("MBDCSavings").getAttribute("MBDCCategoriesSum"));
    var MBDCSmartBuyCashback = Number(document.getElementById("MBDCSavings").getAttribute("MBDCSmartBuyCashback"));
    var MBDCAutoPayDcCashback= Number(document.getElementById("MBDCSavings").getAttribute("MBDCAutoPayDcCashback"));
    
    const totalInputSum =
      MBDCfuel +
      MBDCapparel +
      MBDCinsurance +
      MBDCeducation +
      MBDCgrocery +
      MBDCsmartBuy +
      MBDCautoPayDc
      ;
  
    var months = 12
    const fuelYearly = MBDCfuel * months;
    const apparelYearly = MBDCapparel * months;
    const insuranceYearly = MBDCinsurance * months;
    const educationYearly = MBDCeducation * months;
    const groceryYearly = MBDCgrocery * months;
    const smartBuyYearly = MBDCsmartBuy * months;
    const autoPayDcYearly = MBDCautoPayDc * months;
  
    const totalYearly =
      fuelYearly +
      apparelYearly +
      insuranceYearly +
      educationYearly +
      groceryYearly +
      smartBuyYearly +
      autoPayDcYearly
      ;
  
    //PDC CASHBACK LOGIC
    const fuelCashback = (MBDCfuel * 1) / 100;
    const apparelCashback = (MBDCapparel * 1) / 100;
    const insuranceCashback = (MBDCinsurance * 1) / 100;
    const educationCashback = (MBDCeducation * 1) / 100;
    const groceryCashback = (MBDCgrocery * 1) / 100;
    const smartBuyCashback = (MBDCsmartBuy * 5) / 100;
    const autoPayDcCashback = (MBDCautoPayDc * 5) / 100;
  
  
    const categoriesSum =
      fuelCashback +
      apparelCashback +
      insuranceCashback +
      educationCashback +
      groceryCashback
      ;
  
    // Function to hide elements with zero cashback
    const cashbackValues = [
      {spends:MBDCfuel,id:"MBDCfuelCashback"},
      {spends:MBDCapparel,id:"MBDCapparelCashback"},
      {spends:MBDCinsurance,id:"MBDCinsuranceCashback"},    
      {spends:MBDCeducation,id:"MBDCeducationCashback"},    
      {spends:MBDCgrocery,id:"MBDCgroceryCashback"},    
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
    
  
    // Calculate category cashback
    const categoryCashback = categoriesSum > MBDCCategoriesSum ? MBDCCategoriesSum : categoriesSum;
  
    const annualCategoryCashback =categoryCashback *months
  
    // Total PayZapp & SmartBuy Cashback
    const totalSmartBuyCashback =
      smartBuyCashback > MBDCSmartBuyCashback ? MBDCSmartBuyCashback : smartBuyCashback;
    const totalAutoPayDcCashback =
      autoPayDcCashback > MBDCAutoPayDcCashback ? MBDCAutoPayDcCashback : autoPayDcCashback;
  
      const annualTotalAutoPayDcCashback =totalAutoPayDcCashback *months
  
      const  annualTotalSmartBuyCashback =totalSmartBuyCashback *months
  
    const totalCashback =
      categoryCashback +
      totalSmartBuyCashback +
      totalAutoPayDcCashback
      ;
  
      const anuualTotalCashback=totalCashback *months
    
    document.getElementById("categoryCashback").innerHTML = annualCategoryCashback.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("totalSmartBuyCashback").innerHTML = annualTotalSmartBuyCashback.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("totalAutoPayCashback").innerHTML = annualTotalAutoPayDcCashback.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  
  
    document.getElementById('dMoneybackMonthlySpendsTotal').innerHTML = totalInputSum.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById('dMoneybackYearlyTotal').innerHTML = anuualTotalCashback.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    hideErrorMessage();
  }
  
  // function resetValuesToZero() {
  //   const inputIds = [
  //     "MBDCfuel",
  //     "MBDCapparel",
  //     "MBDCinsurance",
  //     "MBDCeducation",
  //     "MBDCgrocery",
  //     "MBDCsmartBuy",
  //     "MBDCautoPayDc"
  //   ];
  
  //   inputIds.forEach(id => {
  //     const input = document.getElementById(id);
  //     if (input) {
  //       input.value = 0;  // Reset value to 0
  //     }
  //   });
  
  //   initializeSliders(".cc_range_wrap", ["#MBDCfuel",
  //     "#MBDCapparel",
  //     "#MBDCinsurance",
  //     "#MBDCeducation",
  //     "#MBDCgrocery",
  //     "#MBDCsmartBuy",
  //     "#MBDCautoPayDc"], debitMoneybackGetValues);
  
  //   debitMoneybackGetValues();  // Recalculate with reset values
  //   document.getElementById('saving-calc-section').style.display = 'none';
  //   document.getElementById('anuallSaving').style.display = 'none';
  //   document.getElementById('thirdClm').style.display = 'none';
  // }
  
  function resetValues() {
  
    const moneyBackValues = ["#MBDCfuel",
      "#MBDCapparel",
      "#MBDCinsurance",
      "#MBDCeducation",
      "#MBDCgrocery",
      "#MBDCsmartBuy",
      "#MBDCautoPayDc"]
  
    resetValuesMin(".cc_range_wrap", moneyBackValues);
    initializeSliders(".cc_range_wrap", moneyBackValues, debitMoneybackGetValues);
  
    debitMoneybackGetValues();  // Recalculate with reset values
    document.getElementById('saving-calc-section').style.display = 'none';
    document.getElementById('annualBenefits').style.display = 'none';
    document.getElementById('thirdClm').style.display = 'none';
  }
  
  document.getElementById('moneybackDebitCardResetBtn').addEventListener('click', resetValues);

  if (document.querySelector('.calculatorsWrapper.moneybackDebitCalc .calcTabs')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  }
  else{
    // Initialize specific functionalities
  handleInputFocusBlur(".cc_wraper .inner_form_wrap input", debitMoneybackGetValues);
  
  initializeSliders(".cc_range_wrap", ["#MBDCfuel",
    "#MBDCapparel",
    "#MBDCinsurance",
    "#MBDCeducation",
    "#MBDCgrocery",
    "#MBDCsmartBuy",
    "#MBDCautoPayDc"], debitMoneybackGetValues);
  
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");
  
  // Initial values
  debitMoneybackGetValues();
  }
  
  
  
  //onclick events
  if (document.querySelector('.calculatorsWrapper')?.classList.contains('moneybackDebitCalc')) {

  if (window.innerWidth > 991) {
    document.getElementById('calculate-savings').addEventListener('click', function () {
  
      // Select all inputs inside .cc_range_wrap .input_wrap
      const inputs = document.querySelectorAll(".moneybackDebitCalc .cc_range_wrap .input_wrap input");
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
      // document.getElementById('saving-detailed-section').style.display = 'flex';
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
    const anuallSaving = document.getElementById('anuallSaving');
    const totalSpendSection = document.getElementById('total-mSpend-section');
    const secndClm = document.getElementById('secndClm');
    const errorMessageIfZero = document.getElementById('errorMessageIfZero');
    // Check if all expenses are zero
  
    const expenses = [
      parseFloat(document.getElementById("MBDCfuel").value.replace(/,/g, "")),
      parseFloat(document.getElementById("MBDCapparel").value.replace(/,/g, "")),
      parseFloat(document.getElementById("MBDCinsurance").value.replace(/,/g, "")),
      parseFloat(document.getElementById("MBDCeducation").value.replace(/,/g, "")),
      parseFloat(document.getElementById("MBDCgrocery").value.replace(/,/g, "")),
      parseFloat(document.getElementById("MBDCsmartBuy").value.replace(/,/g, "")),
      parseFloat(document.getElementById("MBDCautoPayDc").value.replace(/,/g, ""))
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
      anuallSaving.style.display = 'inline-flex';
      const sectionTop = savingCalcSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
      window.scrollTo({ top: sectionTop, behavior: 'smooth' });
    } else {
      // For larger screens
      totalSpendSection.style.display = 'none';
      secndClm.style.display = 'none';
      savingCalcSection.classList.add('active');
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
  
  
  // Attach event listeners to all input elements, including text inputs and range sliders
  document.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", hideErrorMessage); // For text inputs
  });
  
  document.querySelectorAll('input[type="range"]').forEach((slider) => {
    slider.addEventListener("input", hideErrorMessage); // For sliders
  });
}

function scrollEventForCalc() {
     // Initialize specific functionalities
  handleInputFocusBlur(".cc_wraper .inner_form_wrap input", debitMoneybackGetValues);
  
  initializeSliders(".cc_range_wrap", ["#MBDCfuel",
    "#MBDCapparel",
    "#MBDCinsurance",
    "#MBDCeducation",
    "#MBDCgrocery",
    "#MBDCsmartBuy",
    "#MBDCautoPayDc"], debitMoneybackGetValues);
  
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");
  
  // Initial values
  debitMoneybackGetValues();

    window.removeEventListener("scroll", scrollEventForCalc);
}
}