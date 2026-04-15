import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs,resetValuesMin } from "../../../js/calculatorsCommonScript";

// Define specific getValues function
if(document.querySelector(".calculatorsWrapper")?.classList.contains("shoppersBlackCalc")){
function ssBlackGetValues() {

  const months = 12;

  let ssBlackSpends =
    parseFloat(
      document.getElementById("ssBlackSpends-Amt").value.replace(/,/g, "")
    ) || 0;
  let ssBlackOtherSpend =
    parseFloat(
      document.getElementById("ssBlackOtherSpend-Amt").value.replace(/,/g, "")
    ) || 0;

  var ssBlackWelcomeVoucher = Number(document.getElementById("ssBlackSavings").getAttribute("ssBlackWelcomeVoucher"));
  var ssBlackMembership = Number(document.getElementById("ssBlackSavings").getAttribute("ssBlackMembership"));
  var ssBlackWeekendOffer = Number(document.getElementById("ssBlackSavings").getAttribute("ssBlackWeekendOffer"));
  var ssBAnnualPercentage = Number(document.getElementById("ssBlackSavings").getAttribute("ssBAnnualPercentage"));
  var ssBAnnualOSpend = Number(document.getElementById("ssBlackSavings").getAttribute("ssBAnnualOSpend"));
  var ssBlackDomesticLounge = Number(document.getElementById('ssBlackSavings').getAttribute('ssBlackDomesticLounge')) * 16;
  var ssBlackInternationalLounge = Number(document.getElementById('ssBlackSavings').getAttribute('ssBlackInternationalLounge')) * 8;


  var ssannualSpends = ssBlackSpends * months
  var ssSavings = ssBAnnualPercentage * ssannualSpends
  var sstotalSavings = ssBlackWelcomeVoucher + ssBlackMembership + ssBlackWeekendOffer + ssSavings

  ///
  var otherAnnualSpends = ssBlackOtherSpend * months
  var otherSavings = ssBAnnualOSpend * otherAnnualSpends
  var totalOtherSavings = ssBlackDomesticLounge + ssBlackInternationalLounge + otherSavings
  const overallSavings = sstotalSavings + totalOtherSavings


  const expenses = [
    ssBlackSpends,
    ssBlackOtherSpend,
  ];

  const total = expenses.reduce((acc, curr) => acc + curr, 0);

  document.getElementById("ssBlackResult").innerHTML = total
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("ssBlackSpend").innerHTML = ssSavings
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");
  document.getElementById("ssBlackWelcomeVoucher").innerHTML =
    ssBlackWelcomeVoucher
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
  document.getElementById("ssBlackMembership").innerHTML =
    ssBlackMembership
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
  document.getElementById("ssBlackWeekendOffer").innerHTML =
    ssBlackWeekendOffer
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
  document.getElementById("ssBlackotherSavings").innerHTML =
    otherSavings
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
  document.getElementById("ssBlackDomesticLounge").innerHTML =
    ssBlackDomesticLounge
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
  document.getElementById("ssBlackInternationalLounge").innerHTML =
    ssBlackInternationalLounge
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
  document.getElementById("ssBlackOverallSavings").innerHTML = overallSavings
    .toLocaleString("en-IN", { maximumFractionDigits: 0 })
    .replace(/\.0+$/, "");


  validateInputsAndToggleError();
  hideErrorMessage();
}

function resetValuesToZero() {
  const inputIds = [
    "#ssBlackSpends-Amt",
    "#ssBlackOtherSpend-Amt",
  ];

  // inputIds.forEach((id) => {
  //   const input = document.getElementById(id);
  //   if (input) {
  //     input.value = 0; // Reset value to 0
  //   }
  // });

  resetValuesMin(".shopper-stop-black-calculator .cc_range_wrap", inputIds);

  initializeSliders(
    ".cc_range_wrap",
    [
      "#ssBlackSpends-Amt",
      "#ssBlackOtherSpend-Amt",
    ],
    ssBlackGetValues
  );

  ssBlackGetValues(); // Recalculate with reset values
  document.getElementById("saving-calc-section").style.display = "none";
  document.getElementById("anuallSaving").style.display = "none";
  document.getElementById("thirdClm").style.display = "none";
}

if (document
  .getElementById("ssBlackResetBtn")) {

  document
    .getElementById("ssBlackResetBtn")
    .addEventListener("click", resetValuesToZero);

  // Initialize specific functionalities
  handleInputFocusBlur(
    ".cc_wraper .inner_form_wrap input",
    ssBlackGetValues
  );

  initializeSliders(
    ".cc_range_wrap",
    [
      "#ssBlackSpends-Amt",
      "#ssBlackOtherSpend-Amt",
    ],
    ssBlackGetValues
  );

  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  ssBlackGetValues();
}

//onclick events

if (document.querySelector('.calculatorsWrapper')?.classList.contains("shoppersBlackCalc")) {

  if (window.innerWidth > 991) {
    document
      .getElementById("calculate-savings")
      .addEventListener("click", function () {
        // Select all inputs inside .shoppersBlackCalc .cc_range_wrap .input_wrap
        const inputs = document.querySelectorAll(
          ".shoppersBlackCalc .cc_range_wrap .input_wrap input"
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
      .getElementById("detailed-summary")
      .addEventListener("click", function () {
        document.getElementById("saving-calc-section").style.display = "none";
        document.getElementById("anuallSaving").style.display = "none";
        document.getElementById("secndClm").style.display = "none";
        document.getElementById("thirdClm").style.display = "block";
        // document.getElementById("saving-detailed-section").style.display = "flex";
        document.getElementById("saving-detailed-section").style.display = "block";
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
        document.getElementById("ssBlackSpends-Amt").value.replace(/,/g, "")
      ),
      parseFloat(
        document.getElementById("ssBlackOtherSpend-Amt").value.replace(/,/g, "")
      ),
      //   parseFloat(
      //     document.getElementById("diningRewards-Amt").value.replace(/,/g, "")
      //   ),
      //   parseFloat(
      //     document.getElementById("lifestyleBrands-Amt").value.replace(/,/g, "")
      //   ),
      //   parseFloat(
      //     document.getElementById("shoppingRewards-Amt").value.replace(/,/g, "")
      //   ),
      //   parseFloat(
      //     document.getElementById("regaliaGoldPortal-Amt").value.replace(/,/g, "")
      //   ),
    ];
    const allZero = expenses.every((val) => val === 0);
    if (allZero === true) {
      errorMessageIfZero.style.display = "block";
      // errorMessageIfZero.textContent = "Please update your expenses";
      // setTimeout(() => (
      // errorMessageIfZero.style.display = "none"
      // ), 3000);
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
      savingDetailedSectionMain.style.display = "block";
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
    if (scrollPosition > targetElement.offsetTop || windowHeight > 500) {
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



  // Attach event listeners to inputs and sliders
  document.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", hideErrorMessage); // For text inputs
  });

  document.querySelectorAll('input[type="range"]').forEach((slider) => {
    slider.addEventListener("input", hideErrorMessage); // For sliders
  });


  document.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", validateInputsAndToggleError);
  });

  document.querySelectorAll('input[type="range"]').forEach((slider) => {
    slider.addEventListener("input", validateInputsAndToggleError);
  });

}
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

// Function to hide the error message
function hideErrorMessage() {
  const errorMessage = document.getElementById("errorMessageIfZero");
  if (errorMessage) {
    errorMessage.style.display = "none";
  }
}
}