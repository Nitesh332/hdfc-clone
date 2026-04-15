import flatpickr from "flatpickr";
import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, removeCommas } from "../../../js/calculatorsCommonScript";
import { fetchFixedInterestRates } from "./api-call.js";
const dynamicURL = window.location.origin;
const parser = new DOMParser();
const xfPath = document.getElementById("fixed-deposit-calc").dataset.xfpath;
let interestRates = [];

function initializeFixedDeposit(interestRates,dateVal) {

  let quickSelectedVal = document.querySelectorAll('.fixed-deposit .fieldset input[data-value]');

  if (quickSelectedVal.length > 0) {
    quickSelectedVal.forEach((eachvalue) => {
      if (eachvalue.dataset.value == eachvalue.dataset.initial_amount) {
        eachvalue.setAttribute('checked', 'true');
      }
    })
  };


  const minDaysValuesElements = document.querySelectorAll(".fixed-deposit .box-subheading");


  const interestMapping = {};

  minDaysValuesElements.forEach((element) => {
    try {
      // Check if the 'minimumdays' attribute is available
      if (!element.dataset.minimumdays) {
        console.log("Error: Missing 'minimumdays' attribute.");
        return; // Skip this iteration if the attribute is missing
      }

      // Get the minimum days from the dataset and parse as integer
      let minValue = parseInt(element.dataset.minimumdays);

      // Validate that the minValue is a valid number
      if (isNaN(minValue) || minValue <= 0) {
        console.log(`Error: Invalid minimum days value: ${minValue}`);
        return; // Skip this iteration if the value is invalid
      }

      // Get the rate text from the closest .interest-box and .box-heading element
      const rateElement = element.closest(".interest-box")?.querySelector(".box-heading")?.textContent?.trim();

      // Validate rateElement
      if (!rateElement) {
        console.log("Error: Rate not found in .box-heading element.");
        return; // Skip this iteration if rate is not found
      }

      // Convert min days to months and days
      const months = Math.floor(minValue / 30); // 1 month = 30 days
      const days = minValue % 30;  // Remaining days

      // Add to the interestMapping object, using the rate as the key
      interestMapping[rateElement] = { months, days };
    } catch (error) {
      // Log unexpected errors that may occur during the processing
      console.log(`Unexpected Error: ${error.message}`);
    }
  });

  console.log(interestMapping);





  //=====================================

  // const fixedDepositData = JSON.parse(fixedDepositValuesObj);
  // const interestRates = fixedDepositValuesObj ? JSON.parse(fixedDepositValuesObj) : [];

  // const interestRates = fixedDepositData

  // const toFixedInterestRate = interestRates.map(item => { 
  //   return {
  //     ...item,
  //     rate: `${item.rate.toFixed(2)}`  // Ensure the rate has one decimal place and append '%'
  //   };
  // });

  function calculateInterestRate() {

    const principal =
      parseInt(document.getElementById("fdLoanAmount-Amt").value) || 0;
    const termMonths =
      parseInt(document.getElementById("fdTermMonths-Amt").value) || 0;
    const termDays =
      parseInt(document.getElementById("fdTermDays-Amt").value) || 0;
    const seniorCitizen = document.getElementById("Customer_sCitizen").checked;

    const years = Math.floor(termMonths / 12); // Full years in the months
    const remainingMonths = termMonths % 12; // Remaining months after extracting full years

    // Calculate total days: (years * 365) + (remaining months * 30) + termDays
    const totalDays = years * 365 + remainingMonths * 30 + termDays;
    let interestRate = 0;

    let array = interestRates;

    // Iterate over the interestRates array to find the matching range
    for (const rate of array) {
      if (totalDays >= rate.min && totalDays <= rate.max) {
        const seniorC = rate.senior ? rate.senior : rate.rate + 0.5
        interestRate = seniorCitizen ? seniorC : rate.rate;
        break;
      }
    }
    //   debugger
    // Check if totalDays exceeds the last maximum value in the array
    if (totalDays > array[array.length - 1].max) {
      
      // for regular customer
      let exceedRegular = document.getElementById("fixed-deposit-calc").dataset.exceedRegular ? document.getElementById("fixed-deposit-calc").dataset.exceedRegular : 7.0;

      //for senior citizen
      let exceedSenior = document.getElementById("fixed-deposit-calc").dataset.exceedSenior ? document.getElementById("fixed-deposit-calc").dataset.exceedSenior : 7.5;
      let exceedingValue = seniorCitizen ? exceedSenior : exceedRegular;
      interestRate = parseFloat(exceedingValue); // Set default rates for exceeding days
    }

    // debugger
    let result = Number(
      (12 * (Math.pow(1 + interestRate / 4, 1 / 3) - 1)).toFixed(4)
    );
    // console.log("month inerest",interestRate);
    // console.log("month inerest",result);
    // Update the interest rate field
    document.getElementById("FDInterestRate").textContent =
      interestRate.toFixed(2) + "%";
    document.getElementById("disountedinterestRate").value = 0;
  }
  calculateInterestRate();


  const fdDateInput = document.querySelector("#fdDateValue");
  flatpickr("#fdDateValue", {
    // dateFormat: "Y-m-d",
    dateFormat: "d-m-Y",
    defaultDate: new Date(),
    // defaultDate: '2024-11-29',
    maxDate: "31-12-2099", // Default date
    allowInput: true, // Allow manual input if needed
    locale: {
      firstDayOfWeek: 1, // Set Monday as the first day of the week
    },
    disable: [
      function (date) {
        // Return true to disable the date
        return date < new Date().setHours(0, 0, 0, 0); // Disable past dates
      },
    ],
    onChange: (selectedDates, dateStr) => {
      document
        .querySelector(".calculate-table")
        .classList.remove("show-calculate-table");
      // console.log("Selected date (raw):", dateStr);
      let dateVal2 = document.getElementById("fdDateValue").value;

      // Split the date into parts
      let dateParts1 = dateVal2.split("-");

      // Rearrange to yyyy/mm/dd
      dateVal = `${dateParts1[2]}/${dateParts1[1]}/${dateParts1[0]}`;
      // Ensure dateStr is valid
      if (!dateStr) {
        // console.error("Invalid date selected");
        document.getElementById("dueDate").textContent = "Invalid Date";
        return;
      }

      // Convert DD-MM-YYYY to YYYY-MM-DD for parsing
      const dateParts = dateStr.split("-");
      if (dateParts.length === 3) {
        const formattedDateStr = `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`; // YYYY-MM-DD
        const baseDate = new Date(formattedDateStr);

        if (isNaN(baseDate)) {
          console.error("Unable to parse selected date:", formattedDateStr);
          document.getElementById("dueDate").textContent = "Invalid Date";
          return;
        }

        // Read input values for months and days
        const termMonths =
          parseInt(document.getElementById("fdTermMonths-Amt").value, 10) || 0;
        const termDays =
          parseInt(document.getElementById("fdTermDays-Amt").value, 10) || 0;

        // Calculate the target end date
        baseDate.setMonth(baseDate.getMonth() + termMonths);
        baseDate.setDate(baseDate.getDate() + termDays);

        // Format the date as DD-MM-YYYY
        const formattedDate = `${String(baseDate.getDate()).padStart(
          2,
          "0"
        )}-${String(baseDate.getMonth() + 1).padStart(
          2,
          "0"
        )}-${baseDate.getFullYear()}`;

        // Update the due date in the DOM
        document.getElementById("dueDate").textContent = formattedDate;
      } else {
        // console.error("Invalid date format:", dateStr);
        document.getElementById("dueDate").textContent = "Invalid Date";
      }
      GetValues();
      updateDueDate();
    },

    // onClose:() => {
    //   displayReinvestBreakdown(monthlyPayouts);
    // }
  });

  // Limit year input to exactly 4 digits
  document.addEventListener("input", (e) => {
    const target = e.target;
    if (
      target.classList.contains("numInput") &&
      target.classList.contains("cur-year")
    ) {
      const yearValue = target.value.replace(/\D/g, ""); // Remove any non-numeric characters
      if (yearValue.length > 4) {
        target.value = yearValue.slice(0, 4); // Restrict to 4 digits
      } else {
        target.value = yearValue;
      }
    }
  });

  // Ensure min/max year constraint
  document.addEventListener("focusout", (e) => {
    const target = e.target;

    // Check if the target has Flatpickr's year input classes
    if (
      target.classList.contains("numInput") &&
      target.classList.contains("cur-year")
    ) {
      let yearValue = parseInt(target.value, 10); // Parse year value as an integer

      // Validate and reset the year value
      if (isNaN(yearValue)) {
        target.value = "2000"; // Default to minimum year if invalid
      } else if (yearValue < 2000) {
        target.value = "2000"; // Set minimum year
      } else if (yearValue > 2099) {
        target.value = "2099"; // Set maximum year
      }

      // console.log("Final year value:", target.value);
    }
  });

  fdDateInput.addEventListener("input", (e) => {
    // Remove non-numeric and non-hyphen characters
    let value = e.target.value.replace(/[^0-9]/g, "");

    // Insert hyphens after 2nd and 4th digits
    if (value.length > 2) {
      value = value.slice(0, 2) + "-" + value.slice(2);
    }
    if (value.length > 5) {
      value = value.slice(0, 5) + "-" + value.slice(5, 10);
    }

    e.target.value = value.slice(0, 10); // Limit to 10 characters (dd-mm-yyyy)
  });


  // table pagination function
  function initializeTablePagination(tableId, prevBtnId, nextBtnId) {
    const table = document.getElementById(tableId);
    const rows = Array.from(table.querySelectorAll("tbody tr"));
    const rowsPerPage = 12;
    let currentPage = 1;
    const totalPages = Math.ceil(rows.length / rowsPerPage);

    // Function to render the current page
    function renderTable() {
      rows.forEach((row, index) => {
        row.style.display =
          index >= (currentPage - 1) * rowsPerPage &&
            index < currentPage * rowsPerPage
            ? ""
            : "none";
      });
      updatePagination();
    }

    // Update pagination controls
    function updatePagination() {
      const prevBtn = document.getElementById(prevBtnId);
      const nextBtn = document.getElementById(nextBtnId);
      const prevBtnClass = document.querySelector(".table-prev");
      const nextBtnClass = document.querySelector(".table-next");

      // Disable buttons and change their color based on the current page
      if (currentPage === 1) {
        prevBtn.disabled = true;
        prevBtnClass.classList.add("disabled-btn");
      } else {
        prevBtn.disabled = false;
        prevBtnClass.classList.remove("disabled-btn");
      }

      if (currentPage === totalPages) {
        nextBtn.disabled = true;
        nextBtnClass.classList.add("disabled-btn");
      } else {
        nextBtn.disabled = false;
        nextBtnClass.classList.remove("disabled-btn");
      }
    }

    // Event listeners for navigation buttons
    document.getElementById(prevBtnId).addEventListener("click", () => {
      if (currentPage > 1) currentPage--;
      renderTable();
    });

    document.getElementById(nextBtnId).addEventListener("click", () => {
      if (currentPage < totalPages) currentPage++;
      renderTable();
    });

    // Initialize the table
    renderTable();
  }

  // Initialize pagination for all tables
  initializeTablePagination("result-table", "prevBtn", "nextBtn");


  let fdType = document.getElementById("fdDepositType").textContent.trim();

  if (fdType) {
    fdType = "Reinvestment (FD)";
    document.getElementById("fdDepositType").textContent = fdType;
    GetValues();
  }

  const fdInterestTableContainer = document.querySelector(".calculate-table");

  fdInterestTableContainer.classList.remove("show-calculate-table");

  // var today = new Date().toISOString().split("T")[0];
  // document.getElementById("fdDateValue").setAttribute("min", today);
  // document.getElementById("fdDateValue").value = today;




  function handleCustomerValueChange() {
    const radioButtons = document.querySelectorAll(
      '.fixed-deposit input[name="customer_value"]'
    );

    radioButtons.forEach((radio) => {
      radio.addEventListener("change", function () {
        const fdInterestRateInput = document.getElementById("FDInterestRate");

        if (document.getElementById("Customer_sCitizen").checked) {
          document.getElementById("Customer_sCitizen").nextElementSibling.classList.add("checkedRadio");
          document.getElementById("customer_regular").nextElementSibling.classList.remove("checkedRadio");
          // Parse the current value of the FDInterestRate input and add 0.5
          // const currentRate = parseFloat(fdInterestRateInput.textContent) || 0;
          // fdInterestRateInput.textContent = (currentRate + 0.5).toFixed(2) + "%"; // Set value with 0.5 added
          calculateInterestRate();
          GetValues();
        } else {
          document.getElementById("Customer_sCitizen").nextElementSibling.classList.remove("checkedRadio");
          document.getElementById("customer_regular").nextElementSibling.classList.add("checkedRadio");
          // Revert to original rate if Regular is selected
          // const originalRate =
          //   parseFloat(fdInterestRateInput.getAttribute("data-original-rate")) || 0;
          // fdInterestRateInput.textContent = originalRate.toFixed(2) + '%';
          calculateInterestRate();
          GetValues();
        }
      });
    });
  }
  handleCustomerValueChange();

  // Set the original rate in the input's data attribute for reverting

  const fdInterestRateInput = document.getElementById("FDInterestRate");
  fdInterestRateInput.setAttribute(
    "data-original-rate",
    fdInterestRateInput.textContent || "0"
  );


  function GetValues() {
    setTimeout(() => {
      const depositType = document.getElementById("fdDepositType").textContent;
      const principal = parseFloat(
        document.getElementById("fdLoanAmount-Amt").value.replace(/,/g, "")
      );
      let termMonths = parseInt(
        document.getElementById("fdTermMonths-Amt").value
      );
      let termDays =
        parseInt(document.getElementById("fdTermDays-Amt").value) || 0;
      let interestRate = parseFloat(
        document.getElementById("FDInterestRate").textContent
      );
      const dueDate = new Date(document.getElementById("dueDate").textContent);
      let dailyInterestRate = interestRate / 100;
      let totalDays = Math.floor(termMonths * 30.44 + termDays);

      const totalInterest = principal * (dailyInterestRate / 366) * totalDays;
      // console.log(principal);
      if (depositType === "Short Term (FD)") {
        // Hide all short_term_hide within .month_year_wrap

        document
          .querySelectorAll(".fixed-deposit .month_year_wrap .short_term_hide")
          .forEach((el) => {
            el.style.display = "none";
          });

        // let shortTermInterest = 3;
        // dailyInterestRate = shortTermInterest / 100;
        // termMonths = 12;
        // // termDays = 7

        // const fdInterestRateInput = document.getElementById("FDInterestRate");
        // // calculateInterestRate()
        // if (document.getElementById("Customer_sCitizen").checked) {
        //   fdInterestRateInput.textContent =
        //     (shortTermInterest + 0.5).toFixed(2) + "%"; // Set value with 0.5 added
        //   dailyInterestRate =
        //     parseFloat((shortTermInterest + 0.5).toFixed(2)) / 100;
        // } else {
        //   // fdInterestRateInput.textContent = shortTermInterest.toFixed(2) + "%";
        //   // calculateInterestRate();
        // }

        // document.getElementById("FDInterestRate").value=shortTermInterest;
        // document.getElementById("fdTermMonths-Amt").value = termMonths;
        // document.getElementById("fdTermDays-Amt").value = termDays;
      } else {
        document
          .querySelectorAll(".fixed-deposit .month_year_wrap .short_term_hide")
          .forEach((el) => {
            el.style.display = "flex";
          });
      }

      switch (depositType) {
        case "Monthly Payout (FD)":
          const monthlyResult = calculateInterestBreakdown(
            principal,
            dailyInterestRate,
            totalDays,
            termMonths,
            termDays
          );
          // debugger;
          displayMonthlyBreakdown(monthlyResult.monthlyPayouts, depositType);
          displayYearlyBreakdown(monthlyResult.yearlyPayouts);
          break;
        case "Quarterly Payout (FD)":
          const quarterlyResult = calculatequarterlyInterestBreakdown(
            principal,
            dailyInterestRate,
            totalDays,
            termMonths,
            termDays
          );
          // debugger;
          // console.log("quarterlyResult", quarterlyResult);
          displayMonthlyBreakdown(quarterlyResult.monthlyPayouts, depositType);
          displayYearlyBreakdown(quarterlyResult.yearlyPayouts);

          break;
        case "Half Yearly Payout (FD)":
          const half = calculatehalfyearlyInterestBreakdown(
            principal,
            dailyInterestRate,
            termMonths,
            termDays
          );
          displayMonthlyBreakdown(half.monthlyPayouts, depositType);
          displayYearlyBreakdown(half.yearlyPayouts);
          break;
        case "Yearly Payout (FD)":
          const year = calculateyearlyInterestBreakdown(
            principal,
            dailyInterestRate,
            termMonths,
            termDays,
            interestRate
          );
          displayMonthlyBreakdown(year.monthlyPayouts, depositType);
          displayYearlyBreakdown(year.yearlyPayouts);
          break;
        case "Short Term (FD)":
          const shortResult = calculateShortInterestBreakdown(
            principal,
            dailyInterestRate,
            termDays
          );

          displayShortInvestmentBreakdown(
            shortResult.shortPayouts,
            shortResult.totalint,
            principal
          );
          displayYearlyBreakdown(shortResult.yearlyPayouts);

          break;
        case "Reinvestment (FD)":
          const result = calculateReinvestInterestBreakdown(
            principal,
            dailyInterestRate,
            termMonths,
            termDays
          );
          // console.log(result.monthlyPayouts);
          displayReinvestBreakdown(result.monthlyPayouts);
          displayYearlyBreakdown(result.yearlyPayouts);

          break;
        default:
          return;
      }
    }, 10);
  }

  function handleQuickSelectionClick() {
    const quickSelectionInputs = document.querySelectorAll(
      ".fixed-deposit .quick-selection-flags input"
    );
    const tractorLoanInput = document.getElementById("fdLoanAmount-Amt");

    // Add click event to quick selection inputs
    quickSelectionInputs.forEach(function (input) {
      input.addEventListener("click", function () {
        const value = parseInt(this.getAttribute("data-value"));

        // Update tractorLoanInput value with formatting
        tractorLoanInput.value = value
          .toLocaleString("en-IN", {
            maximumFractionDigits: 0,
          })
          .replace(/\.0+$/, "");

        // Update noUiSlider value
        const slider = document.querySelector(".fd-calculator .slider").noUiSlider;
        slider.set(value);

        validateAndUpdateTooltip(tractorLoanInput);
        GetValues();
      });
    });

    // Function to check radio button based on input value
    tractorLoanInput.addEventListener("input", () => {
      let inputValue = parseFloat(removeCommas(tractorLoanInput.value)); // Remove commas for comparison

      quickSelectionInputs.forEach(function (input) {
        const dataValue = parseFloat(input.getAttribute("data-value"));
        if (inputValue === dataValue) {
          input.checked = true; // Check the radio button
        } else {
          input.checked = false; // Uncheck others
        }
      });

      validateAndUpdateTooltip(tractorLoanInput);
    });

    // Tooltip validation function
    function validateAndUpdateTooltip(inputElement) {
      const innerFormWrap = inputElement.closest(".inner_form_wrap");
      const inputWrap = inputElement.closest(".input_wrap");
      const tooltip = inputWrap.querySelector(".tooltip");
      const slider = innerFormWrap.querySelector(".slider");
      const minValue = parseFloat(slider.getAttribute("min"));
      const maxValue =
        slider.noUiSlider.options.range.max ||
        parseFloat(slider.getAttribute("max"));
      const inputValue = parseFloat(removeCommas(inputElement.value));

      if (inputValue < minValue || inputValue > maxValue) {
        inputWrap.classList.add("out-of-bounds");
        tooltip.style.display = "inline";
      } else {
        inputWrap.classList.remove("out-of-bounds");
        tooltip.style.display = "none";
      }
    }

    // Helper function to remove commas
    function removeCommas(value) {
      return value.replace(/,/g, "");
    }
  }

  // Call the functions to initialize
  handleQuickSelectionClick();
  // Function to get the number of days in a year
  function getDaysInYear(date) {
    const year = date.getFullYear();
    return new Date(year, 1, 29).getDate() === 29 ? 366 : 365;
  }

  function groupYearlyPayouts(yearlyPayouts) {
    const groupedPayouts = {};

    yearlyPayouts.forEach((payout) => {
      const year = payout.year;
      const interest = parseFloat(payout.interest);

      if (groupedPayouts[year]) {
        groupedPayouts[year] += interest;
      } else {
        groupedPayouts[year] = interest;
      }
    });

    // Convert to array of objects for rendering
    return Object.keys(groupedPayouts).map((year) => ({
      year: year,
      interest: groupedPayouts[year].toFixed(2),
    }));
  }

  //monthly
  function calculateInterestBreakdown(
    principal,
    dailyInterestRate,
    totalMonths,
    termMonths,
    termDays
  ) {
    let payout = 0;
    let addedPrincipal = principal;
    const monthlyPayouts = [];
    const yearlyPayouts = [];
    let yearlyInterest = 0;
    let minterest = 0;
    let int = 0;
    let interest = 0;
    const M7 = parseFloat(document.getElementById("FDInterestRate").textContent);

    function calculateFormula(M7) {
      // Convert percentage to decimal
      let m7Decimal = M7 / 100;

      // Calculate the formula: 12 * ((1 + m7Decimal / 4)^(1/3) - 1)
      let result = 12 * (Math.pow(1 + m7Decimal / 4, 1 / 3) - 1);

      // Round to 4 decimal places
      return (result * 100).toFixed(2);
    }

    let result = calculateFormula(M7);
    document.getElementById("disountedinterestRate").value = result;
    dailyInterestRate = result / 100;

    // Start date selected by the user
    let payoutStartDate = new Date(dateVal);
    let payoutEndDate;
    const selectedDay = payoutStartDate.getDate();

    const rowsPerQuarter = selectedDay === 1 ? 1 : 2;

    // Set the end date target (same date next year if totalMonths is 12)
    let targetEndDate = new Date(payoutStartDate);
    // debugger;
    if (!isNaN(termDays) && termDays > 0) {
      // console.log("sdhfkjs")
      targetEndDate.setMonth(
        targetEndDate.getMonth() + (termMonths + termDays / 30)
      );
    } else {
      targetEndDate.setMonth(targetEndDate.getMonth() + termMonths);
    }
    let index = 0;
    // let currentYear = payoutStartDate.getFullYear();

    //new code
    let currentYear =
      payoutStartDate.getMonth() < 3
        ? payoutStartDate.getFullYear() - 1
        : payoutStartDate.getFullYear();

    //new code ended

    // Loop until the end date reaches or exceeds the target end date
    while (payoutStartDate < targetEndDate) {
      // Alternate between:
      // From the 1st of the current month to the selected date of the same month
      // From the selected date of the current month to the 1st of the next month
      if (payoutStartDate.getDate() !== selectedDay) {
        // From the first of the month to the selected date of the same month
        payoutEndDate = new Date(payoutStartDate);
        payoutEndDate.setDate(selectedDay);
      } else {
        // From the selected date to the first of the next month
        payoutEndDate = new Date(payoutStartDate);
        payoutEndDate.setDate(1);
        payoutEndDate.setMonth(payoutEndDate.getMonth() + 1);
      }

      // Ensure we do not exceed the target end date
      if (payoutEndDate > targetEndDate) {
        payoutEndDate = new Date(targetEndDate);
      }

      // Calculate days and interest for the period
      let periodDays = Math.floor(
        (payoutEndDate - payoutStartDate) / (1000 * 60 * 60 * 24)
      );
      let daysInYear = getDaysInYear(payoutStartDate);
      let periodInterest =
        principal * (dailyInterestRate / daysInYear) * periodDays;
      minterest += periodInterest;
      // console.log((index + 1) % 2)
      if (selectedDay === 1) {
        interest += Math.round(periodInterest);
        payout = periodInterest;
        addedPrincipal += payout;
      } else {
        if ((index + 1) % 2 === 0) {
          // debugger
          // console.log("int.toFixed(2)",int.toFixed(2))
          int += parseFloat(periodInterest.toFixed(2));
          int = Math.round(int);
          // console.log("int", int)
          interest += Math.round(int);
          payout = int;
          addedPrincipal += payout;
          int = 0;
        } else {
          int += parseFloat(periodInterest.toFixed(2));
        }
      }

      // Add the period to the payouts
      monthlyPayouts.push({
        index: monthlyPayouts.length + 1,
        fromDate: payoutStartDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        toDate: payoutEndDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        days: periodDays,
        base: daysInYear,
        type: "ACCRUAL",
        // interest: parseFloat(periodInterest.toFixed(2)),
        // added new code
        interest: parseFloat(periodInterest.toFixed(0)),
        //new code end
        payout:
          selectedDay == 1
            ? payout    //added new code
            // `₹ ${payout}`
            : (index + 1) % 2 === 0
              ? payout    //added new code
              //  `₹ ${payout}`
              : "",
        principal: addedPrincipal,
      });

      if (selectedDay === 1) {
        payout = "";
      } else {
        if ((index + 1) % 2 === 0) {
          payout = "";
        }
      }

      // debugger;
      // yearlyInterest += periodInterest;
      yearlyInterest += periodInterest;
      let presentYear =
        payoutEndDate.getMonth() < 3
          ? payoutEndDate.getFullYear() - 1
          : payoutEndDate.getFullYear();

      // if (
      //   payoutEndDate.getFullYear() > currentYear ||
      //   (payoutEndDate.getMonth() > 2 && payoutStartDate.getMonth() <= 2)
      // )
      if (presentYear > currentYear) {
        yearlyPayouts.push({
          year: currentYear,
          interest: yearlyInterest.toFixed(2),
          principal: principal,
        });
        yearlyInterest = 0;

        if (payoutEndDate.getMonth() > 2) {
          currentYear = payoutEndDate.getFullYear();
        }
      }

      // Update the start date for the next period
      payoutStartDate = new Date(payoutEndDate);

      index++;
    }

    if (termDays > 0) {
      const remainingDaysInterest =
        principal *
        (dailyInterestRate / getDaysInYear(payoutStartDate)) *
        termDays;
      minterest += remainingDaysInterest;
      interest += remainingDaysInterest;
      yearlyInterest += remainingDaysInterest;
      payout = remainingDaysInterest;
      addedPrincipal += payout;
      monthlyPayouts.push({
        index: monthlyPayouts.length + 1,
        fromDate: payoutStartDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        toDate: new Date(
          payoutStartDate.getTime() + termDays * 24 * 60 * 60 * 1000
        ).toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        days: termDays,
        base: getDaysInYear(payoutStartDate),
        type: "ACCRUAL",
        interest: remainingDaysInterest.toFixed(2),
        // payout: `₹ ${Math.round(payout)}`,
        payout: payout,
        principal: addedPrincipal,
      });
    }
    yearlyPayouts.push({
      year: currentYear,
      interest: yearlyInterest.toFixed(2),
      principal: principal,
    });

    const matval = interest + principal;
    document.getElementById("fdInterestAmount").textContent = Math.round(interest)
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");
    document.getElementById("fdMaturityAmt").textContent = Math.round(matval)
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");
    // Build maturity date: targetEndDate covers termMonths; add termDays separately
    // (setMonth with a fractional value truncates the days portion, so we add them explicitly)
    let maturityDate = new Date(targetEndDate);
    if (!isNaN(termDays) && termDays > 0) {
      maturityDate.setDate(maturityDate.getDate() + termDays);
    }
    let formattedDate =
      maturityDate instanceof Date && !isNaN(maturityDate)
        ? `${String(maturityDate.getDate()).padStart(2, "0")}-${String(
          maturityDate.getMonth() + 1
        ).padStart(2, "0")}-${maturityDate.getFullYear()}`
        : "Invalid Date";
    // console.log(formattedDate);
    document.getElementById("dueDate").textContent = formattedDate;

    const groupedYearlyPayouts = groupYearlyPayouts(yearlyPayouts);
    return {
      monthlyPayouts,
      yearlyPayouts: groupedYearlyPayouts,
    };
  }

  // function calculateShortInterestBreakdown(
  //   principal,
  //   dailyInterestRate,
  //   termDays
  // ) {
  //   const shortPayouts = [];
  //   const yearlyPayouts = [];
  //   let yearlyInterest = 0;
  //   let totalInterest = 0;
  //   let currentYear = null;

  //   // Start date selected by the user

  //   // const datecheck = (document.getElementById("fdDateValue").value = "2024-11-29");

  //   // console.log("datecheck-", datecheck);
  //   let payoutStartDate = new Date(dateVal);
  //   // console.log("payoutStartDate--", payoutStartDate);

  //   // Initial entry for the start date
  //   shortPayouts.push({
  //     index: 1,
  //     fromDate: payoutStartDate.toLocaleDateString("en-IN", {
  //       year: "numeric",
  //       month: "short",
  //       day: "numeric",
  //     }),
  //     toDate: "BOOKED",
  //     days: 0,
  //     base: 0,
  //     type: "BOOKED",
  //     interest: 0,
  //   });

  //   let payoutEndDate;
  //   let periodDays;
  //   let index = 1; // Start index for accrual entries

  //   // Loop for each period until the total days are exhausted
  //   while (termDays > 0) {
  //     // Determine end of the period
  //     payoutEndDate = new Date(payoutStartDate);
  //     payoutEndDate.setMonth(payoutEndDate.getMonth() + 1);
  //     payoutEndDate.setDate(0); // Move to the last day of the current month

  //     periodDays =
  //       Math.floor((payoutEndDate - payoutStartDate) / (1000 * 60 * 60 * 24)) + 1;

  //     console.log(
  //       "periodDays from short",
  //       payoutEndDate,
  //       payoutStartDate,
  //       periodDays
  //     );

  //     // if (periodDays > termDays) {
  //     //   periodDays = termDays;
  //     //   payoutEndDate = new Date(payoutStartDate);
  //     //   payoutEndDate.setDate(payoutStartDate.getDate() + periodDays - 1);
  //     // }

  //     if (periodDays >= termDays) {
  //       periodDays = termDays;
  //       payoutEndDate = new Date(payoutStartDate);
  //       payoutEndDate.setDate(payoutStartDate.getDate() + periodDays - 1);
  //     } else {
  //       // Ensure the end date accounts for all remaining days
  //       payoutEndDate.setDate(payoutEndDate.getDate());
  //     }

  //     // Calculate interest for the period
  //     const daysInYear = getDaysInYear(payoutStartDate);
  //     const periodInterest =
  //       principal * (dailyInterestRate / daysInYear) * periodDays;
  //     totalInterest += periodInterest;

  //     // Add the period to the payouts
  //     shortPayouts.push({
  //       index: index++,
  //       fromDate: payoutStartDate.toLocaleDateString("en-IN", {
  //         year: "numeric",
  //         month: "short",
  //         day: "numeric",
  //       }),
  //       toDate: payoutEndDate.toLocaleDateString("en-IN", {
  //         year: "numeric",
  //         month: "short",
  //         day: "numeric",
  //       }),
  //       days: periodDays,
  //       base: daysInYear,
  //       type: "ACCRUAL",
  //       interest: periodInterest.toFixed(2),
  //     });

  //     if (currentYear === null) {
  //       currentYear = payoutStartDate.getFullYear();
  //     }
  //     if (!(payoutEndDate.getFullYear() > currentYear)) {
  //       yearlyInterest += periodInterest;
  //     }
  //     yearlyInterest += periodInterest;

  //     if (payoutEndDate.getFullYear() == currentYear) {
  //       yearlyPayouts.push({
  //         year: `${currentYear}-${currentYear + 1}`,
  //         interest: totalInterest.toFixed(2),
  //         principal: principal,
  //       });
  //     } else {
  //       if (
  //         payoutEndDate.getFullYear() > currentYear ||
  //         (payoutEndDate.getMonth() > 2 && payoutStartDate.getMonth() <= 2)
  //       ) {
  //         yearlyPayouts.push({
  //           year: `${currentYear}-${currentYear + 1}`,
  //           interest: yearlyInterest.toFixed(2),
  //           principal: principal,
  //         });
  //         yearlyInterest = 0;

  //         if (payoutEndDate.getMonth() > 2) {
  //           currentYear = payoutEndDate.getFullYear();
  //         }
  //       }
  //     }

  //     // Update the start date for the next period
  //     termDays -= periodDays;
  //     payoutStartDate = new Date(payoutEndDate);
  //     payoutStartDate.setDate(payoutStartDate.getDate() + 1);
  //   }

  //   // Display total interest in the maturity value field
  //   const matval = totalInterest + principal;
  //   document.getElementById("fdInterestAmount").textContent = Math.round(
  //     totalInterest
  //   )
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");
  //   document.getElementById("fdMaturityAmt").textContent = Math.round(matval)
  //     .toLocaleString("en-IN", {
  //       maximumFractionDigits: 0,
  //     })
  //     .replace(/\.0+$/, "");
  //   // let formattedDate = payoutEndDate.toISOString().split("T")[0];
  //   let formattedDate =
  //     payoutEndDate instanceof Date && !isNaN(payoutEndDate)
  //       ? `${String(payoutEndDate.getDate()).padStart(2, "0")}-${String(
  //           payoutEndDate.getMonth() + 1
  //         ).padStart(2, "0")}-${payoutEndDate.getFullYear()}`
  //       : "Invalid Date";
  //   document.getElementById("dueDate").textContent = formattedDate;

  //   return {
  //     shortPayouts,
  //     yearlyPayouts,
  //   };
  //   const groupedYearlyPayouts = groupYearlyPayouts(yearlyPayouts);
  //   return {
  //     shortPayouts,
  //     yearlyPayouts: groupedYearlyPayouts,
  //   };
  // }

  // Short term

  function calculateShortInterestBreakdown(
    principal,
    dailyInterestRate,
    termDays
  ) {
    const shortPayouts = [];
    const yearlyPayouts = [];
    let yearlyInterest = 0;
    let totalInterest = 0;
    let currentFinancialYear = null;

    let payoutStartDate = new Date(dateVal);

    // Initial entry for the start date
    shortPayouts.push({
      index: 1,
      fromDate: payoutStartDate.toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      toDate: "BOOKED",
      days: 0,
      base: 0,
      type: "BOOKED",
      interest: 0,
      principal,
    });

    let payoutEndDate;
    let periodDays;
    let index = 1; // Start index for accrual entries

    // Initialize the current financial year
    currentFinancialYear =
      payoutStartDate.getMonth() < 3
        ? payoutStartDate.getFullYear() - 1
        : payoutStartDate.getFullYear();

    // Loop for each period until the total days are exhausted
    while (termDays > 0) {
      // Determine end of the period
      payoutEndDate = new Date(payoutStartDate);
      payoutEndDate.setMonth(payoutEndDate.getMonth() + 1);
      payoutEndDate.setDate(0); // Move to the last day of the current month

      periodDays =
        Math.floor((payoutEndDate - payoutStartDate) / (1000 * 60 * 60 * 24)) + 1;

      if (periodDays >= termDays) {
        periodDays = termDays;
        payoutEndDate = new Date(payoutStartDate);
        payoutEndDate.setDate(payoutStartDate.getDate() + periodDays);
      }

      // Calculate interest for the period
      const daysInYear = getDaysInYear(payoutStartDate);
      const periodInterest =
        principal * (dailyInterestRate / daysInYear) * periodDays;
      totalInterest += periodInterest;

      // Add the period to the payouts
      shortPayouts.push({
        index: index++,
        fromDate: payoutStartDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        toDate: payoutEndDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        days: periodDays,
        base: daysInYear,
        type: "ACCRUAL",
        interest: periodInterest.toFixed(2),
        principal,
      });

      // Check for financial year transition (April 1)
      const newFinancialYear =
        payoutEndDate.getMonth() >= 3
          ? payoutEndDate.getFullYear()
          : payoutEndDate.getFullYear() - 1;

      if (newFinancialYear !== currentFinancialYear) {
        // Push the completed financial year data
        yearlyPayouts.push({
          year: currentFinancialYear,
          interest: yearlyInterest.toFixed(2),
          principal: principal,
        });

        // Reset yearly interest and update financial year
        yearlyInterest = 0;
        currentFinancialYear = newFinancialYear;
      }

      // Accumulate yearly interest
      yearlyInterest += periodInterest;

      // Update the start date for the next period
      termDays -= periodDays;
      payoutStartDate = new Date(payoutEndDate);
      payoutStartDate.setDate(payoutStartDate.getDate() + 1);
    }

    // Finalize the last financial year
    if (yearlyInterest > 0) {
      yearlyPayouts.push({
        year: currentFinancialYear,
        interest: yearlyInterest.toFixed(2),
        principal: principal,
      });
    }

    // Display total interest in the maturity value field
    const matval = totalInterest + principal;
    document.getElementById("fdInterestAmount").textContent = Math.round(
      totalInterest
    )
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");
    document.getElementById("fdMaturityAmt").textContent = Math.round(matval)
      .toLocaleString("en-IN", { maximumFractionDigits: 0 })
      .replace(/\.0+$/, "");

    let formattedDate =
      payoutEndDate instanceof Date && !isNaN(payoutEndDate)
        ? `${String(payoutEndDate.getDate()).padStart(2, "0")}-${String(
          payoutEndDate.getMonth() + 1
        ).padStart(2, "0")}-${payoutEndDate.getFullYear()}`
        : "Invalid Date";
    document.getElementById("dueDate").textContent = formattedDate;
    // debugger
    const totalint = Math.round(totalInterest);

    return {
      shortPayouts,
      yearlyPayouts,
      totalint,
    };
  }

  function displayShortInvestmentBreakdown(shortPayouts, totalint, principal) {
    // debugger
    // Ensure `dateVal` is defined. Example: today's date
    let dateVal = new Date(); // Use today's date as the start if not already defined
    let payoutStartDate = new Date(dateVal);

    const table = document.querySelector("#table-main table");
    table.innerHTML = "";

    table.innerHTML = `
    <thead class="table-head">
      <tr class="table-head-row">
        <th class="table-head-data">Date</th>
        <th class="table-head-data">Interest Amount</th>
        <th class="table-head-data">Interest Capitalized</th>
        <th class="table-head-data">Fixed Deposit Balance</th>
      </tr>
    </thead>
    <tbody class="table-body">
    </tbody>  
  `;

    const tbody = table.querySelector(".table-body");

    // Add `rowsPerQuarter` definition
    let rowsPerQuarter = 3; // Example: Adjust as per requirements
    let shortPayoutsLength = shortPayouts.length;
    // console.log("shortPayoutsLength",shortPayoutsLength)
    shortPayouts.forEach((entry, i) => {
      let toDateObj;

      // Validate date format and fallback to current date
      if (entry.toDate && !isNaN(Date.parse(entry.toDate))) {
        toDateObj = new Date(entry.toDate);
      } else {
        console.warn(`Invalid date found at entry ${i}, defaulting to today.`);
        toDateObj = new Date(); // Default to today if invalid
      }

      // Format the date
      let formattedToDate = toDateObj.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });

      // Append to table body
      //   if (i === shortPayoutsLength - 1) {
      //     tbody.innerHTML += `
      //   <tr class="table-body-row">
      //     <td class="table-body-data">${formattedToDate}</td>
      //     <td class="table-body-data">₹ ${new Intl.NumberFormat("en-IN").format(
      //       entry.interest || 0
      //     )}</td>
      //     <td class="table-body-data">${Math.round(totalint)}</td>
      //     <td class="table-body-data">${
      //       Math.round(entry.principal) + Math.round(totalint)
      //     }</td>
      //   </tr>
      // `;
      //   } else {
      //     tbody.innerHTML += `
      //   <tr class="table-body-row">
      //     <td class="table-body-data">${formattedToDate}</td>
      //     <td class="table-body-data">₹ ${new Intl.NumberFormat("en-IN").format(
      //       entry.interest || 0
      //     )}</td>
      //     <td class="table-body-data"></td>
      //     <td class="table-body-data">${entry.principal}</td>
      //   </tr>
      // `;
      //   }
      // });

      // added new code
      if (i === shortPayoutsLength - 1) {
        tbody.innerHTML += `
  <tr class="table-body-row">
    <td class="table-body-data">${formattedToDate}</td>
    <td class="table-body-data">₹ ${new Intl.NumberFormat("en-IN").format(
          entry.interest || 0
        )}</td>
    <td class="table-body-data">${new Intl.NumberFormat("en-IN").format(Math.round(totalint))}</td>
    <td class="table-body-data">${new Intl.NumberFormat("en-IN").format(Math.round(entry.principal) + Math.round(totalint))}</td>
  </tr>
`;
      } else {

        tbody.innerHTML += `

  <tr class="table-body-row">

    <td class="table-body-data">${formattedToDate}</td>

    <td class="table-body-data">₹ ${new Intl.NumberFormat("en-IN").format(

          entry.interest || 0

        )}</td>

    <td class="table-body-data"></td>

    <td class="table-body-data">${new Intl.NumberFormat("en-IN").format(entry.principal)}</td>

  </tr>

`;

      }
      // new code ended

    });

    initializeTablePagination("result-table", "prevBtn", "nextBtn");
  }

  function displayMonthlyBreakdown(monthlyPayouts, depositType) {
    let payoutStartDate = new Date(dateVal);
    // console.log("object--1", dateVal)

    const selectedDay = payoutStartDate.getDate();
    let rowsPerQuarter;

    // Set rowsPerQuarter based on depositType
    switch (depositType) {
      case "Monthly Payout (FD)":
        // rowsPerQuarter = selectedDay === 1 ? 1 : 2;
        rowsPerQuarter = selectedDay === 1 ? 0 : 2;      //new code line added
        break;
      case "Quarterly Payout (FD)":
        // rowsPerQuarter = selectedDay === 1 ? 3 : 4;
        rowsPerQuarter = selectedDay === 1 ? 0 : 4;    //new code line added
        break;
      case "Half Yearly Payout (FD)":
        // rowsPerQuarter = selectedDay === 1 ? 6 : 7;
        rowsPerQuarter = selectedDay === 1 ? 0 : 4;    //new code line added
        break;
      case "Yearly Payout (FD)":
        // rowsPerQuarter = selectedDay === 1 ? 12 : 13;
        rowsPerQuarter = selectedDay === 1 ? 0 : 4    //new code added
        break;
      default:
        return;
    }

    const table = document.querySelector("#table-main table");

    // document.querySelector("#reinvestment-wrap").style.display="none";
    // document.querySelector("#short-term-wrap").style.display="none";
    // document.querySelector("#monthly-wrap").style.display="block";

    table.innerHTML = "";
    // Set the table header once
    table.innerHTML = `
    <thead class="table-head">
      <tr class="table-head-row">
        <th class="table-head-data">Date</th>
        <th class="table-head-data">Interest Amount</th>
        <th class="table-head-data">Interest Capitalized</th>
        <th class="table-head-data">Fixed Deposit Balance</th>
      </tr>
    </thead>
    <tbody class="table-body">
    </tbody>
  `;

    // Select the tbody element after it's created
    const tbody = table.querySelector(".table-body");
    // console.log("monthlyPayouts", monthlyPayouts);
    // Loop through the monthlyPayouts and add rows
    monthlyPayouts.forEach((entry, i) => {
      let toDateObj = new Date(entry.toDate);
      // console.log(toDateObj);
      // Subtract one day if needed
      // if ((i + 1) % rowsPerQuarter !== 0) {
      //   // console.log("divisible", entry.toDate);
      //   toDateObj.setDate(toDateObj.getDate() - 1);
      // }

      // if (i !== monthlyPayouts.length - 1 && (i + 1) % rowsPerQuarter !== 0)
      if ((i !== monthlyPayouts.length - 1 && (i + 1) % rowsPerQuarter !== 0) || rowsPerQuarter === 0) {           //code added
        toDateObj.setDate(toDateObj.getDate() - 1);
      }

      // Format the date as per the required format
      let formattedToDate = toDateObj.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });

      // Append the row to the tbody
      //   tbody.innerHTML += `
      //     <tr class="table-body-row">
      //       <td class="table-body-data">${formattedToDate}</td>
      //       <td class="table-body-data">₹ ${new Intl.NumberFormat("en-IN").format(
      //         entry.interest || 0
      //       )}</td>
      //       <td class="table-body-data">${entry.payout}</td>
      //       <td class="table-body-data">${entry.principal}</td>
      //     </tr>
      //   `;
      // });

      tbody.innerHTML += `
      <tr class="table-body-row">
        <td class="table-body-data">${formattedToDate}</td>
        <td class="table-body-data">₹ ${new Intl.NumberFormat("en-IN").format(
        entry.interest || 0
      )}</td>
        <td class="table-body-data">${entry.payout && `₹ ${new Intl.NumberFormat("en-IN").format(Math.round(entry.payout))}`}</td>
        <td class="table-body-data">${new Intl.NumberFormat("en-IN").format(Math.round(entry.principal))}</td>
      </tr>

    `;

    });



    initializeTablePagination("result-table", "prevBtn", "nextBtn");
  }

  function calculatequarterlyInterestBreakdown(
    principal,
    dailyInterestRate,
    totalMonths,
    termMonths,
    termDays
  ) {
    // debugger;
    let addedPrincipal = principal;
    let payout;
    const monthlyPayouts = [];
    const yearlyPayouts = [];
    let yearlyInterest = 0;
    let minterest = 0;
    let interest = 0;
    let int = 0;

    // Start date selected by the user
    let payoutStartDate = new Date(dateVal);
    let payoutEndDate;
    const selectedDay = payoutStartDate.getDate();

    const rowsPerQuarter = selectedDay === 1 ? 3 : 4;

    // Set the end date target (same date next year if totalMonths is 12)
    let targetEndDate = new Date(payoutStartDate);
    // debugger;
    if (!isNaN(termDays) && termDays > 0) {
      // console.log("sdhfkjs")
      targetEndDate.setMonth(
        targetEndDate.getMonth() + (termMonths + termDays / 30)
      );
    } else {
      targetEndDate.setMonth(targetEndDate.getMonth() + termMonths);
    }
    // console.log("targetEndDate",targetEndDate)

    let index = 0;
    // let currentYear = payoutStartDate.getFullYear();

    //new code added 
    let currentYear =
      payoutStartDate.getMonth() < 3

        ? payoutStartDate.getFullYear() - 1

        : payoutStartDate.getFullYear();
    //new code ended

    // Loop until the end date reaches or exceeds the target end date
    while (payoutStartDate < targetEndDate) {
      // Alternate between:
      // From the 1st of the current month to the selected date of the same month
      // From the selected date of the current month to the 1st of the next month
      if (payoutStartDate.getDate() !== selectedDay && (index + 1) % 4 === 0) {
        // debugger;
        // From the first of the month to the selected date of the same month
        payoutEndDate = new Date(payoutStartDate);
        payoutEndDate.setDate(selectedDay);
      } else {
        // From the selected date to the first of the next month
        payoutEndDate = new Date(payoutStartDate);
        payoutEndDate.setDate(1);
        payoutEndDate.setMonth(payoutEndDate.getMonth() + 1);
      }

      // Ensure we do not exceed the target end date
      if (payoutEndDate > targetEndDate) {
        payoutEndDate = new Date(targetEndDate);
      }

      // Calculate days and interest for the period
      let periodDays = Math.floor(
        (payoutEndDate - payoutStartDate) / (1000 * 60 * 60 * 24)
      );
      let daysInYear = getDaysInYear(payoutStartDate);
      let periodInterest =
        principal * (dailyInterestRate / daysInYear) * periodDays;
      // console.log(selectedDay,"selectedDay")
      // console.log(payoutStartDate.getDate(),"payoutStartDate.getDate()")
      if (selectedDay === 1) {
        if ((index + 1) % 3 === 0) {
          // console.log("int.toFixed(2)",int.toFixed(2))
          int += parseFloat(periodInterest.toFixed(2));
          int = Math.round(int);
          interest += parseFloat(int.toFixed(0));
          // console.log("interest",interest);
          payout = int;
          addedPrincipal += payout;
          int = 0;
        } else {
          int += parseFloat(periodInterest.toFixed(2));
        }
      } else {
        // console.log(selectedDay,"selectedDay")
        // console.log(payoutStartDate.getDate(),"payoutStartDate.getDate()")
        if (payoutStartDate.getDate() !== selectedDay && (index + 1) % 4 === 0) {
          // console.log("int.toFixed(2)",int.toFixed(2))
          int += parseFloat(periodInterest.toFixed(2));
          int = Math.round(int);
          // console.log("quarterlyint", int);
          interest += parseFloat(int.toFixed(0));
          payout = int;
          addedPrincipal += payout;
          int = 0;
        } else {
          int += parseFloat(periodInterest.toFixed(2));
          if (payoutEndDate.getTime() === targetEndDate.getTime()) {
            // Write your condition for the last iteration here
            int = Math.round(int);
            payout = int;
            addedPrincipal += payout;
            // console.log("last int", Math.round(int));
            // console.log("This is the last iteration of the loop");
            interest += parseFloat(int.toFixed(0));
          }
        }
      }
      // console.log(interest)
      // debugger;
      minterest += periodInterest;

      // Add the period to the payouts
      monthlyPayouts.push({
        index: monthlyPayouts.length + 1,
        fromDate: payoutStartDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        toDate: payoutEndDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        days: periodDays,
        base: daysInYear,
        type: "ACCRUAL",
        interest: periodInterest.toFixed(2),
        payout:
          selectedDay == 1
            ? (index + 1) % 3 === 0
              ? payout   // aaded new line of code
              //  `₹ ${payout}`
              : ""
            : (index + 1) % 4 === 0
              ? payout    //added new line of code
              //  `₹ ${payout}`
              : payoutEndDate.getTime() === targetEndDate.getTime()
                ? payout     //added new line of code
                //  `₹ ${payout}`
                : "",
        principal: addedPrincipal,
      });

      yearlyInterest += periodInterest;
      let presentYear =
        payoutEndDate.getMonth() < 3
          ? payoutEndDate.getFullYear() - 1
          : payoutEndDate.getFullYear();

      // if (
      //   payoutEndDate.getFullYear() > currentYear ||
      //   (payoutEndDate.getMonth() > 2 && payoutStartDate.getMonth() <= 2)
      // ) 
      if (presentYear > currentYear) { //new line of code added
        yearlyPayouts.push({
          year: currentYear,
          interest: yearlyInterest.toFixed(2),
          principal: principal,
        });
        yearlyInterest = 0;

        if (payoutEndDate.getMonth() > 2) {
          currentYear = payoutEndDate.getFullYear();
        }
      }

      // Update the start date for the next period
      payoutStartDate = new Date(payoutEndDate);

      index++;
    }

    if (termDays > 0) {
      const remainingDaysInterest =
        principal *
        (dailyInterestRate / getDaysInYear(payoutStartDate)) *
        termDays;
      minterest += remainingDaysInterest;
      interest += remainingDaysInterest;
      yearlyInterest += remainingDaysInterest;
      payout = remainingDaysInterest;
      addedPrincipal += payout;

      monthlyPayouts.push({
        index: monthlyPayouts.length + 1,
        fromDate: payoutStartDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        toDate: new Date(
          payoutStartDate.getTime() + termDays * 24 * 60 * 60 * 1000
        ).toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        days: termDays,
        base: getDaysInYear(payoutStartDate),
        type: "ACCRUAL",
        interest: remainingDaysInterest.toFixed(2),
        // payout: `₹ ${Math.round(payout)}`,
        payout: Math.round(payout),
        principal: addedPrincipal,
      });
    }
    yearlyPayouts.push({
      year: currentYear,
      interest: yearlyInterest.toFixed(2),
      principal: principal,
    });
    const matval = interest + principal;
    document.getElementById("fdInterestAmount").textContent = Math.round(interest)
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");
    document.getElementById("fdMaturityAmt").textContent = Math.round(matval)
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");

    // let formattedDate = targetEndDate.toISOString().split("T")[0];

    document
      .getElementById("fdTermMonths-Amt")
      .addEventListener("input", updateDueDate);
    document
      .getElementById("fdTermDays-Amt")
      .addEventListener("input", updateDueDate);

    // if (targetEndDate instanceof Date && !isNaN(targetEndDate)) {
    // // Format date as DD-MM-YYYY
    // let day = String(targetEndDate.getDate()).padStart(2, "0");
    // let month = String(targetEndDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    // let year = targetEndDate.getFullYear();

    // let formattedDate = `${day}-${month}-${year}`;
    // document.getElementById("dueDate").textContent = formattedDate;
    // }
    // // else {
    // //   console.error("Invalid targetEndDate value");
    // // }

    const groupedYearlyPayouts = groupYearlyPayouts(yearlyPayouts);
    return {
      monthlyPayouts,
      yearlyPayouts: groupedYearlyPayouts,
    };
  }

  function calculatehalfyearlyInterestBreakdown(
    principal,
    dailyInterestRate,
    termMonths,
    termDays
  ) {
    let payout = 0;
    const monthlyPayouts = [];
    const yearlyPayouts = [];
    let yearlyInterest = 0;
    let minterest = 0;
    let interest = 0;
    let int = 0;
    let calculatablePrincipal = principal;
    let addedPrincipal = principal;

    // Start date selected by the user
    let payoutStartDate = new Date(dateVal);
    let payoutEndDate;
    const selectedDay = payoutStartDate.getDate();

    const rowsPerQuarter = selectedDay === 1 ? 3 : 4;

    // Set the end date target (same date next year if totalMonths is 12)
    let targetEndDate = new Date(payoutStartDate);
    // debugger;
    if (!isNaN(termDays) && termDays > 0) {
      // console.log("sdhfkjs")
      targetEndDate.setMonth(
        targetEndDate.getMonth() + (termMonths + termDays / 30)
      );
    } else {
      targetEndDate.setMonth(targetEndDate.getMonth() + termMonths);
    }
    // console.log("targetEndDate",targetEndDate)

    let index = 0;
    // let currentYear = payoutStartDate.getFullYear();

    //new code added
    let currentYear =
      payoutStartDate.getMonth() < 3
        ? payoutStartDate.getFullYear() - 1
        : payoutStartDate.getFullYear();
    //new code ended

    // Loop until the end date reaches or exceeds the target end date
    while (payoutStartDate < targetEndDate) {
      // Alternate between:
      // From the 1st of the current month to the selected date of the same month
      // From the selected date of the current month to the 1st of the next month
      if (payoutStartDate.getDate() !== selectedDay && (index + 1) % 4 === 0) {
        // debugger;
        // From the first of the month to the selected date of the same month
        payoutEndDate = new Date(payoutStartDate);
        payoutEndDate.setDate(selectedDay);
      } else {
        // From the selected date to the first of the next month
        payoutEndDate = new Date(payoutStartDate);
        payoutEndDate.setDate(1);
        payoutEndDate.setMonth(payoutEndDate.getMonth() + 1);
      }

      // Ensure we do not exceed the target end date
      if (payoutEndDate > targetEndDate) {
        payoutEndDate = new Date(targetEndDate);
      }

      // Calculate days and interest for the period
      let periodDays = Math.floor(
        (payoutEndDate - payoutStartDate) / (1000 * 60 * 60 * 24)
      );
      let daysInYear = getDaysInYear(payoutStartDate);
      let periodInterest =
        calculatablePrincipal * (dailyInterestRate / daysInYear) * periodDays;
      // console.log(selectedDay,"selectedDay")
      // console.log(payoutStartDate.getDate(),"payoutStartDate.getDate()")
      if (selectedDay === 1) {
        if ((index + 1) % 3 === 0) {
          // console.log("int.toFixed(2)",int.toFixed(2))
          int += parseFloat(periodInterest.toFixed(2));
          int = Math.round(int);
          payout += int;
          interest += parseFloat(int.toFixed(0));
          // console.log("interest",interest)
          calculatablePrincipal += int;
          if ((index + 1) % 6 === 0) {
            calculatablePrincipal = principal;
            addedPrincipal += payout;
          }
          int = 0;
        } else {
          int += parseFloat(periodInterest.toFixed(2));
        }
      } else {
        // console.log(selectedDay,"selectedDay")
        // console.log(payoutStartDate.getDate(),"payoutStartDate.getDate()")
        if (payoutStartDate.getDate() !== selectedDay && (index + 1) % 4 === 0) {
          // console.log("int.toFixed(2)",int.toFixed(2))
          int += parseFloat(periodInterest.toFixed(2));
          int = Math.round(int);
          payout += int;
          // console.log("quarterlyint", int);
          interest += parseFloat(int.toFixed(0));
          calculatablePrincipal += int;
          // console.log("before", calculatablePrincipal)
          // console.log(index)
          if ((index + 1) % 8 === 0) {
            // console.log("principal inside", principal)
            calculatablePrincipal = principal;
            addedPrincipal += payout;
            // console.log("calculatablePrincipal inside", calculatablePrincipal)
          }
          // console.log("after", calculatablePrincipal)
          // console.log(index)
          int = 0;
        } else {
          int += parseFloat(periodInterest.toFixed(2));
          if (payoutEndDate.getTime() === targetEndDate.getTime()) {
            // Write your condition for the last iteration here
            int = Math.round(int);
            payout += int;
            // console.log(payout, periodInterest, "lst payout");
            addedPrincipal += payout;
            // console.log("last int", Math.round(int));
            // console.log("This is the last iteration of the loop");
            interest += parseFloat(int.toFixed(0));
          }
        }
      }
      // console.log(interest)
      // debugger;

      minterest += periodInterest;

      // Add the period to the payouts
      monthlyPayouts.push({
        index: monthlyPayouts.length + 1,
        fromDate: payoutStartDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        toDate: payoutEndDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        days: periodDays,
        base: daysInYear,
        type: "ACCRUAL",
        interest: periodInterest.toFixed(2),
        payout:
          selectedDay == 1
            ? (index + 1) % 6 === 0
              ? payout       //added new code
              //  `₹ ${payout}`
              : ""
            : (index + 1) % 8 === 0
              ? payout       //added new line code
              //  `₹ ${payout}`
              : payoutEndDate.getTime() === targetEndDate.getTime()
                ? payout       //added new line code
                // `₹ ${payout}`
                : "",
        principal: addedPrincipal,
      });
      if (selectedDay === 1) {
        if ((index + 1) % 6 === 0) {
          payout = 0;
        }
      } else {
        if ((index + 1) % 8 === 0) {
          payout = 0;
        }
      }

      yearlyInterest += periodInterest;
      //new code added
      let presentYear =
        payoutEndDate.getMonth() < 3
          ? payoutEndDate.getFullYear() - 1
          : payoutEndDate.getFullYear();
      //new code ended
      // if (
      //   payoutEndDate.getFullYear() > currentYear ||
      //   (payoutEndDate.getMonth() > 2 && payoutStartDate.getMonth() <= 2)
      // ) 

      //new code added
      if (presentYear > currentYear) {
        yearlyPayouts.push({
          year: currentYear,
          interest: yearlyInterest.toFixed(2),
          principal: principal,
        });
        yearlyInterest = 0;

        if (payoutEndDate.getMonth() > 2) {
          currentYear = payoutEndDate.getFullYear();
        }
      }
      //new code ended

      // Update the start date for the next period
      payoutStartDate = new Date(payoutEndDate);

      index++;
    }

    if (termDays > 0) {
      const remainingDaysInterest =
        principal *
        (dailyInterestRate / getDaysInYear(payoutStartDate)) *
        termDays;
      minterest += remainingDaysInterest;
      interest += remainingDaysInterest;
      yearlyInterest += remainingDaysInterest;
      payout = remainingDaysInterest;
      addedPrincipal += payout;

      monthlyPayouts.push({
        index: monthlyPayouts.length + 1,
        fromDate: payoutStartDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        toDate: new Date(
          payoutStartDate.getTime() + termDays * 24 * 60 * 60 * 1000
        ).toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        days: termDays,
        base: getDaysInYear(payoutStartDate),
        type: "ACCRUAL",
        interest: remainingDaysInterest.toFixed(2),
        // payout: `₹ ${Math.round(payout)}`,
        payout: Math.round(payout),   //new code added
        principal: addedPrincipal,
      });
    }

    yearlyPayouts.push({
      year: currentYear,
      interest: yearlyInterest.toFixed(2),
      principal: principal,
    });

    const matval = minterest + principal;
    document.getElementById("fdInterestAmount").textContent = Math.round(
      minterest
    )
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");
    document.getElementById("fdMaturityAmt").textContent = Math.round(matval)
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");

    // let formattedDate = targetEndDate.toISOString().split("T")[0];
    document
      .getElementById("fdTermMonths-Amt")
      .addEventListener("input", updateDueDate);
    document
      .getElementById("fdTermDays-Amt")
      .addEventListener("input", updateDueDate);
    // if (targetEndDate instanceof Date && !isNaN(targetEndDate)) {
    // // Format date as DD-MM-YYYY
    // let day = String(targetEndDate.getDate()).padStart(2, "0");
    // let month = String(targetEndDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    // let year = targetEndDate.getFullYear();

    // let formattedDate = `${day}-${month}-${year}`;
    // document.getElementById("dueDate").textContent = formattedDate;
    // }
    //  else {
    //   console.error("Invalid targetEndDate value");
    // }
    const groupedYearlyPayouts = groupYearlyPayouts(yearlyPayouts);
    return {
      monthlyPayouts,
      yearlyPayouts: groupedYearlyPayouts,
    };
  }

  function calculateyearlyInterestBreakdown(
    principal,
    dailyInterestRate,
    termMonths,
    termDays,
    interestRate                //added new line code

  ) {
    let addedPrincipal = principal;
    let payout = 0;
    const monthlyPayouts = [];
    const yearlyPayouts = [];
    let yearlyInterest = 0;
    let minterest = 0;
    let interest = 0;
    let int = 0;
    let calculatablePrincipal = principal;

    // Start date selected by the user
    let payoutStartDate = new Date(dateVal);
    let payoutEndDate;
    const selectedDay = payoutStartDate.getDate();

    const rowsPerQuarter = selectedDay === 1 ? 3 : 4;

    // Set the end date target (same date next year if totalMonths is 12)
    let targetEndDate = new Date(payoutStartDate);
    // debugger;
    if (!isNaN(termDays) && termDays > 0) {
      // console.log("sdhfkjs")
      targetEndDate.setMonth(
        targetEndDate.getMonth() + (termMonths + termDays / 30)
      );
    } else {
      targetEndDate.setMonth(targetEndDate.getMonth() + termMonths);
    }
    // console.log("targetEndDate",targetEndDate)

    let index = 0;
    // let currentYear = payoutStartDate.getFullYear();

    //added new code

    let currentYear =
      payoutStartDate.getMonth() < 3
        ? payoutStartDate.getFullYear() - 1
        : payoutStartDate.getFullYear();

    //new code end
    // Loop until the end date reaches or exceeds the target end date
    while (payoutStartDate < targetEndDate) {
      // Alternate between:
      // From the 1st of the current month to the selected date of the same month
      // From the selected date of the current month to the 1st of the next month
      if (payoutStartDate.getDate() !== selectedDay && (index + 1) % 4 === 0) {
        // debugger;
        // From the first of the month to the selected date of the same month
        payoutEndDate = new Date(payoutStartDate);
        payoutEndDate.setDate(selectedDay);
      } else {
        // From the selected date to the first of the next month
        payoutEndDate = new Date(payoutStartDate);
        payoutEndDate.setDate(1);
        payoutEndDate.setMonth(payoutEndDate.getMonth() + 1);
      }

      // Ensure we do not exceed the target end date
      if (payoutEndDate > targetEndDate) {
        payoutEndDate = new Date(targetEndDate);
      }

      // Calculate days and interest for the period
      let periodDays = Math.floor(
        (payoutEndDate - payoutStartDate) / (1000 * 60 * 60 * 24)
      );
      let daysInYear = getDaysInYear(payoutStartDate);
      let periodInterest =
        calculatablePrincipal * (dailyInterestRate / daysInYear) * periodDays;
      // console.log(selectedDay,"selectedDay")
      // console.log(payoutStartDate.getDate(),"payoutStartDate.getDate()")
      if (selectedDay === 1) {
        if ((index + 1) % 3 === 0) {
          // console.log("int.toFixed(2)",int.toFixed(2))
          int += parseFloat(periodInterest.toFixed(2));
          int = Math.round(int);
          payout += int;
          interest += parseFloat(int.toFixed(0));
          // console.log("interest",interest)
          calculatablePrincipal += int;
          if ((index + 1) % 12 === 0) {
            calculatablePrincipal = principal;
            addedPrincipal += payout;
          }
          int = 0;
        } else {
          int += parseFloat(periodInterest.toFixed(2));
        }
      } else {
        // console.log(selectedDay,"selectedDay")
        // console.log(payoutStartDate.getDate(),"payoutStartDate.getDate()")
        if (payoutStartDate.getDate() !== selectedDay && (index + 1) % 4 === 0) {
          // console.log("int.toFixed(2)",int.toFixed(2))
          int += parseFloat(periodInterest.toFixed(2));
          int = Math.round(int);
          payout += int;
          interest += parseFloat(int.toFixed(0));
          calculatablePrincipal += int;
          // console.log("before", calculatablePrincipal)
          // console.log(index);
          if ((index + 1) % 16 === 0) {
            // console.log("principal inside", principal)
            calculatablePrincipal = principal;
            addedPrincipal += payout;
            // console.log("calculatablePrincipal inside", calculatablePrincipal)
          }
          // console.log("after", calculatablePrincipal)
          // console.log(index)
          int = 0;
        } else {
          int += parseFloat(periodInterest.toFixed(2));
          if (payoutEndDate.getTime() === targetEndDate.getTime()) {
            // Write your condition for the last iteration here
            int = Math.round(int);
            payout += int;
            addedPrincipal += payout;
            // console.log("last int", Math.round(int));
            // console.log("This is the last iteration of the loop");
            interest += parseFloat(int.toFixed(0));
          }
        }
      }
      // console.log(interest)
      // debugger;
      minterest += periodInterest;

      // Add the period to the payouts
      monthlyPayouts.push({
        index: monthlyPayouts.length + 1,
        fromDate: payoutStartDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        toDate: payoutEndDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        days: periodDays,
        base: daysInYear,
        type: "ACCRUAL",
        interest: periodInterest.toFixed(2),
        payout:
          selectedDay == 1
            ? (index + 1) % 12 === 0
              ? payout        //new code added
              //  `₹ ${payout}`
              : ""
            : (index + 1) % 16 === 0
              ? payout        //new code added
              // `₹ ${payout}`
              : payoutEndDate.getTime() === targetEndDate.getTime()
                ? payout        //new code added
                // `₹ ${payout}`
                : "",
        principal: addedPrincipal,
      });
      if (selectedDay === 1) {
        if ((index + 1) % 12 === 0) {
          payout = 0;
        }
      } else {
        if ((index + 1) % 16 === 0) {
          payout = 0;
        }
      }

      yearlyInterest += periodInterest;
      let presentYear =
        payoutEndDate.getMonth() < 3
          ? payoutEndDate.getFullYear() - 1
          : payoutEndDate.getFullYear();

      // if (
      //   payoutEndDate.getFullYear() > currentYear ||
      //   (payoutEndDate.getMonth() > 2 && payoutStartDate.getMonth() <= 2)
      // )
      if (presentYear > currentYear) {      //new code
        yearlyPayouts.push({
          year: currentYear,
          interest: yearlyInterest.toFixed(2),
          principal: principal,
        });
        yearlyInterest = 0;

        if (payoutEndDate.getMonth() > 2) {
          currentYear = payoutEndDate.getFullYear();
        }
      }

      // Update the start date for the next period
      payoutStartDate = new Date(payoutEndDate);

      index++;
    }

    if (termDays > 0) {
      const remainingDaysInterest =
        // principal *
        calculatablePrincipal *               //added
        (dailyInterestRate / getDaysInYear(payoutStartDate)) *
        termDays;
      minterest += remainingDaysInterest;
      interest += remainingDaysInterest;
      yearlyInterest += remainingDaysInterest;
      payout = remainingDaysInterest;
      addedPrincipal += payout;

      monthlyPayouts.push({
        index: monthlyPayouts.length + 1,
        fromDate: payoutStartDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        toDate: new Date(
          payoutStartDate.getTime() + termDays * 24 * 60 * 60 * 1000
        ).toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        days: termDays,
        base: getDaysInYear(payoutStartDate),
        type: "ACCRUAL",
        interest: remainingDaysInterest.toFixed(2),
        // payout: `₹ ${Math.round(payout)}`,
        payout: payout,                   //added 
        principal: addedPrincipal,
      });
    }

    yearlyPayouts.push({
      year: currentYear,
      interest: yearlyInterest.toFixed(2),
      principal: principal,
    });

    const matval = minterest + principal;
    document.getElementById("fdInterestAmount").textContent = Math.round(
      minterest
    )
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");
    document.getElementById("fdMaturityAmt").textContent = Math.round(matval)
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");

    // let formattedDate = targetEndDate.toISOString().split("T")[0];
    document
      .getElementById("fdTermMonths-Amt")
      .addEventListener("input", updateDueDate);
    document
      .getElementById("fdTermDays-Amt")
      .addEventListener("input", updateDueDate);
    // if (targetEndDate instanceof Date && !isNaN(targetEndDate)) {
    // // Format date as DD-MM-YYYY
    // let day = String(targetEndDate.getDate()).padStart(2, "0");
    // let month = String(targetEndDate.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    // let year = targetEndDate.getFullYear();

    // let formattedDate = `${day}-${month}-${year}`;
    // document.getElementById("dueDate").textContent = formattedDate;
    // }
    //  else {
    //   console.error("Invalid targetEndDate value");
    // }
    const groupedYearlyPayouts = groupYearlyPayouts(yearlyPayouts);
    return {
      monthlyPayouts,
      yearlyPayouts: groupedYearlyPayouts,
    };
  }

  function calculateReinvestInterestBreakdown(
    principal,
    dailyInterestRate,
    termMonths,
    termDays
  ) {
    let prin = principal;
    const monthlyPayouts = [];
    const yearlyPayouts = [];
    let minterest = 0;
    let interest = 0;
    let yearlyInterest = 0;
    let yearlyPrincipal = principal;
    let catchup = 0;
    let int = 0;

    let payoutStartDate = new Date(dateVal);
    let payoutEndDate;
    const selectedDay = payoutStartDate.getDate();

    const rowsPerQuarter = selectedDay === 1 ? 3 : 4;

    let targetEndDate = new Date(payoutStartDate);
    targetEndDate.setMonth(targetEndDate.getMonth() + termMonths);

    let index = 0;
    // let currentYear = payoutStartDate.getFullYear();
    //new code added
    let currentYear =
      payoutStartDate.getMonth() < 3
        ? payoutStartDate.getFullYear() - 1
        : payoutStartDate.getFullYear();
    //new code ended
    while (payoutStartDate < targetEndDate) {
      if (payoutStartDate.getDate() !== selectedDay && (index + 1) % 4 === 0) {
        payoutEndDate = new Date(payoutStartDate);
        payoutEndDate.setDate(selectedDay);
      } else {
        payoutEndDate = new Date(payoutStartDate);
        payoutEndDate.setDate(1);
        payoutEndDate.setMonth(payoutEndDate.getMonth() + 1);
      }

      if (payoutEndDate > targetEndDate) {
        payoutEndDate = new Date(targetEndDate);
      }

      let periodDays = Math.floor(
        (payoutEndDate - payoutStartDate) / (1000 * 60 * 60 * 24)
      );
      let daysInYear = getDaysInYear(payoutStartDate);
      let periodInterest = prin * (dailyInterestRate / daysInYear) * periodDays;

      if (selectedDay === 1) {
        if ((index + 1) % 3 === 0) {
          int += parseFloat(periodInterest.toFixed(2));
          interest += parseFloat(int.toFixed(0));
          prin = prin + Math.round(int);
          catchup += Math.round(int);
          int = 0;
        } else {
          int += parseFloat(periodInterest.toFixed(2));
        }
      } else {
        if (payoutStartDate.getDate() !== selectedDay && (index + 1) % 4 === 0) {
          int += parseFloat(periodInterest.toFixed(2));
          int = Math.round(int);
          interest += int;
          prin = prin + parseFloat(int.toFixed(0));
          catchup += int;
          int = 0;
        } else {
          int += parseFloat(periodInterest.toFixed(2));
        }

        //new code added
        if (payoutEndDate.getTime() === targetEndDate.getTime()) {
          catchup += int
          prin = prin + parseFloat(int.toFixed(0));
        }
        //code ended
      }

      minterest += periodInterest;

      monthlyPayouts.push({
        index: monthlyPayouts.length + 1,
        fromDate: payoutStartDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        toDate: payoutEndDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        days: periodDays,
        base: daysInYear,
        type: "ACCRUAL",
        interest: periodInterest.toFixed(2),
        prin: prin,
        catchup:
          selectedDay == 1
            ? (index + 1) % 3 === 0
              // ? `₹ ${catchup}`
              ? catchup     //new code added
              : ""
            : (index + 1) % 4 === 0
              // ? `₹ ${catchup}`
              //new code added
              ? catchup
              : payoutEndDate.getTime() === targetEndDate.getTime() ? catchup : ""
        //new code ended
      });

      if (selectedDay === 1) {
        if ((index + 1) % 3 === 0) {
          catchup = 0;
        }
      } else {
        if ((index + 1) % 4 === 0) {
          catchup = 0;
        }
      }

      yearlyInterest += periodInterest;

      //new code added
      let presentYear =
        payoutEndDate.getMonth() < 3
          ? payoutEndDate.getFullYear() - 1
          : payoutEndDate.getFullYear();
      //new code ended

      // if (
      //   payoutEndDate.getFullYear() > currentYear ||
      //   (payoutEndDate.getMonth() > 2 && payoutStartDate.getMonth() <= 2)
      // ) 
      if (presentYear > currentYear) {                //added
        yearlyPayouts.push({
          year: currentYear,
          interest: yearlyInterest.toFixed(2),
          // principal: yearlyPrincipal.toFixed(2),
          principal: principal,             //added
        });
        // yearlyPrincipal = prin;
        yearlyInterest = 0;

        if (payoutEndDate.getMonth() > 2) {
          currentYear = payoutEndDate.getFullYear();
        }
      }

      payoutStartDate = new Date(payoutEndDate);
      index++;
    }

    if (termDays > 0) {
      const remainingDaysInterest =
        prin * (dailyInterestRate / getDaysInYear(payoutStartDate)) * termDays;
      minterest += remainingDaysInterest;
      interest += remainingDaysInterest;
      catchup += remainingDaysInterest;

      // Add the remainingDaysInterest to the current year's yearlyInterest
      yearlyInterest += remainingDaysInterest;

      // Push the termDays portion as part of the monthly payout
      monthlyPayouts.push({
        index: monthlyPayouts.length + 1,
        fromDate: payoutStartDate.toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        toDate: new Date(
          payoutStartDate.getTime() + termDays * 24 * 60 * 60 * 1000
        ).toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }),
        days: termDays,
        base: getDaysInYear(payoutStartDate),
        type: "ACCRUAL",
        interest: remainingDaysInterest.toFixed(2),
        prin: prin,
        // catchup: `₹ ${Math.round(catchup)}`,
        catchup: catchup,                     //added
      });
    }

    // Final yearly payout should include the termDays interest
    yearlyPayouts.push({
      year: currentYear,
      interest: yearlyInterest.toFixed(2),
      principal: yearlyPrincipal.toFixed(2),
    });

    document.getElementById("fdInterestAmount").textContent = Math.round(
      minterest
    )
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");
    document.getElementById("fdMaturityAmt").textContent = Math.round(
      minterest + principal
    )
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");

    const groupedYearlyPayouts = groupYearlyPayouts(yearlyPayouts);

    return {
      monthlyPayouts,
      yearlyPayouts: groupedYearlyPayouts,
    };
  }

  function displayReinvestBreakdown(monthlyPayouts) {
    let payoutStartDate = new Date(dateVal);
    const table = document.querySelector("#table-main table");

    const selectedDay = payoutStartDate.getDate();
    // const rowsPerQuarter = selectedDay === 1 ? 3 : 4;
    const rowsPerQuarter = selectedDay === 1 ? 0 : 4;               //added new line code

    // document.querySelector("#short-term-wrap").style.display="none";
    // document.querySelector("#monthly-wrap").style.display="none";
    // document.querySelector("#reinvestment-wrap").style.display="block";
    table.innerHTML = "";

    // Start by adding only the header to the table
    table.innerHTML = `
    <thead class="table-head">
      <tr class="table-head-row">
        <th class="table-head-data">Date</th>
        <th class="table-head-data">Interest Amount</th>
        <th class="table-head-data">Interest Capitalized</th>
        <th class="table-head-data">Fixed Deposit Balance</th>
      </tr>
    </thead>
    <tbody class="table-body">
    </tbody>
  `;

    // Select the tbody element after it has been added to the DOM
    const tbody = table.querySelector(".table-body");

    // Loop through monthlyPayouts and create <tr> elements for each
    monthlyPayouts.forEach((entry, i) => {
      let toDateObj = new Date(entry.toDate);

      // Subtract one day if not the end of the quarter
      // if (i !== monthlyPayouts.length - 1 && (i + 1) % rowsPerQuarter !== 0) {
      //   toDateObj.setDate(toDateObj.getDate() - 1);
      // }

      //addded new code

      if ((i !== monthlyPayouts.length - 1 && (i + 1) % rowsPerQuarter !== 0) || rowsPerQuarter === 0) {
        toDateObj.setDate(toDateObj.getDate() - 1);
      }
      //end of new code

      // Format the date as per the required format
      let formattedToDate = toDateObj.toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });

      // console.log(formattedToDate);
      // Append each row to the tbody
      //   tbody.innerHTML += `
      //     <tr class="table-body-row">
      //       <td class="table-body-data">${formattedToDate}</td>
      //       <td class="table-body-data">₹ ${new Intl.NumberFormat("en-IN").format(
      //         entry.interest || 0
      //       )}</td>
      //       <td class="table-body-data">${entry.catchup}</td>
      //       <td class="table-body-data">₹ ${new Intl.NumberFormat("en-IN").format(
      //         entry.prin
      //       )}</td>
      //     </tr>
      //   `;
      // });

      //added new code
      tbody.innerHTML += `
  <tr class="table-body-row">
    <td class="table-body-data">${formattedToDate}</td>
    <td class="table-body-data">₹ ${new Intl.NumberFormat("en-IN").format(
        entry.interest || 0
      )}</td>
    <td class="table-body-data">${entry.catchup && `₹ ${new Intl.NumberFormat("en-IN").format(entry.catchup)}`}</td>
    <td class="table-body-data">₹ ${new Intl.NumberFormat("en-IN").format(
        entry.prin
      )}</td>
  </tr>
`;
    });
    //new code ended
    initializeTablePagination("result-table", "prevBtn", "nextBtn");
  }

  function displayYearlyBreakdown(yearlyPayouts) {
    // console.log("yearlyPayouts", yearlyPayouts);
    const table = document.getElementById("yearlyBreakdownTable");

    // Set the table header only once
    table.innerHTML = `  
    <thead class="table-head">
      <tr class="table-head-row">
        <th class="table-head-data">Year</th>
        <th class="table-head-data custom-size-data">Interest</th>
      </tr>
    </thead>
    <tbody class="table-body">
    </tbody>
  `;

    // Select the tbody element after it's been added to the DOM
    const tbody = table.querySelector(".table-body");

    // Loop through yearlyPayouts and create <tr> elements for each
    //   yearlyPayouts.forEach((entry) => {
    //     tbody.innerHTML += `
    //       <tr class="table-body-row">
    //         <td class="table-body-data">${entry.year}</td>
    //         <td class="table-body-data">₹ ${new Intl.NumberFormat("en-IN").format(
    //           entry.interest
    //         )}</td>
    //       </tr>
    //     `;
    //   });
    // }

    //modified code
    yearlyPayouts.forEach((entry) => {
      tbody.innerHTML += `
    <tr class="table-body-row">
      <td class="table-body-data">${entry.year}-${String(Number(entry.year) + 1).slice(-2)}</td>     
      <td class="table-body-data">₹ ${new Intl.NumberFormat("en-IN").format(
        Math.round(entry.interest)
      )}</td>
    </tr>
  `;
    });
  }
  //modified ended


  if (document.querySelector('.calculator-wrp.fd-calculator .calcTabs')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  }
  else {
    // Initialize specific functionalities
    handleInputFocusBlur(
      ".deposit-calculator .inner_form_wrap input[type='text']",
      calculateInterestRate
    );
    handleInputFocusBlur(
      ".deposit-calculator .inner_form_wrap input[type='text']",
      GetValues
    );
    initializeSliders(
      ".fixed-deposit .range_main_wrap.deposit_wrap",
      ["#fdLoanAmount-Amt"],
      GetValues
    );

    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    GetValues();
  }



  function scrollEventForCalc() {
    // Initialize specific functionalities
    handleInputFocusBlur(
      ".deposit-calculator .inner_form_wrap input[type='text']",
      calculateInterestRate
    );
    handleInputFocusBlur(
      ".deposit-calculator .inner_form_wrap input[type='text']",
      GetValues
    );
    initializeSliders(
      ".fixed-deposit .range_main_wrap.deposit_wrap",
      ["#fdLoanAmount-Amt"],
      GetValues
    );

    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    GetValues();
    window.removeEventListener("scroll", scrollEventForCalc);
  }

  //dropdown component
  // Select the .selector-wraplist element
  const selectorbtn = document.querySelector(".fixed-deposit .fixed-select-btn");
  const selectorWrapList = document.querySelector(".fixed-deposit .selector-wraplist");
  selectorbtn.addEventListener("click", function (event) {
    event.stopPropagation();
    selectorWrapList.classList.toggle("active");
    const options = selectorWrapList.querySelector(".options");
    if (options.style.display === "none" || options.style.display === "") {
      options.style.display = "block";
    } else {
      options.style.display = "none";
    }
  });

  // Close the dropdown if clicked anywhere outside the .selector-wraplist
  document.addEventListener("click", function (event) {
    // updateDueDate();
    if (!selectorWrapList.contains(event.target)) {
      selectorWrapList.classList.remove("active"); // Remove 'active' class
      const options = selectorWrapList.querySelector(".options");
      options.style.display = "none"; // Hide the options
    }
  });

  // Handle option selection
  const options = document.querySelectorAll(".selector-wraplist .select-option");
  options.forEach(function (option) {
    option.addEventListener("click", function (event) {
      // Get the selected option's text content
      // const selectedText = this.querySelector(".option-text").textContent;

      //modified
      const selectedText = this.querySelector(".option-text").textContent.trim();
      //modified end

      const sBtnText = selectorWrapList.querySelector(".sBtn-text");
      sBtnText.textContent = selectedText; // Change the text to the selected option
      selectorWrapList.classList.remove("active");
      const optionsList = selectorWrapList.querySelector(".options");
      optionsList.style.display = "none";
      setTimeout(function () {
        if (selectedText == "Short Term (FD)") {
          document.getElementById("fdTermDays-Amt").value = 7;
          document.getElementById("fdTermMonths-Amt").value = 0;
        } else {
          document.getElementById("fdTermDays-Amt").value = 0;
          document.getElementById("fdTermMonths-Amt").value = 12;
        }

        calculateInterestRate();
        GetValues();
        updateDueDate();
        // updateDueDate();
      }, 10);

      document
        .querySelectorAll(".fixed-deposit .tooltip")
        .forEach((tooltip) => (tooltip.style.display = "none"));

      document.querySelectorAll(".fixed-deposit #fdTermDays-Amt").forEach((element) => {
        element.parentElement?.classList.remove("out-of-bounds");
      });
    });
  });

  // Hide And Show Interest Calculation Table
  const fdInterestTableBtn = document.getElementById("showFDInterestCalc");
  const fdInterestTable = document.querySelector(".calculate-table");

  fdInterestTableBtn.addEventListener("click", function () {
    fdInterestTable.classList.toggle("show-calculate-table");

    const offset = 130;
    const tablePosition =
      fdInterestTable.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: tablePosition - offset,
      behavior: "smooth",
    });
  });

  function handleInterestBoxClick() {
    const fdInterestBoxes = document.querySelectorAll(
      ".fixed-deposit #fdInterestBoxes .interest-box"
    );
    fdInterestBoxes.forEach((box) => {
      box.addEventListener("click", () => {
        const depositType = document.getElementById("fdDepositType").textContent;
        // console.log("depositType", depositType);
        if (depositType === "Short Term (FD)") {
          document.getElementById("fdDepositType").textContent = "Reinvestment (FD)";
        }
        // Remove active class from all boxes
        fdInterestBoxes.forEach((b) => b.classList.remove("active"));
        // Add active class to the clicked box
        box.classList.add("active");
        document.getElementById("customer_regular").checked = true;
        // Get the best interest rate from the clicked box
        const bestInterest = box
          .querySelector(".box-heading")
          .textContent.replace("%", "");
        // Set the value of the FDInterestRate input
        document.getElementById("FDInterestRate").textContent =
          bestInterest + "%";
        // Log for debugging
        GetValues();
      });
    });
  }

  // Call the function to initialize event listeners
  handleInterestBoxClick();


  const dateInput = document.getElementById("fdDateValue");
  const tooltip = dateInput.nextElementSibling;
  tooltip.style.display = "none";
  updateDueDate();
  dateInput.addEventListener("blur", function () {
    if (!dateInput.value.trim()) {
      tooltip.style.display = "inline";
    } else {
      tooltip.style.display = "none";
    }
  });


  // Function to initialize radio button values
  function initializeRadioButtons() {
    const radioButtons = document.querySelectorAll(
      '.fixed-deposit .quick-selection-flags input[type="radio"]'
    );
    radioButtons.forEach((radio) => {
      // Get the data-value attribute
      const dataValue = radio.getAttribute("data-value");
      // Set the value attribute if data-value is a valid number
      const numericValue = parseFloat(dataValue);
      if (!isNaN(numericValue)) {
        radio.value = numericValue;
      } else {
        console.error(`Invalid data-value for radio button with id: ${radio.id}`);
        // Optionally set a default value
        radio.value = 0;
      }
    });
  }

  // Initialize the radio buttons on page load
  initializeRadioButtons();
  // document.addEventListener("DOMContentLoaded", initializeRadioButtons);


  const slider = document.getElementById("fdLoanRange");
  const radioButtons = document.querySelectorAll(
    '.fixed-deposit .form-group.frequency input[type="radio"]'
  );

  // Ensure the slider is initialized as a noUiSlider
  if (slider.noUiSlider) {
    slider.noUiSlider.on("slide", () => {
      radioButtons.forEach((radio) => {
        radio.checked = false;
      });
    });
  }


  document
    .getElementById("fdTermMonths-Amt")
    .addEventListener("input", function (event) {
      const input = event.target;
      let value = input.value;
      if (value !== "" && (Number(value) < 0 || Number(value) > 120)) {
        value = value.slice(0, -1); // Remove last entered character if invalid
      }
      input.value = value;
      calculateInterestRate();      //added
    });

  document
    .getElementById("fdTermDays-Amt")
    .addEventListener("input", function (event) {
      const input = event.target;
      let value = input.value;

      // Remove non-numeric characters
      value = value.replace(/[^0-9]/g, "");

      // Ensure the value is between 0 and 31

      GetValues();

      const depositTypeElement = document.getElementById("fdDepositType");
      const depositType = depositTypeElement?.textContent?.trim()?.toLowerCase();

      if (depositType === "short term (fd)") {
        if (value !== "" && (Number(value) < 0 || Number(value) > 180)) {
          // console.log("asdasdsasda"+value)
          value = value.slice(0, -1); // Remove last entered character if invalid
        }
        input.value = value;
        setTimeout(() => {
          document.getElementById("fdTermMonths-Amt").value = 0;
          updateDueDate();
        }, 1);
      } else {
        if (value !== "" && (Number(value) < 0 || Number(value) > 31)) {
          // console.log("asdasdsasda"+value)
          value = value.slice(0, -1); // Remove last entered character if invalid
        }
        input.value = value;
      }
      calculateInterestRate();      //added
    });

  // document
  //   .getElementById("fdTermDays-Amt")
  //   .addEventListener("blur", function (event) {

  //   });
  // Helper function to validate the days input based on months
  // Select input fields
  const monthInput = document.getElementById("fdTermMonths-Amt");
  const dayInput = document.getElementById("fdTermDays-Amt");

  // Validation for month input
  monthInput.addEventListener("blur", () => {
    let monthValue = parseInt(monthInput.value.trim(), 10);
    let dayValue = parseInt(dayInput.value.trim(), 10);
    const tooltip = monthInput.nextElementSibling;

    // Add or remove the 'out-of-bounds' class based on the entered value
    if (isNaN(monthValue) || monthValue < 1 || monthValue > 180) {
      monthInput.parentElement.classList.add("out-of-bounds");
      tooltip.style.display = "block";
    } else {
      monthInput.parentElement.classList.remove("out-of-bounds");
      tooltip.style.display = "none";
    }

    // Set default value to 6 if the entered number is less than 6
    if (isNaN(monthValue) || monthValue < 6) {
      monthInput.parentElement.classList.remove("out-of-bounds");
      tooltip.style.display = "none";
      monthInput.value = 6;
      if (dayValue < 1) {
        dayInput.value = 1;
      }
    }
    if (dayValue < 1 && monthValue <= 6) {
      monthInput.parentElement.classList.remove("out-of-bounds");
      tooltip.style.display = "none";
      monthInput.value = 6;
      dayInput.value = 1;
    }
    calculateInterestRate();
    GetValues();
    updateDueDate();
  });
  // console.log("dayInput", dayInput);
  // Validation for day input
  dayInput.addEventListener("blur", (event) => {
    // debugger;
    const tooltip = dayInput.nextElementSibling;
    // debugger;
    // event.stopImmediatePropagation();
    const depositTypeElement = document.getElementById("fdDepositType");
    const depositType = depositTypeElement?.textContent?.trim();
    // console.log("depo ==>", depositType);
    const monthValue = parseInt(monthInput.value, 10);
    let dayValue = parseInt(dayInput.value, 10);
    // debugger;

    // debugger;
    // Make at least 1 day mandatory
    if (depositType === "Short Term (FD)") {
      if (isNaN(dayValue) || dayValue < 7) {
        dayInput.parentElement.classList.remove("out-of-bounds");
        tooltip.style.display = "none";
        dayInput.value = 7;
      }
    } else {
      if ((isNaN(dayValue) || dayValue < 1) && monthValue <= 6) {
        dayInput.parentElement.classList.remove("out-of-bounds");
        tooltip.style.display = "none";
        dayInput.value = 1;
      }
      if ((isNaN(dayValue) || dayValue < 0) && monthValue > 6) {
        dayInput.parentElement.classList.remove("out-of-bounds");
        tooltip.style.display = "none";
        dayInput.value = 0;
      }
    }
    // if (depositType === "Short Term (FD)") {
    //   setTimeout(() => {
    //     document.getElementById("fdTermMonths-Amt").value = 0;
    //     updateDueDate();
    //   }, 1);
    // }
    calculateInterestRate();
    GetValues();
    updateDueDate();
  });

  // Allow only numeric input
  const numericInputs = document.querySelectorAll(".fixed-deposit .numericOnly");
  numericInputs.forEach((input) => {
    input.addEventListener("input", (event) => {
      event.target.value = event.target.value.replace(/[^0-9]/g, "");
    });
    // GetValues();
  });


  const inputField = document.getElementById("fdTermDays-Amt");
  const dropdown = document.getElementById("fdDepositType");
  const tooltipContent = inputField.nextElementSibling; // Tooltip next to the input
  const parentElement = inputField.closest(".input_wrap"); // Parent element for toggling class
  // Event listener for input change
  inputField.addEventListener("input", () => {
    validateInput();
  });

  // Event listener for dropdown change (if applicable)
  //   updateTooltipMessage();
  //   validateInput();
  // });

  // Function to validate the input value
  function validateInput() {
    const value = parseInt(inputField.value.trim(), 10); // Parse the input value
    const dropdownValue = dropdown.textContent.trim(); // Get the dropdown value

    if (dropdownValue === "Short Term (FD)") {
      // Validate for Short Term (FD)

      if (value < 7 || value > 180 || isNaN(value)) {
        showError();
        updateTooltipMessage();
        // validateInput();
      } else {
        clearError();
      }
    } else {
      // Clear error if not "Short Term (FD)"
      clearError();
    }
  }

  // Function to update tooltip message
  function updateTooltipMessage() {
    const dropdownValue = dropdown.textContent.trim(); // Get the dropdown value
    if (dropdownValue === "Short Term (FD)") {
      tooltipContent.textContent = "Days should be minimum 7 and maximum 180.";
    } else {
      tooltipContent.textContent =
        "Minimum Period of Deposit should be 6 Months 1 Day.";
    }
  }

  // Function to show the error
  function showError() {
    tooltipContent.style.display = "inline-block"; // Show tooltip
    parentElement.classList.add("out-of-bounds"); // Add error class
  }

  // Function to clear the error
  function clearError() {
    tooltipContent.style.display = "none"; // Hide tooltip
    parentElement.classList.remove("out-of-bounds"); // Remove error class
  }
  updateTooltipMessage();

  //Update this code if the interest rates doesn't match your data structure
  // function convertToInterestMapping(data) {
  //   // const interestMapping = {};

  //   data.forEach(item => {
  //     const { min, rate } = item;

  //     // Convert min days → months and days
  //     const months = Math.floor(min / 30);
  //     const days = min % 30;

  //     // Always override previous value
  //     interestMapping[`${rate}%`] = { months, days };
  //   });

  //   return interestMapping;
  // }

  // Add event listener to the parent container to handle clicks on the interest boxes
  const interestBoxes = document.getElementById("fdInterestBoxes");

  // Reference to the input fields
  const monthsInput = document.getElementById("fdTermMonths-Amt");
  const daysInput = document.getElementById("fdTermDays-Amt");
  // Mapping box heading values to months and days
  // const interestMapping = convertToInterestMapping(interestRates);
  // const interestMapping = convertToInterestMapping(toFixedInterestRate);


  interestBoxes.addEventListener("click", (event) => {
    const dropdown = document.getElementById("fdDepositType");
    const dropdownValue = dropdown.textContent.trim(); // Get the dropdown value
    // Check if the clicked element or its parent has the class "interest-box"
    let targetBox = event.target.closest(".interest-box");

    if (targetBox) {
      // Remove the active class from all boxes
      document
        .querySelectorAll(".fixed-deposit .interest-box")
        .forEach((box) => box.classList.remove("active"));

      // Add the active class to the clicked box
      targetBox.classList.add("active");

      // Get the box heading text (percentage value)
      const heading = targetBox.querySelector(".box-heading").textContent.trim();

      // Check if the deposit type is not "Short Term (FD)"
      if (dropdownValue !== "Short Term (FD)" && interestMapping[heading]) {
        // Update the input fields if the heading matches the mapping
        monthsInput.value = interestMapping[heading].months;
        daysInput.value = interestMapping[heading].days;
      }
    }
    GetValues();
    updateDueDate();
  });

  function updateDueDate() {
    // Get term values
    const termMonths =
      parseInt(document.getElementById("fdTermMonths-Amt").value, 10) || 0;
    const termDays =
      parseInt(document.getElementById("fdTermDays-Amt").value, 10) || 0;

    // Get base date from fdDateValue element
    const fdDateValue = document.getElementById("fdDateValue").value;

    // Parse the date (assuming the input format is 'DD-MM-YYYY')
    const [day, month, year] = fdDateValue.split("-").map(Number);
    const baseDate = new Date(year, month - 1, day);
    // Validate the parsed date
    if (isNaN(baseDate)) {
      document.getElementById("dueDate").textContent = "Invalid Date";
      return;
    }
    // Calculate the target end date
    baseDate.setMonth(baseDate.getMonth() + termMonths);
    baseDate.setDate(baseDate.getDate() + termDays);

    // Format the result
    const formattedDate =
      baseDate instanceof Date && !isNaN(baseDate)
        ? `${String(baseDate.getDate()).padStart(2, "0")}-${String(
          baseDate.getMonth() + 1
        ).padStart(2, "0")}-${baseDate.getFullYear()}`
        : "Invalid Date";

    // Update the due date element
    document.getElementById("dueDate").textContent = formattedDate;
  }

  // Add event listeners to validate inputs
  function month_Day_Input(inputId, minValue, parentClass) {
    const input = document.getElementById(inputId);
    const input1 = document.getElementById("fdTermDays-Amt");
    const tooltip = input.nextElementSibling;

    input.addEventListener("keyup", () => {
      // debugger;
      const parent = input.closest(`.${parentClass}`);
      const value = parseFloat(input.value);
      const value1 = parseFloat(input1.value);
      // debugger;

      if (isNaN(value)) {
        parent.classList.add("out-of-bounds");
        tooltip.style.display = "block";
        tooltip.textContent = "Invalid Input.";
      } else if (value < minValue || (value === minValue && value1 < 1)) {
        parent.classList.add("out-of-bounds");
        tooltip.style.display = "block";
        tooltip.textContent =
          "Minimum Period of Deposit should be 6 Months 1 Day.";
      } else {
        parent.classList.remove("out-of-bounds");
        tooltip.style.display = "none";
        tooltip.textContent =
          "Minimum Period of Deposit should be 6 Months 1 Day.";
      }
      GetValues();
      updateDueDate();
    });
    GetValues();
    updateDueDate();
  }
  function month_Day_Input1(inputId, minValue, parentClass) {
    const input = document.getElementById(inputId);
    const input1 = document.getElementById("fdTermMonths-Amt");
    const tooltip = input.nextElementSibling;
    input.addEventListener("keyup", () => {
      // debugger;
      let fdDepositType = document
        .getElementById("fdDepositType")
        .textContent.trim();

      const parent = input.closest(`.${parentClass}`);
      const value = parseFloat(input.value);
      const value1 = parseFloat(input1.value);

      if (fdDepositType === "Short Term (FD)") {
        if (isNaN(value)) {
          parent.classList.add("out-of-bounds");
          tooltip.style.display = "block";
          tooltip.textContent = "Invalid Input.";
        } else if (value < 7) {
          parent.classList.add("out-of-bounds");
          tooltip.style.display = "block";
          tooltip.textContent = "Days should be minimum 7 and maximum 180.";
        } else {
          parent.classList.remove("out-of-bounds");
          tooltip.style.display = "none";
        }
      } else {
        if (isNaN(value)) {
          parent.classList.add("out-of-bounds");
          tooltip.style.display = "block";
          tooltip.textContent = "Invalid Input.";
        } else if (value1 <= 6 && value < minValue) {
          parent.classList.add("out-of-bounds");
          tooltip.style.display = "block";
          tooltip.textContent =
            "Minimum Period of Deposit should be 6 Months 1 Day.";
        } else {
          parent.classList.remove("out-of-bounds");
          tooltip.style.display = "none";
          tooltip.textContent =
            "Minimum Period of Deposit should be 6 Months 1 Day.";
        }
      }
      GetValues();
      updateDueDate();
    });

    // input.addEventListener("blur", () => {
    //   const parent = input.closest(`.${parentClass}`);
    //   console.log("Blur event triggered", input.value.trim());
    //   if (input.value.trim() === "") {
    //     input.value = minValue;
    //     tooltip.style.display = "none";
    //     parent.classList.remove("out-of-bounds");
    //   }
    //   GetValues();
    //   updateDueDate();
    // });

    GetValues();
    updateDueDate();
  }

  // Apply validation for fdTermMonths-Amt
  month_Day_Input("fdTermMonths-Amt", 6, "input_wrap");

  // Apply validation for fdTermDays-Amt
  month_Day_Input1("fdTermDays-Amt", 1, "input_wrap");

  // Select the input and span elements
  const fdLoanInput = document.getElementById("fdLoanAmount-Amt");
  const fdMaturitySpan = document.getElementById("fdMaturityAmt");

  function updateMaturityAmount() {
    // Check if the input value is a valid number
    const loanAmount = fdLoanInput.value.trim();

    // If the input is blank or contains invalid characters, set span to 0
    if (loanAmount === "" || isNaN(Number(loanAmount))) {
      fdMaturitySpan.textContent = "0";
      fdInterestAmount.textContent = "0";
    } else {
      // Update the span with the formatted value if input is valid
      fdMaturitySpan.textContent = Number(loanAmount).toLocaleString("en-IN");
    }
  }

  // Add event listener to the input field to detect changes
  fdLoanInput.addEventListener("keydown", () => {
    // Filter out any non-numeric characters from the input
    fdLoanInput.value = fdLoanInput.value.replace(/[^\d]/g, "");
    updateMaturityAmount();
  });

  // Ensure `fdLoanInput` field has a default state if empty
  fdLoanInput.addEventListener("keydown", () => {
    if (fdLoanInput.value.trim() === "") {
      fdLoanInput.value = "0";
    }
    updateMaturityAmount();
  });
  fdLoanInput.addEventListener("blur", () => {
    if (fdLoanInput.value.trim() === "") {
      fdLoanInput.value = "0";
    }
    GetValues();
    updateDueDate();
  });

  document
    .getElementById("fdTermDays-Amt")
    .addEventListener("focus", function () {
      let fdTermMonthsAmt = document.getElementById("fdTermMonths-Amt");
      let self = this; // Capture the correct reference to 'this'
      document.querySelectorAll(".fixed-deposit .tooltip").forEach(function (tooltip) {
        tooltip.style.display = "none";
      });

      setTimeout(function () {
        // console.log(fdTermMonthsAmt.value);
        if (fdTermMonthsAmt.value > 6) {
          self.parentElement.classList.remove("out-of-bounds"); // Remove the class from the parent element

          document.querySelectorAll(".fixed-deposit .tooltip").forEach(function (tooltip) {
            tooltip.style.display = "none";
          });
        }
      }, 200);
    });

  document
    .getElementById("fdTermMonths-Amt")
    .addEventListener("focus", function () {
      const fdTermDaysParent =
        document.getElementById("fdTermDays-Amt").parentElement;
      const tooltip = document.querySelector("tooltip");
      setTimeout(function () {
        fdTermDaysParent.classList.remove("out-of-bounds");

        document.querySelectorAll(".fixed-deposit .tooltip").forEach(function (tooltip) {
          tooltip.style.display = "none";
        });
      }, 200);
    });

  // Initial call to handle the default state
  updateMaturityAmount();
}


if (document.querySelector('.fd-calculator.calculator-wrp')?.classList.contains('deposit-calculator')) {
  let setTodaysDate = new Date().toISOString().split("T")[0];
  let dateVal = (document.getElementById("fdDateValue").value = setTodaysDate);
  fetchFixedInterestRates("GET", `${dynamicURL}${xfPath}`)
    .then(response => {
      const docXF = parser.parseFromString(response, "text/html");
      const interestTablesEle = docXF.querySelector(".fdAmount-tablewrap");
      interestRates = parseInterestRateTable(interestTablesEle);
      initializeFixedDeposit(interestRates,dateVal);
    })
    .catch(error => {
      console.error("Error:", error);
    });
}

// function to segragate the interest rate table data
function parseInterestRateTable(interestTablesEle) {
  const rows = interestTablesEle.querySelectorAll("table tbody tr");
  const slabs = [];

  rows.forEach((row, index) => {
    if (index === 0) return; // skip header row under <tbody>

    const cols = row.querySelectorAll("td");
    if (cols.length !== 3) return;

    let rangeText = cols[0].textContent.trim();
    let normalRate = parseFloat(cols[1].textContent.replace("%", ""));
    let seniorRate = parseFloat(cols[2].textContent.replace("%", ""));

    let { min, max } = parseRange(rangeText);

    slabs.push({
      range: rangeText,
      min,
      max,
      rate: normalRate,
      senior: seniorRate
    });
  });
  return slabs;
}

// function convertTenorToDays(text) {
//   if (!text) return 0;

//   text = text
//     .toLowerCase()
//     .replace(/</g, "")
//     .replace(/>/g, "")
//     .replace(/=/g, "")
//     .trim();

//   let days = 0;
//   // Years
//   const yearMatch = text.match(/(\d+)\s*(year|years|yr|yrs)/);
//   if (yearMatch) days += parseInt(yearMatch[1], 10) * 365;

//   // Months
//   const monthMatch = text.match(/(\d+)\s*(month|months)/);
//   if (monthMatch) days += parseInt(monthMatch[1], 10) * 30;

//   // Days (allow optional space between number and "day")
//   const dayMatch = text.match(/(\d+)\s*(day|days)/);
//   if (dayMatch) days += parseInt(dayMatch[1], 10);

//   // 🔹 If nothing matched, assume number = days
//   if (!yearMatch && !monthMatch && !dayMatch) {
//     const numMatch = text.match(/(\d+)/);
//     if (numMatch) days += parseInt(numMatch[1], 10);
//   }

//   return days;
// }



//Interest rate parsing helper functions

function convertTenorToDays(text) {
  if (!text) return 0;

  text = text
    .toLowerCase()
    .replace(/[<>==]/g, "")
    .trim();

  let years = 0;
  let months = 0;
  let days = 0;

  const yearMatch = text.match(/(\d+)\s*(year|years|yr|yrs)/);
  if (yearMatch) years = parseInt(yearMatch[1], 10);

  const monthMatch = text.match(/(\d+)\s*(month|months)/);
  if (monthMatch) months = parseInt(monthMatch[1], 10);

  const dayMatch = text.match(/(\d+)\s*(day|days)/);
  if (dayMatch) days = parseInt(dayMatch[1], 10);

  // 🔹 Convert months > 12 into years
  if (months >= 12) {
    years += Math.floor(months / 12);
    months = months % 12;
  }

  return years * 365 + months * 30 + days;
}


function parseRange(rangeText) {
  rangeText = rangeText
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\(.*?\)/g, "") // remove (35 months)
    .replace(/–|—/g, "-")
    .replace(/\s+/g, "")
    .toLowerCase()
    .trim();

  let minText = "";
  let maxText = "";

  let isLT = false;
  let isLTE = false;
  let isGT = false;
  let isGTE = false;

  // Order matters
  if (rangeText.includes(">=")) {
    isGTE = true;
    [, minText] = rangeText.split(">=");
  }
  else if (rangeText.includes(">")) {
    isGT = true;
    [, minText] = rangeText.split(">");
  }
  else if (rangeText.includes("<=")) {
    isLTE = true;
    [minText, maxText] = rangeText.split("<=");
  }
  else if (rangeText.includes("<")) {
    isLT = true;
    [minText, maxText] = rangeText.split("<");
  }
  else if (rangeText.includes("to")) {
    [minText, maxText] = rangeText.split("to");
  }
  else if (rangeText.includes("-")) {
    [minText, maxText] = rangeText.split("-");
  }
  else {
    // Single tenor like "35 months"
    minText = rangeText;
    maxText = rangeText;
  }

  let min = convertTenorToDays(minText);
  let max = convertTenorToDays(maxText);

  // Boundary corrections
  if (isLT && max > 0) max -= 1;      // < X
  if (isGT && min > 0) min += 1;      // > X

  return { min, max };
}

