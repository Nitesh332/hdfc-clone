

import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs} from "../../../js/calculatorsCommonScript";

if(document.querySelector(".calculatorsWrapper")?.classList.contains("electric-vehicle-calc")){

function calculateSavings(
  distance,
  evdistance,
  rate,
  efficiency,
  evrate,
  evefficiency
) {
  let needed = distance / efficiency;
  let carSpend1Year = needed * rate;
  let carSpend5Year = carSpend1Year + carSpend1Year * 5;
  let evneeded = evdistance / evefficiency;
  let evcarSpend1Year = evneeded * evrate;
  // console.log(evneeded);
  // console.log(evrate);
  // console.log(evcarSpend1Year);

  let evcarSpend5Year = evcarSpend1Year + evcarSpend1Year * 5;
  let annualsavings = carSpend1Year - evcarSpend1Year;
  let savingpercentage = Math.abs(evcarSpend1Year / carSpend1Year - 1) * 100;

  return { carSpend1Year, evcarSpend1Year, annualsavings, savingpercentage };
}

// Define specific getValues function
function evGetValues() {
  let distance = parseFloat(
    document.getElementById("distance").value.replace(/,/g, "")
  );
  let evdistance = parseFloat(
    document.getElementById("evdistance").value.replace(/,/g, "")
  );
  let rate = parseFloat(document.getElementById("rate").value);
  let efficiency = parseFloat(document.getElementById("efficiency").value);
  let evrate = parseFloat(
    document.getElementById("evrate").value.replace(/,/g, "")
  );
  let evefficiency = parseFloat(document.getElementById("evefficiency").value);

  // console.log(distance, evdistance, rate, efficiency, evrate, evefficiency);

  if (distance && evdistance && rate && efficiency && evrate && evefficiency) {
    const { carSpend1Year, evcarSpend1Year, annualsavings, savingpercentage } =
      calculateSavings(
        distance,
        evdistance,
        rate,
        efficiency,
        evrate,
        evefficiency
      );
    // console.log(carSpend1Year, evcarSpend1Year, annualsavings, savingpercentage)
    // console.log(carSpend1Year, "carSpend1Year")
    // console.log(evcarSpend1Year, "evcarSpend1Year")
    // console.log(annualsavings, "annualsavings")
    // console.log(savingpercentage, "savingpercentage")

    //roundoff
    const roundedAnnualSavings = Math.round(annualsavings);
    const roundedSavingPercentage = Math.round(savingpercentage);
    const roundedconventionalVehicle = Math.round(carSpend1Year);
    const roundedelectricVehicle = Math.round(evcarSpend1Year);

        document.getElementById('annualSavings').textContent = '₹ ' + roundedAnnualSavings.toLocaleString("en-IN", {maximumFractionDigits: 0, }).replace(/\.0+$/, "");
        document.getElementById('savingPercentage').textContent = roundedSavingPercentage + '% Less';
        document.getElementById('conventionalVehicle').textContent = '₹ ' + roundedconventionalVehicle.toLocaleString("en-IN", {maximumFractionDigits: 0, }).replace(/\.0+$/, "");
        document.getElementById('electricVehicle').textContent = '₹ ' + roundedelectricVehicle.toLocaleString("en-IN", {maximumFractionDigits: 0, }).replace(/\.0+$/, "");

        // console.log(roundedAnnualSavings, roundedSavingPercentage, roundedconventionalVehicle, roundedelectricVehicle);
    }
}

// Initialize specific functionalities
handleInputFocusBlur(
  ".electric-vehicle-calc .inner_form_wrap input",
  evGetValues
);
initializeSliders(
  ".range_main_wrap.electric_vehicle_wrap",
  [
    "#distance",
    "#rate",
    "#efficiency",
    "#evdistance",
    "#evrate",
    "#evefficiency",
  ],
  evGetValues
);
validateNumericInputs(".numericOnly");
validateNumericDotInputs(".numericDotInputs");

//Initial Values
evGetValues();

//hide and show for result

document.addEventListener("DOMContentLoaded", function () {
  const calculateButton = document.getElementById("calculate");
  const calculatorResult = document.getElementById("calculatorResult");
  const calculatorSection = document.getElementById("calculaorEvWorking");
  const calculateAgainButton = document.getElementById("calculateAgain");
  let calculatorTitle = document.querySelector(".calculator-title");

  // const handleScroll = (element, offset) => {
  //     if (window.innerWidth < 767) {
  //         const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
  //         window.scrollTo({
  //             top: elementPosition - offset,
  //             behavior: 'smooth'
  //         });
  //     }
  // };

  calculateButton.addEventListener("click", () => {
    calculatorTitle.style.display = "none";
    calculatorResult.style.display = "block";
    calculatorSection.classList.add("hide");
    calculateButton.classList.add("hidecalculate");
    // handleScroll(calculatorResult, 70);
    // handleScroll();
    if(window.innerWidth < 768){
      calculatorSection.classList.remove('hide');
      calculatorTitle.style.display = "block";
    }

    if (window.innerWidth > 991) {
      desktopHandleScroll();
    } else {
      mobileHandleScroll();
    }

 
  });

  calculateAgainButton.addEventListener("click", () => {
    calculatorTitle.style.display = "block";
    calculatorResult.style.display = "none";
    calculatorSection.classList.remove("hide");
    calculateButton.classList.remove("hidecalculate");
    // handleScroll(calculatorSection, 70);
    desktopHandleScroll();
  });
});

let header = document.querySelector(".desktop-header");
let headerLevel2 = document.querySelector(".desktop-header .submenu");
let stickyBar = document.querySelector(".sticky-bar");
let stickyNavigation = document.querySelector(".sticky-navigation");
let careersNavigation = document.querySelector(".careers-navigation");
let mobileHeader = document.querySelector(".header-mobile");
let electricVehicleWrap = document.querySelector(".electric-vehicle-calc");
let evResultWrap = document.getElementById("calculatorResult");

function desktopHandleScroll() {
  // Scroll to the top of the FAQ section when "View Less" is clicked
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
  let sectionTop =
    electricVehicleWrap.getBoundingClientRect().top +
    window.pageYOffset -
    (headerHeight +
      headerInnerHeight +
      mobileHeaderHeight +
      stickyBarHeight +
      stickyNavigationHeight +
      careersNavigationHeight);

  if (window.innerWidth === 1366 && window.devicePixelRatio === 1.25) {
    sectionTop =
      electricVehicleWrap.getBoundingClientRect().top +
      window.pageYOffset -
      (headerHeight +
        headerInnerHeight +
        mobileHeaderHeight +
        stickyBarHeight +
        stickyNavigationHeight +
        careersNavigationHeight) -
      100;
  }
  window.scrollTo({ top: sectionTop, behavior: "smooth" });
}

function mobileHandleScroll() {
  // Scroll to the top of the FAQ section when "View Less" is clicked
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
  let sectionTop =
    evResultWrap.getBoundingClientRect().top +
    window.pageYOffset -
    (headerHeight +
      headerInnerHeight +
      mobileHeaderHeight +
      stickyBarHeight +
      stickyNavigationHeight +
      careersNavigationHeight);

  if (window.innerWidth === 1366 && window.devicePixelRatio === 1.25) {
    sectionTop =
      evResultWrap.getBoundingClientRect().top +
      window.pageYOffset -
      (headerHeight +
        headerInnerHeight +
        mobileHeaderHeight +
        stickyBarHeight +
        stickyNavigationHeight +
        careersNavigationHeight) -
      100;
  }
  window.scrollTo({ top: sectionTop, behavior: "smooth" });
}
}