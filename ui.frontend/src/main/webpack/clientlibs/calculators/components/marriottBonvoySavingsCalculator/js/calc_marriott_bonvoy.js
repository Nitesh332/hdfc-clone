
import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, resetValuesMin } from "../../../js/calculatorsCommonScript";



// Define specific getValues function
if(document.querySelector(".calculatorsWrapper")?.classList.contains("marriottbonvoyCalc")){
document.querySelectorAll('.marriottbonvoyCalc [data-attributename]').forEach((dataAdd) => {
  dataAdd.setAttribute(dataAdd.dataset.attributename, dataAdd.dataset.attributevalue);
});




function marriottBGetValues() {
    const mbhotelSpendsInput = parseFloat(document.getElementById('hotel-spends').value.replace(/,/g, "")
    ) || 0;
    const mbtravelSpendsInput = parseFloat(document.getElementById('travel-spends').value.replace(/,/g, "")
    ) || 0;
    const mbotherSpendsInput = parseFloat(document.getElementById('other-spends').value.replace(/,/g, "")
    ) || 0;
  
    // Convert input values to integers, handling null values
    const hotelMonthlySpends = mbhotelSpendsInput !== "" ? parseInt(mbhotelSpendsInput) : 0;
    const travelMonthlySpends = mbtravelSpendsInput !== "" ? parseInt(mbtravelSpendsInput) : 0;
    const otherMonthlySpends = mbotherSpendsInput !== "" ? parseInt(mbotherSpendsInput) : 0;
    const totalMonthlySpends = hotelMonthlySpends + travelMonthlySpends + otherMonthlySpends;
  
    let hotelrewardSpends = document.getElementById('hotel-spends').getAttribute('data-cashback-discount')
    let travelrewardSpends = document.getElementById('travel-spends').getAttribute('data-cashback-discount')
    let otherrewadSpends = document.getElementById('other-spends').getAttribute('data-cashback-discount')
  
  
    //data for cashback-percent 
    var hotelCashbackPercent = document.getElementById('hotel-spends').getAttribute('data-cashback-percent');
    var travelCashbackPercent = document.getElementById('travel-spends').getAttribute('data-cashback-percent');
    var otherCashbackPercent = document.getElementById('other-spends').getAttribute('data-cashback-percent');
  
    const months = 12
  
    //Yearly spends
  
    let hotelYearlySpends = hotelMonthlySpends * months;
    let travelYearlySpends = travelMonthlySpends * months;
    let otherYearlySpends = otherMonthlySpends * months;
    let totalYearlySpends = hotelYearlySpends + travelYearlySpends + otherYearlySpends
  
  
    const hotelRewarddataValue1 = Number(document.getElementById('hotel-ml-rewards').getAttribute('data-hotel-reward-value1'));
    const hotelRewarddataValue2 = Number(document.getElementById('hotel-ml-rewards').getAttribute('data-hotel-reward-value2'));
  
    let hotelmlrewards =
      hotelMonthlySpends < hotelRewarddataValue1
        ? (hotelMonthlySpends / hotelrewardSpends) * hotelCashbackPercent
        : (((hotelMonthlySpends - hotelRewarddataValue1) / hotelrewardSpends) * hotelRewarddataValue2) + ((hotelRewarddataValue1 / hotelrewardSpends) * hotelCashbackPercent);
  
  
  
    const travelRewarddataValue1 = Number(document.getElementById('travel-ml-rewards').getAttribute('data-travel-reward-value1'));
    const travelRewarddataValue2 = Number(document.getElementById('travel-ml-rewards').getAttribute('data-travel-reward-value2'));
  
    let travelmlrewards =
      mbtravelSpendsInput < travelRewarddataValue1
        ? (mbtravelSpendsInput / travelrewardSpends) * travelCashbackPercent
        : (((mbtravelSpendsInput - travelRewarddataValue1) / travelrewardSpends) * travelRewarddataValue2) + ((travelRewarddataValue1 / travelrewardSpends) * travelCashbackPercent);
  
  
    const otherRewarddataValue1 = Number(document.getElementById('other-ml-rewards').getAttribute('data-other-reward-value1'));
  
    let othermlrewards = (otherMonthlySpends / otherrewadSpends) * otherRewarddataValue1
  
    let totalMonthlyRewardPoints = hotelmlrewards + travelmlrewards + othermlrewards
  
    //Annual savings Marriott Bonvoy Points
  
  
    let hotelbenifitAnnualSaving = hotelmlrewards * months
    let travelbenifitAnnualSaving = travelmlrewards * months
    let otherbenifitAnnualSaving = othermlrewards * months
  
    const welcomeBenifitValue1 = Number(document.getElementById('welcome-annual-saving').getAttribute('data-welcome-annual-saving-Value1'));
  
    let welcomebenifitAnnualSaving = totalYearlySpends > 0 ? welcomeBenifitValue1 : 0;
  
    let milestoneBenifitAt6lAnnualSaving = 0;
    let milestoneBenifitAt9lAnnualSaving = 0;
    let milestoneBenifitAt15lAnnualSaving = 0;
  
    const milestoneBenifitAt6lValue1 = Number(document.getElementById('milestone-benifit-at6l-annual-saving').getAttribute('data-milestone-benifit-at6l-annual-saving-Value1'));
    const milestoneBenifitAt9lValue1 = Number(document.getElementById('milestone-benifit-at9l-annual-saving').getAttribute('data-milestone-benifit-at9l-annual-saving-Value1'));
    const milestoneBenifitAt15lValue1 = Number(document.getElementById('milestone-benifit-at15l-annual-saving').getAttribute('data-milestone-benifit-at15l-annual-saving-Value1'));
  
    if (totalYearlySpends >= milestoneBenifitAt15lValue1) {
      milestoneBenifitAt6lAnnualSaving = 0;
      milestoneBenifitAt9lAnnualSaving = 0;
      milestoneBenifitAt15lAnnualSaving = welcomeBenifitValue1 + welcomeBenifitValue1 + welcomeBenifitValue1;
      document.getElementById('milestone-6l-row').style.display = 'none'; // Hides the row
      document.getElementById('milestone-9l-row').style.display = 'none'; // Hides the row
      document.getElementById('milestone-15l-row').style.display = 'flex'; // Shows the row
  
    } else if (totalYearlySpends >= milestoneBenifitAt9lValue1) {
      milestoneBenifitAt6lAnnualSaving = 0;
      milestoneBenifitAt9lAnnualSaving = welcomeBenifitValue1 + welcomeBenifitValue1;
      document.getElementById('milestone-6l-row').style.display = 'none'; // Hides the row
      document.getElementById('milestone-15l-row').style.display = 'none'; // Hides the row
      document.getElementById('milestone-9l-row').style.display = 'flex'; // Shows the row
  
    } else if (totalYearlySpends >= milestoneBenifitAt6lValue1) {
      milestoneBenifitAt9lAnnualSaving = 0;
      milestoneBenifitAt6lAnnualSaving = welcomeBenifitValue1
      document.getElementById('milestone-9l-row').style.display = 'none'; // Hides the row
      document.getElementById('milestone-15l-row').style.display = 'none'; // Hides the row
      document.getElementById('milestone-6l-row').style.display = 'flex'; // Shows the row
  
    } else {
      document.getElementById('milestone-6l-row').style.display = 'flex'; // Shows the row
      document.getElementById('milestone-9l-row').style.display = 'flex'; // Shows the row
      document.getElementById('milestone-15l-row').style.display = 'flex'; // Shows the row
    }
  
    let totalAnnualSavings = hotelbenifitAnnualSaving + travelbenifitAnnualSaving + otherbenifitAnnualSaving + welcomebenifitAnnualSaving + milestoneBenifitAt6lAnnualSaving + milestoneBenifitAt9lAnnualSaving + milestoneBenifitAt15lAnnualSaving
  
    document.getElementById('hotel-annual-saving').innerText = hotelbenifitAnnualSaving.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById('travel-annual-saving').innerText = travelbenifitAnnualSaving.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById('other-annual-saving').innerText = otherbenifitAnnualSaving.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById('welcome-annual-saving').innerText = welcomebenifitAnnualSaving.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  
    document.getElementById('milestone-benifit-at6l-annual-saving').innerText = milestoneBenifitAt6lAnnualSaving.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById('milestone-benifit-at9l-annual-saving').innerText = milestoneBenifitAt9lAnnualSaving.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById('milestone-benifit-at15l-annual-saving').innerText = milestoneBenifitAt15lAnnualSaving.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
    document.getElementById('total-annual-saving').innerText = totalAnnualSavings.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  
    document.getElementById('total-monthly-spends').innerHTML = totalMonthlySpends.toLocaleString("en-IN", { maximumFractionDigits: 0 }).replace(/\.0+$/, "");
  
    hideErrorMessage();
  }
  
  function resetValues() {
    const mbInputIds = [
      "#hotel-spends",
      "#travel-spends",
      "#other-spends",
    ];
    resetValuesMin(".cc_range_wrap", mbInputIds);
  
    initializeSliders(
      ".cc_range_wrap",
      mbInputIds,
      marriottBGetValues
    );
  
    marriottBGetValues(); // Recalculate with reset values
    document.getElementById("saving-calc-section").style.display = "none";
    document.getElementById("anuallSaving").style.display = "none";
    document.getElementById("thirdClm").style.display = "none";
  }
  
  document
    .getElementById("resetBtn")
    .addEventListener("click", resetValues);


        if (document.querySelector('.calculatorsWrapper.marriottbonvoyCalc .calcTabs')?.dataset.calclazy == 'false') {
          window.addEventListener("scroll", scrollEventForCalc);
        } else {
          // Initialize specific functionalities
          handleInputFocusBlur(
            ".cc_wraper .inner_form_wrap input",
            marriottBGetValues
          );
          
          initializeSliders(
            ".cc_range_wrap",
            [
              "#hotel-spends",
              "#travel-spends",
              "#other-spends",
            ],
            marriottBGetValues
          );
          
          validateNumericInputs(".numericOnly");
          validateNumericDotInputs(".numericDotInputs");
          
          // Initial values
          marriottBGetValues();
      }
  
  
  //onclick events
  if (window.innerWidth > 991) {
    document
      .getElementById("calculate-savings")
      .addEventListener("click", function () {
        // Select all inputs inside .marriottBCalc .cc_range_wrap .input_wrap
        const inputs = document.querySelectorAll(
          ".marriottBCalc .cc_range_wrap .input_wrap input"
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
          //   errorMessage.style.display = "none";
          // }, 5000);
        } else {
          document.getElementById("total-mSpend-section").style.display = "none";
          document.getElementById("secndClm").style.display = "none";
          document.getElementById("saving-calc-section").style.display = "block";
          document.getElementById("anuallSaving").style.display = "inline-flex";
          // errorMessage.style.display = "none";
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
        document.getElementById("hotel-spends").value.replace(/,/g, "")
      ),
      parseFloat(
        document.getElementById("travel-spends").value.replace(/,/g, "")
      ),
      parseFloat(
        document.getElementById("other-spends").value.replace(/,/g, "")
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
      anuallSaving.style.display = "inline-flex";
      savingCalcSection.style.display = "block";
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
      savingDetailedSectionMain.style.display = "block";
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
    marriottBGetValues
  );
  
  initializeSliders(
    ".cc_range_wrap",
    [
      "#hotel-spends",
      "#travel-spends",
      "#other-spends",
    ],
    marriottBGetValues
  );
  
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");
  
  // Initial values
  marriottBGetValues();
  
    window.removeEventListener("scroll", scrollEventForCalc);
  }
}
