import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs } from "../../../js/calculatorsCommonScript";
if (document.querySelector(".calculatorsWrapper")?.classList.contains("upiCalc")) {
  // Function to hide the error message
  function hideErrorMessage() {
    const errorMessage = document.getElementById("errorMessageIfZero");
    if (errorMessage) {
      errorMessage.style.display = "none";
    }
  }

  // Define specific getValues function
  function upiGetValues() {

    let payZapMonthlySpends = parseFloat(document.getElementById("payzapMonthlySpends").value.replace(/,/g, "")) || 0;
    let utilityMonthlySpends = parseFloat(document.getElementById("utilityMonthlySpends").value.replace(/,/g, "")) || 0;
    let apparelMonthlySpends = parseFloat(document.getElementById("apparelMonthlySpends").value.replace(/,/g, "")) || 0;


    let monthlySpendsTotal = payZapMonthlySpends + utilityMonthlySpends + apparelMonthlySpends;

    var months = 12

    let cashPointValue = 0.25;
    // let payZapYearlySpends = payZapMonthlySpends * months;
    // let utilityYearlySpends = utilityMonthlySpends * months;
    // let apparelYearlySpends = apparelMonthlySpends * months;


    // let yearlySpendTotal = payZapYearlySpends + utilityYearlySpends + apparelYearlySpends;


    // Calculate PayZap Cashpoints
    let payZapCashpoints = payZapMonthlySpends * 0.03;
    if (payZapCashpoints > 500) {
      payZapCashpoints = 500;
    }

    // Calculate Utility Cashpoints
    let utilityCashpoints = utilityMonthlySpends * 0.02;

    if (utilityCashpoints > 500) {
      utilityCashpoints = 500;
    }

    // Calculate Apparel Cashpoints
    let apparelCashpoints = apparelMonthlySpends * 0.01;
    if (apparelCashpoints > 500) {
      apparelCashpoints = 500;
    }

    let cashpointsTotal = (payZapCashpoints + utilityCashpoints + apparelCashpoints) * months;

    let payZapYearlyCashpoints = payZapCashpoints * months * cashPointValue;
    let utilityYearlyCashpoints = utilityCashpoints * months * cashPointValue;
    let apparelYearlyCashpoints = apparelCashpoints * months * cashPointValue;

    let cashpointsTotalYearly = payZapYearlyCashpoints + utilityYearlyCashpoints + apparelYearlyCashpoints;


    document.getElementById("upimonthlySpendsTotal").innerHTML = monthlySpendsTotal.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("upiyearlySpendTotal").innerHTML = cashpointsTotalYearly.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("payzapYearlySpends").innerHTML = payZapYearlyCashpoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("utilityYearlySpends").innerHTML = utilityYearlyCashpoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("apparelYearlySpends").innerHTML = apparelYearlyCashpoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("payZapCashpoints").innerHTML = payZapCashpoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("utilityCashpoints").innerHTML = utilityCashpoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("apparelCashpoints").innerHTML = apparelCashpoints.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById("cashpointsTotal").innerHTML = cashpointsTotal.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");

    hideErrorMessage();
  }

  function resetValuesToZero() {
    const inputIds = [
      "payzapMonthlySpends",
      "utilityMonthlySpends",
      "apparelMonthlySpends",

    ];

    inputIds.forEach(id => {
      const input = document.getElementById(id);
      if (input) {
        input.value = 0;  // Reset value to 0
      }
    });

    initializeSliders(".cc_range_wrap", ["#payzapMonthlySpends", "#utilityMonthlySpends", "#apparelMonthlySpends"], upiGetValues);

    upiGetValues();  // Recalculate with reset values
    document.getElementById('saving-calc-section').style.display = 'none';
    document.getElementById('anuallSaving').style.display = 'none';
    document.getElementById('thirdClm').style.display = 'none';
  }

  document.getElementById('resetBtn')?.addEventListener('click', resetValuesToZero);
  if (document.querySelector('.calculatorsWrapper.upiCalc .calcTabs')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {
    // Initialize specific functionalities
    handleInputFocusBlur(".cc_wraper .inner_form_wrap input", upiGetValues);

    initializeSliders(".cc_range_wrap", ["#payzapMonthlySpends", "#utilityMonthlySpends", "#apparelMonthlySpends"], upiGetValues);

    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    upiGetValues();
  }

  //onclick events
  if (document.querySelector('.calculatorsWrapper')?.classList.contains('upiCalc')) {
    if (window.innerWidth > 991) {
      document.getElementById('calculate-savings').addEventListener('click', function () {

        // Select all inputs inside .cc_range_wrap .input_wrap
        const inputs = document.querySelectorAll(".upiCalc .cc_range_wrap .input_wrap input");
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
        parseFloat(document.getElementById("payzapMonthlySpends").value.replace(/,/g, "")),
        parseFloat(document.getElementById("utilityMonthlySpends").value.replace(/,/g, "")),
        parseFloat(document.getElementById("apparelMonthlySpends").value.replace(/,/g, "")),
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
    handleInputFocusBlur(".cc_wraper .inner_form_wrap input", upiGetValues);

    initializeSliders(".cc_range_wrap", ["#payzapMonthlySpends", "#utilityMonthlySpends", "#apparelMonthlySpends"], upiGetValues);

    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    upiGetValues();
  }
}
