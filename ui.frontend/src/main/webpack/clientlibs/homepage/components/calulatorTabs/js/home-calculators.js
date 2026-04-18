import noUiSlider from "nouislider";
import "nouislider/dist/nouislider.css";
import Highcharts from "highcharts";

let tabId = "personalLoan"; // default show
let newChart, loanAmount, totalInterest, interestRate, loanTenure, chart, emi;
// document.addEventListener("DOMContentLoaded", function () {

const sliderContainers = Array.from(
  document.querySelectorAll(".range_main_wrap")
);

// Initialize sliders based on the elements
sliderContainers.forEach((sliderContainer) => {
  const slider = sliderContainer.querySelector(".slider");

  // Get slider values
  const minValue = parseFloat(slider.getAttribute("min")),
    maxValue = parseFloat(slider.getAttribute("max")),
    startValue = parseFloat(slider.getAttribute("value")),
    stepValue = parseFloat(slider.getAttribute("step"));

  // For map input
  const linkedInput = sliderContainer.querySelector("input");

  const amountSlider = new noUiSlider.create(slider, {
    target: slider,
    start: startValue,
    step: stepValue,
    connect: [true, false],
    range: {
      min: [minValue],
      max: [maxValue],
    },
  });

  slider.noUiSlider.on("update", (values) => {
    linkedInput.value = Number(values).toLocaleString("en-IN");
    getValues();
  });

  linkedInput.addEventListener("blur", function () {
    const inputValue = parseFloat(this.value.replace(/,/g, ""));
    if (!isNaN(inputValue)) {
      slider.noUiSlider.set([inputValue]);
    }
  });

  document.addEventListener("click", function (event) {
    // const fixedcalc = document.getElementById("fixedCalculator");
    const tabs = document.querySelectorAll("#calcTabs .cmp-tabs__tab");
    const tabContents = document.querySelectorAll(
      "#calcTabs .cmp-tabs__tabpanel"
    );
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabId = tab.getAttribute("data-tab");

        tabContents.forEach((content) => {
          content.classList.remove("active");
        });
        getValues();
        tabs.forEach((t) => {
          t.classList.remove("active");
        });
        tab.classList.add("active");
      });
    });
  });

  let numericInputs = document.querySelectorAll(".numericOnly");
  let numericDotInputs = document.querySelectorAll(".numericDotInputs");

  numericInputs.forEach(function (numericInput) {
    numericInput.addEventListener("input", function () {
      validateInput(this);
    });
  });

  function validateInput(inputElement) {
    // Remove non-numeric characters
    let inputValue = inputElement.value.replace(/[^0-9,]/g, "");
    // Update the input value
    inputElement.value = inputValue;
  }

  numericDotInputs.forEach(function (numericdotInput) {
    numericdotInput.addEventListener("input", function () {
      validateDotInput(this);
    });
  });

  function validateDotInput(inputElement) {
    // Remove non-numeric characters
    let inputValue = inputElement.value.replace(/[^0-9.]/g, "");
    // Update the input value
    inputElement.value = inputValue;
  }
});

// draw chart
function createLoanChart(chartId) {
  try {
    Highcharts.setOptions({
      lang: {
        thousandsSep: ",",
      },
    });

    chart = Highcharts.chart(chartId, {
      chart: {
        type: "pie",
        margin: 0,
      },
      tooltip: {
        enabled: false,
      },
      accessibility: {
        enabled: false,
      },
      plotOptions: {
        series: {
          borderWidth: 0,
          colorByPoint: true,
          type: "pie",
          size: "96%",
          innerSize: "80%",
          dataLabels: {
            enabled: true,
            crop: false,
            distance: "0",
            borderRadius: 9,
            backgroundColor: "#FCFCFD",
            shadow: {
              color: "rgba(0, 0, 0, 0.3)",
              offsetX: 0,
              offsetY: 4,
              width: 5,
            },
            format:
              '<div class="legendwrap"><div class="leftcont"><span class="amtlabel">{point.name}</span> <br> <span class="amt">₹ {point.y:,.0f}</span></div><div class="rightcont"><span class="innercircle"></span></div></div>',
            useHTML: true,
            padding: 9,
            style: {
              fontFamily: "OpenSans_Semibold",
              fontSize: "15px",
              color: "#111928",
              textShadow: false,
            },
          },
          states: {
            hover: {
              halo: null,
            },
          },
        },
        pie: {
          dataLabels: {
            enabled: false,
          },
        },
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: 45,
        plugins: {
          legend: {
            display: false,
          },
        },
      },
      colors: ["#FFB11A", "#004C8F"],
      credits: {
        enabled: false,
      },
      title: {
        text: "",
      },
      series: [
        {
          name: "Payment",
          colorByPoint: true,
          data: [
            {
              name: "Principal",
              y: 300000,
            },
            {
              name: "Interest ",
              y: 71035,
            },
          ],
        },
      ],
    });
  } catch (error) {
    console.log(error);
  }
}

// createLoanChart("emi_calc_charts");
createLoanChart("personal_loan_chart");
// createLoanChart("home_loan_chart");
// createLoanChart("car_loan_chart");
// createLoanChart("recurring_loan_chart");
// tab click event and chart creation

// calculate emi and update result
function calculateEMI(principal, annualInterestRate, tenureMonths, chartId) {
  try {
    const monthlyInterestRate = annualInterestRate / 12 / 100;

    if (annualInterestRate == 0) {
      emi = principal / tenureMonths;
    } else {
      emi =
        (principal *
          monthlyInterestRate *
          Math.pow(1 + monthlyInterestRate, tenureMonths)) /
        (Math.pow(1 + monthlyInterestRate, tenureMonths) - 1);
    }

    const totalPayment = emi * tenureMonths;
    totalInterest = totalPayment - principal;

    // document.getElementById("fixedTotalAmount").innerHTML = totalPayment
    //   .toLocaleString("en-IN", {
    //     maximumFractionDigits: 0,
    //   })
    //   .replace(/\.0+$/, "");
    document.getElementById("pfixedTotalAmount").innerHTML = totalPayment
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");
    // document.getElementById("hfixedTotalAmount").innerHTML = totalPayment
    //   .toLocaleString("en-IN", {
    //     maximumFractionDigits: 0,
    //   })
    //   .replace(/\.0+$/, "");
    // document.getElementById("cfixedTotalAmount").innerHTML = totalPayment
    //   .toLocaleString("en-IN", {
    //     maximumFractionDigits: 0,
    //   })
    //   .replace(/\.0+$/, "");
    // document.getElementById("rfixedTotalAmount").innerHTML = totalPayment
    //   .toLocaleString("en-IN", {
    //     maximumFractionDigits: 0,
    //   })
    //   .replace(/\.0+$/, "");

    var chart = Highcharts.charts.find(
      (chart) => chart.renderTo.id === chartId
    );
    if (chart) {
      chart.series[0].setData([
        {
          name: "Principal",
          y: principal,
        },
        {
          name: "Interest",
          y: Math.round(totalInterest),
        },
      ]);

      chart.redraw();
    } else {
      // console.error("Chart not found with ID: " + chartId);
    }
    return { emi, totalInterest };
  } catch (error) {
    console.log(error);
  }
}

function getValues() {
  // if (tabId == "fixedDeposit") {
  //   loanAmount = parseFloat(
  //     document.getElementById("fixedLoanRange-Amt").value.replace(/,/g, "")
  //   );
  //   interestRate = parseFloat(
  //     document.getElementById("fixedInterestRateRange-Amt").value
  //   );
  //   loanTenure =
  //     parseFloat(document.getElementById("fixedLoanTenureRange-Amt").value) *
  //     12;
  //   const getemi = calculateEMI(
  //     loanAmount,
  //     interestRate,
  //     loanTenure,
  //     "emi_calc_charts"
  //   );

  //   let emi = getemi.emi
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");

  //   let totalInterest = getemi.totalInterest
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");

  //   let printloanAmount = loanAmount
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");

  //   document.getElementById("fixedEmiResult").innerHTML = emi;

  //   // emiChart.data.datasets[0].data = [loanAmount, getemi.totalInterest];
  //   // emiChart.update();

  //   document.getElementById("fixedTotalInterest").innerHTML = totalInterest;
  //   document.getElementById("fixedPrincipalAmt").innerHTML = printloanAmount;
  // }
  if (tabId == "personalLoan") {
    loanAmount = parseFloat(
      document.getElementById("personalLoanRange-Amt").value.replace(/,/g, "")
    );
    interestRate = parseFloat(
      document.getElementById("personalInterestRate-Amt").value
    );
    loanTenure =
      parseFloat(document.getElementById("personalLoanTenure-Amt").value) * 12;
    const getemi = calculateEMI(
      loanAmount,
      interestRate,
      loanTenure,
      "personal_loan_chart"
    );

    let emi = getemi.emi
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");

    let totalInterest = getemi.totalInterest
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");

    let printloanAmount = loanAmount
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");

    document.getElementById("personalLoanEmiResult").innerHTML = emi;
    document.getElementById("personalTotalInterest").innerHTML = totalInterest;
    document.getElementById("personalPrincipalAmt").innerHTML = printloanAmount;
  }
  // else if (tabId == "homeLoan") {
  //   loanAmount = parseFloat(
  //     document.getElementById("homeLoanRange-Amt").value.replace(/,/g, "")
  //   );
  //   interestRate = parseFloat(
  //     document.getElementById("homeInterestRateRange-Amt").value
  //   );
  //   loanTenure =
  //     parseFloat(document.getElementById("homeLoanTenureRange-Amt").value) * 12;
  //   const getemi = calculateEMI(
  //     loanAmount,
  //     interestRate,
  //     loanTenure,
  //     "home_loan_chart"
  //   );

  //   let emi = getemi.emi
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");

  //   let totalInterest = getemi.totalInterest
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");

  //   let printloanAmount = loanAmount
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");

  //   document.getElementById("homeLoanEmiResult").innerHTML = emi;

  //   document.getElementById("homeTotalInterest").innerHTML = totalInterest;
  //   document.getElementById("homePrincipalAmt").innerHTML = printloanAmount;
  // } else if (tabId == "carLoan") {
  //   loanAmount = parseFloat(
  //     document.getElementById("carLoanRange-Amt").value.replace(/,/g, "")
  //   );
  //   interestRate = parseFloat(
  //     document.getElementById("carInterestRateRange-Amt").value
  //   );
  //   loanTenure =
  //     parseFloat(document.getElementById("carLoanTenureRange-Amt").value) * 12;
  //   const getemi = calculateEMI(
  //     loanAmount,
  //     interestRate,
  //     loanTenure,
  //     "car_loan_chart"
  //   );

  //   let emi = getemi.emi
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");

  //   let totalInterest = getemi.totalInterest
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");

  //   let printloanAmount = loanAmount
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");

  //   document.getElementById("carLoanEmiResult").innerHTML = emi;

  //   document.getElementById("carTotalInterest").innerHTML = totalInterest;
  //   document.getElementById("carPrincipalAmt").innerHTML = printloanAmount;
  // } else if (tabId == "recurringDeposit") {
  //   loanAmount = parseFloat(
  //     document.getElementById("recurringLoanRange-Amt").value.replace(/,/g, "")
  //   );

  //   interestRate = parseFloat(
  //     document.getElementById("recurringInterestRateRange-Amt").value
  //   );
  //   loanTenure =
  //     parseFloat(
  //       document.getElementById("recurringLoanTenureRange-Amt").value
  //     ) * 12;
  //   const getemi = calculateEMI(
  //     loanAmount,
  //     interestRate,
  //     loanTenure,
  //     "recurring_loan_chart"
  //   );

  //   let emi = getemi.emi
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");

  //   let totalInterest = getemi.totalInterest
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");

  //   let printloanAmount = loanAmount
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");

  //   document.getElementById("recurringLoanEmiResult").innerHTML = emi;

  //   document.getElementById("rdTotalInterest").innerHTML = totalInterest;
  //   document.getElementById("rdPrincipalAmt").innerHTML = printloanAmount;
  // }
}

// input validation
// document.addEventListener("DOMContentLoaded", function () {

// });

// document.addEventListener("DOMContentLoaded", () => {
//   alert(1);

// });

// update personal tab dynamically to show chart effect

function updatepersonal() {
  let personalamt = document.getElementById("personalLoanRange-Amt");
  let personaltenure = document.getElementById("personalLoanTenure-Amt");
  let personalroi = document.getElementById("personalInterestRate-Amt");
  personalamt.value = "500000";
  personaltenure.value = "5";
  personalroi.value = "10";
  personalamt.dispatchEvent(new Event("blur"));
  personaltenure.dispatchEvent(new Event("blur"));
  personalroi.dispatchEvent(new Event("blur"));
}

// Function to check if an element is in the viewport
var isFullyVisible = false;
window.addEventListener("scroll", function () {
  var element = document.querySelector("#pfixedTotalAmount");
  var position = element?.getBoundingClientRect();
  // checking whether fully visible
  if (
    !isFullyVisible &&
    position?.top < window.innerHeight &&
    position?.bottom >= 0
  ) {
    updatepersonal();
    isFullyVisible = true;
  }
});

window.addEventListener("load", function () {
  var rangeitem = document.querySelectorAll(
    ".calc_form_wrap .noUi-handle-lower"
  );
  rangeitem.forEach((e) => {
    var result = e.setAttribute("aria-label", "range slider");
  });
});

var numberRoundOf = document.querySelectorAll(".roundofVal");

numberRoundOf.forEach((amtRndOf) => {
  var varl = parseFloat(amtRndOf.innerHTML.replace(/\.0+$/, ""));
  var formattedVarl = varl.toLocaleString("en-IN");
  amtRndOf.innerHTML = formattedVarl;
});
