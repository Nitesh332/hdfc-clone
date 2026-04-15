import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs,resetValuesMin } from "../../../js/calculatorsCommonScript";
if(document.querySelector(".calculatorsWrapper")?.classList.contains("dinersBlack")){
// Function to hide the error message
function hideErrorMessage() {
    const errorMessage = document.getElementById("errorMessageIfZero");
    if (errorMessage) {
        errorMessage.style.display = "none";
    }
}

// Define specific getValues function

var quaterlySpends;

function dinersBlackGetValues() {
    const loungeAccessInput1 = document.getElementById("dinnerSpendBenifit").getAttribute('loungeAccessInput1');
    const loungeAccessInput2 = document.getElementById("dinnerSpendBenifit").getAttribute('loungeAccessInput2');
    const golfInput = document.getElementById("dinnerSpendBenifit").getAttribute('golfInput');

    const hotelSpends = parseInt(document.getElementById("dBlackHotelSpends-Amt").value.replace(/,/g, ""));
    const flightSpends = parseInt(document.getElementById("dBlackFlight-Amt").value.replace(/,/g, ""));
    const dinningSpends = parseInt(document.getElementById("dblackWeekend-Amt").value.replace(/,/g, ""));
    const shoppingSpends = parseInt(document.getElementById("dblackshopping-Amt").value.replace(/,/g, ""));
    const otherSpends = parseInt(document.getElementById("dBlackOtherSpends-Amt").value.replace(/,/g, ""));

    const swiggydineoutSpend = Number(document.getElementById("dinnerSpendBenifit").getAttribute('swiggydineoutSpend'));
    const averageBillSpend = Number(document.getElementById("dinnerSpendBenifit").getAttribute('averageBillSpend'));

    const totalSpends = hotelSpends + flightSpends + dinningSpends + shoppingSpends + otherSpends;
    const totalPercent = hotelSpends + flightSpends + dinningSpends + shoppingSpends + otherSpends;
    const otherPercent = (1 - totalPercent);

    const hotelValue1 = Number(document.getElementById("dinnerSpendBenifit").getAttribute('data-hotelValue1'));
    const hotelValue2 = Number(document.getElementById("dinnerSpendBenifit").getAttribute('data-hotelValue2'));
    const hotelValue3 = Number(document.getElementById("dinnerSpendBenifit").getAttribute('data-hotelValue3'));
    const hotelValue4 = Number(document.getElementById("dinnerSpendBenifit").getAttribute('data-hotelValue4'));
    const hotelValue5 = Number(document.getElementById("dinnerSpendBenifit").getAttribute('data-hotelValue5'));

    let hotelRewardPoints = (hotelSpends * hotelValue1 / hotelValue2) + (flightSpends * hotelValue1 / hotelValue2) + Math.min((hotelSpends * hotelValue3 / hotelValue2) + (flightSpends * hotelValue4 / hotelValue2), hotelValue5);

    const dineValue1 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-dineValue1"))
    const dineValue2 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-dineValue2"))

    let dinningRewardPoints = dinningSpends * dineValue1 / dineValue2

    const shoppingValue1 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-shoppingValue1"))
    const shoppingValue2 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-shoppingValue2"))

    let shoppingRewardPoints = shoppingSpends * shoppingValue1 / shoppingValue2

    const otherValue1 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-otherValue1"))
    const otherValue2 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-otherValue2"))
    let otherRewardPoints = otherSpends * otherValue1 / otherValue2

    const totalRewardPoints = hotelRewardPoints + dinningRewardPoints + shoppingRewardPoints + otherRewardPoints;

    const quaterlySpendsValue1 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-quaterlySpendsValue1"))
    const quaterlySpendsValue2 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-quaterlySpendsValue2"))
    const quaterlySpendsValue3 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-quaterlySpendsValue3"))
    const quaterlySpendsValue4 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-quaterlySpendsValue4"))
    const quaterlySpendsValue5 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-quaterlySpendsValue5"))
    const quaterlySpendsValue6 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-quaterlySpendsValue6"))
    const quaterlySpendsValue7 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-quaterlySpendsValue7"))
    const quaterlySpendsValue8 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-quaterlySpendsValue8"))

    if (totalSpends >= quaterlySpendsValue1) {
        quaterlySpends = quaterlySpendsValue2;
    } else if (totalSpends >= quaterlySpendsValue3 && totalSpends < quaterlySpendsValue1) {
        quaterlySpends = quaterlySpendsValue4;
    } else if (totalSpends >= quaterlySpendsValue5 && totalSpends < quaterlySpendsValue3) {
        quaterlySpends = quaterlySpendsValue6;
    } else if (totalSpends >= quaterlySpendsValue7 && totalSpends < quaterlySpendsValue5) {
        quaterlySpends = quaterlySpendsValue8;
    } else {
        quaterlySpends = 0;
    }

    //welcome benifit

    // Round the sum to the nearest 10
    const welcomeBenifitValue1 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-welcomebenifyvalue1"))
    const welcomeBenifitValue2 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-welcomebenifyvalue2"))
    const welcomeBenifitValue3 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-welcomebenifyvalue3"))
    const welcomeBenifitValue4 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-welcomebenifyvalue4"))

    // Calculate the sum of the first three values
    var welcomeBenifitTotal = welcomeBenifitValue1 + welcomeBenifitValue2 + welcomeBenifitValue3;

    // Use Math.round to round to the nearest multiple of welcomeBenifitValue4
    var welcomeBenefit = Math.round(welcomeBenifitTotal / welcomeBenifitValue4) * welcomeBenifitValue4;

    //Quarterly Benefits

    const quarterlyBenefits = quaterlySpends;

    //Lounge Access
    const loungeAccessValue1 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-loungeAccessValue1"))
    const loungeAccessValue2 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-loungeAccessValue2"))
    const domesticLoungeAccess = Number(document.getElementById("dinnerSpendBenifit").getAttribute("domesticLoungeAccess"))


    var loungeAccess = loungeAccessInput1 * loungeAccessValue1 + loungeAccessInput2 * loungeAccessValue2;
    const dBlackLoungeAcrossGlobe = loungeAccess + domesticLoungeAccess;

    // Golf (6 per quarter =24 in a year)
    const golfValue = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-golfValue1"))
    var golf = golfInput * golfValue;

    //Dining & Entertainment benifits
    // Average bill per visit =1000

    const billValue = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-billValue"))

    // Calculate the total dining and entertainment benefit  

    const dineEnterValue1 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-dineEnterValue1")) / 100
    const dineEnterValue2 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-dineEnterValue2"))
    const dineEnterValue3 = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-dineEnterValue3"))

    var dBlackDineEntertainmentBenefit =
        ((swiggydineoutSpend * dineEnterValue1 > dineEnterValue2)
            ? dineEnterValue2
            : swiggydineoutSpend * dineEnterValue1)
        * (averageBillSpend * dineEnterValue3);

    //24x7 dedicated concierge desk

    const conciergeAccessValue = Number(document.getElementById("dinnerSpendBenifit").getAttribute("data-conciergeAccessValue"))

    var conciergeAccess = conciergeAccessValue;

    ///  C. Milestone & Feature Benefits  (â‚¹)

    var milestonefeaturebenifit = quarterlyBenefits + welcomeBenefit + loungeAccess + golf + dBlackDineEntertainmentBenefit + conciergeAccess;

    // Total Benefits in a year

    const totalBenifitYearly =
        totalRewardPoints +
        // annualFeesSpend +
        milestonefeaturebenifit
        ;
    document.getElementById("dblackResult").innerHTML =isNaN(totalSpends)
    ? "0": totalSpends
        .toLocaleString("en-IN", { maximumFractionDigits: 0 })
        .replace(/\.0+$/, "");
    document.getElementById("dBlackHotelRewardPoints").innerHTML = isNaN(hotelRewardPoints) ? "0" : hotelRewardPoints
        .toLocaleString("en-IN", { maximumFractionDigits: 0 })
        .replace(/\.0+$/, "");
    document.getElementById("dBlackDinningRewardPoints").innerHTML =
        isNaN(dinningRewardPoints) ? "0" : dinningRewardPoints
            .toLocaleString("en-IN", { maximumFractionDigits: 0 })
            .replace(/\.0+$/, "");
    document.getElementById("dBlackShoppingRewardPoints").innerHTML =
        isNaN(shoppingRewardPoints) ? "0" : shoppingRewardPoints
            .toLocaleString("en-IN", { maximumFractionDigits: 0 })
            .replace(/\.0+$/, "");
    document.getElementById("dBlackOtherRewardPoints").innerHTML =
        isNaN(otherRewardPoints) ? "0" : otherRewardPoints
            .toLocaleString("en-IN", { maximumFractionDigits: 0 })
            .replace(/\.0+$/, "");
    document.getElementById("dBlackQuarterlyBenefits").innerHTML =
        isNaN(quarterlyBenefits) ? "0" : quarterlyBenefits
            .toLocaleString("en-IN", { maximumFractionDigits: 0 })
            .replace(/\.0+$/, "");
    document.getElementById("dBlackWelcomeBenefit").innerHTML =
        isNaN(welcomeBenefit) ? "0" : welcomeBenefit
            .toLocaleString("en-IN", { maximumFractionDigits: 0 })
            .replace(/\.0+$/, "");
    document.getElementById("dBlackLoungeAcrossGlobe").innerHTML =
        isNaN(loungeAccess) ? "0" : loungeAccess
            .toLocaleString("en-IN", { maximumFractionDigits: 0 })
            .replace(/\.0+$/, "");
    document.getElementById("golf").innerHTML =
        isNaN(golf) ? "0" : golf
            .toLocaleString("en-IN", { maximumFractionDigits: 0 })
            .replace(/\.0+$/, "");
    document.getElementById("dBlackDineEntertainmentBenefit").innerHTML =
        isNaN(dBlackDineEntertainmentBenefit) ? "0" : dBlackDineEntertainmentBenefit
            .toLocaleString("en-IN", { maximumFractionDigits: 0 })
            .replace(/\.0+$/, "");
    document.getElementById("dBlackConciergeAccess").innerHTML =
        isNaN(conciergeAccess) ? "0" : conciergeAccess
            .toLocaleString("en-IN", { maximumFractionDigits: 0 })
            .replace(/\.0+$/, "");
    document.getElementById("dBlackAnnualBenifit").innerHTML = isNaN(totalBenifitYearly) ? "0" : totalBenifitYearly
        .toLocaleString("en-IN", { maximumFractionDigits: 0 })

    hideErrorMessage();
}

function resetValuesToZero() {
    const dBlackInputIds = [
        "#dBlackHotelSpends-Amt",
        "#dBlackFlight-Amt",
        "#dblackWeekend-Amt",
        "#dblackshopping-Amt",
        "#dBlackOtherSpends-Amt",
    ];
    resetValuesMin(".cc_range_wrap", dBlackInputIds);

    initializeSliders(
        ".cc_range_wrap",
        dBlackInputIds,
        dinersBlackGetValues
    );

    dinersBlackGetValues(); // Recalculate with reset values
    document.getElementById("saving-calc-section").style.display = "none";
    document.getElementById("anuallSaving").style.display = "none";
    document.getElementById("thirdClm").style.display = "none";
}

document
    .getElementById("dBlackresetBtn")
    ?.addEventListener("click", resetValuesToZero);


    if (document.querySelector('.calculatorsWrapper.dinersBlack .calcTabs')?.dataset.calclazy == 'false') {
        window.addEventListener("scroll", scrollEventForCalc);
      }
      else {
          // Initialize specific functionalities
          handleInputFocusBlur(
              ".cc_wraper .inner_form_wrap input",
              dinersBlackGetValues
          );
          
          initializeSliders(
              ".cc_range_wrap",
              [
                  "#dBlackHotelSpends-Amt",
                  "#dBlackFlight-Amt",
                  "#dblackWeekend-Amt",
                  "#dblackshopping-Amt",
                  "#dBlackOtherSpends-Amt",
              ],
              dinersBlackGetValues
          );
          
          validateNumericInputs(".numericOnly");
          validateNumericDotInputs(".numericDotInputs");
          
          // Initial values
          dinersBlackGetValues();

      }


//onclick events
if (document.querySelector('.calculatorsWrapper')?.classList.contains('dinersBlack')) {

if (window.innerWidth > 991) {
    document
        .getElementById("calculate-savings")
        .addEventListener("click", function () {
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
                //     errorMessage.style.display = "none";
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
            document.getElementById("dBlackHotelSpends-Amt").value.replace(/,/g, "")
        ),
        parseFloat(
            document.getElementById("dBlackFlight-Amt").value.replace(/,/g, "")
        ),
        parseFloat(
            document.getElementById("dblackWeekend-Amt").value.replace(/,/g, "")
        ),
        parseFloat(
            document.getElementById("dblackshopping-Amt").value.replace(/,/g, "")
        ),
        parseFloat(
            document.getElementById("dBlackOtherSpends-Amt").value.replace(/,/g, "")
        ),
        // parseFloat(
        //     document.getElementById("regaliaGoldPortal-Amt").value.replace(/,/g, "")
        // ),
    ];
    const allZero = expenses.every((val) => val === 0); 
    if (allZero === true) {
        errorMessageIfZero.style.display = "block";
        let levelOneErrorMessage = document.getElementById("errorMessageIfZero").getAttribute("data-levelOneErrorMessage");
        console.log("levelOneErrorMessage",levelOneErrorMessage);
        errorMessageIfZero.textContent = levelOneErrorMessage;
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
     handleInputFocusBlur(
        ".cc_wraper .inner_form_wrap input",
        dinersBlackGetValues
    );
    
    initializeSliders(
        ".cc_range_wrap",
        [
            "#dBlackHotelSpends-Amt",
            "#dBlackFlight-Amt",
            "#dblackWeekend-Amt",
            "#dblackshopping-Amt",
            "#dBlackOtherSpends-Amt",
        ],
        dinersBlackGetValues
    );
    
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");
    
    // Initial values
    dinersBlackGetValues();

    window.removeEventListener("scroll", scrollEventForCalc);
}
}