/* eslint-disable max-len */
import flatpickr from 'flatpickr';
import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI, pageRedirect, removeCommas } from "../../../js/calculatorsCommonScript";
import 'flatpickr/dist/flatpickr.css';
import { fetchFixedInterestRates } from '../../fixedDeposit/js/api-call.js';


if (document.querySelector(".calculatorsWrapper")?.classList.contains("calc-rd")) {
  const dynamicURL = window.location.origin;
  const parser = new DOMParser();
  const xfPath = document.getElementById("recurring-deposit-calc").dataset.xfpath;
  fetchFixedInterestRates("GET", `${dynamicURL}${xfPath}`)
    .then(response => {
      const docXF = parser.parseFromString(response, "text/html");

      const rdTableEle = docXF.querySelector(".fdAmount-tablewrap");

      let rdRateSlabs = parseRDRateTable(rdTableEle);
      initializeRecurringDepositCalculator(rdRateSlabs);
    })
    .catch(error => {
      console.error("Error:", error);
    });
}
function parseRDRateTable(tableEle) {
  const rows = tableEle.querySelectorAll("table tbody tr");
  const slabs = [];

  rows.forEach((row, index) => {
    if (index === 0 && row.querySelectorAll("th").length > 0) return; // skip header

    const cols = row.querySelectorAll("td");
    if (cols.length < 3) return;

    const periodText = cols[0].textContent.trim();   // "6 Months"
    const rate = parseFloat(cols[1].textContent.replace("%", ""));
    const senior = parseFloat(cols[2].textContent.replace("%", ""));
    const effectiveFrom = cols[3]?.textContent.trim() || "";

    const months = convertTenorToMonths(periodText);

    if (months > 0) {
      slabs.push({
        period: periodText,
        months,
        rate,
        senior,
        effectiveFrom
      });
    }
  });

  // Sort ascending by months (important!)
  return slabs.sort((a, b) => a.months - b.months);
}

function attachEventListeners() {
    const slider = document.getElementById("rdRange");
  const radioButtons = document.querySelectorAll(
    '.recurring-deposit-calculator .form-group.frequency input[type="radio"]'
  );

  // Ensure the slider is initialized as a noUiSlider
  if (slider.noUiSlider) {
    slider.noUiSlider.on("slide", () => {
      radioButtons.forEach((radio) => {
        radio.checked = false;
      });
    });
  }
}

function convertTenorToMonths(text) {
  if (!text) return 0;

  text = text.toLowerCase().trim().replace(/\s+/g, "");
  let months = 0;
  
  const yearMatch = text.match(/(\d+)\s*(year|years|yr|yrs)/);
  const monthMatch = text.match(/(\d+)\s*(month|months)/);

  if (yearMatch) months += parseInt(yearMatch[1], 10) * 12;
  if (monthMatch) months += parseInt(monthMatch[1], 10);

  return months;
}

function getRDRateByMonths(totalMonths, slabs) {
  return slabs
    .filter(slab => slab.months <= totalMonths)
    .sort((a, b) => b.months - a.months)[0];
}




function initializeRecurringDepositCalculator(rdRateSlabs) {

  if (document.querySelector(".calculatorsWrapper")?.classList.contains("calc-rd")) {
    // let rdDateValue;
    let rdDateValue;
    const rdBaseRate = parseFloat(document.getElementById("recurring-deposit-calc").dataset.baserate) || 4.5;
    const rdSeniorCitizenAdjustment = 0.5;

    if (document.querySelector('.recurring-deposit-calculator .calculatorsWrapper')?.classList.contains('calc-rd')) {
      // let rdSelectedYears =
      // parseInt(document.getElementById("rdSelectedYear").textContent, 10) || 0;
      // let selectedMonth =
      // parseInt(document.getElementById("rdSelectedMonth").textContent, 10) || 0;


      // window.onload = function () {

      //   if (rdSelectedYears === 0) {
      //     rdSelectedYears = document.getElementById(
      //       "rdSelectedYear"
      //     ).textContent = 0;
      //   }
      //   if (selectedMonth === 0) {
      //     selectedMonth = document.getElementById(
      //       "rdSelectedMonth"
      //     ).textContent = 6;
      //     GetValues();
      //   }
      // };

      let quickSelectedVal = document.querySelectorAll('.recurring-deposit-calculator .fieldset input[data-value]');
      if (quickSelectedVal.length > 0) {
        quickSelectedVal.forEach((eachvalue) => {
          if (eachvalue.dataset.value == eachvalue.dataset.initial_amount) {
            eachvalue.setAttribute('checked', 'true');
          }
        })
      }

      function checkNearestHundred(val) {
        // debugger;
        // console.log('hi')
        // console.log(input.target.value)
        // debugger
        let value = parseInt(val);

        if (!isNaN(value)) {
          // Round the value to the nearest 100
          const roundedValue = Math.round(value / 100) * 100;
          document.getElementById('rdDeposit-Amt').value = roundedValue
          // Set the rounded value back to the input
          // return roundedValue;
        }
      }
      const rdDateInput = document.querySelector("#rdDateValue");

      flatpickr("#rdDateValue", {
        dateFormat: "d-m-Y",
        // dateFormat: "Y-m-d",
        defaultDate: new Date(),
        maxDate: "31-12-2099",
        allowInput: false, // Allow manual input if needed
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
          // console.log("Selected date:", dateStr);
          document.getElementById("rdDateValue").value = dateStr;
        },
        onClose: (selectedDates, dateStr, instance) => {
          const input = document.getElementById("rdDateValue");
          const tooltip = input.nextElementSibling;
          const validDatePattern = /^\d{2}-\d{2}-\d{4}$/; // DD-MM-YYYY format

          if (validDatePattern.test(dateStr)) {
            tooltip.style.display = "none"; // Hide the tooltip
          } else {
            tooltip.style.display = "inline"; // Show the tooltip
          }
        },
      });

      // Limit year input to exactly 4 digits
      document.addEventListener("input", (e) => {
        const target = e.target;
        if (
          target.classList.contains("numInput") &&
          target.classList.contains("cur-year")
        ) {
          const rdYearValue = target.value.replace(/\D/g, ""); // Remove any non-numeric characters
          if (rdYearValue.length > 4) {
            target.value = rdYearValue.slice(0, 4); // Restrict to 4 digits
          } else {
            target.value = rdYearValue;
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
          let rdYearValue = parseInt(target.value, 10); // Parse year value as an integer

          // Validate and reset the year value
          if (isNaN(rdYearValue)) {
            target.value = "2000"; // Default to minimum year if invalid
          } else if (rdYearValue < 2000) {
            target.value = "2000"; // Set minimum year
          } else if (rdYearValue > 2099) {
            target.value = "2099"; // Set maximum year
          }

          // console.log("Final year value:", target.value);
        }
      });

      // limit date input

      function tenureSelector() {
        const rdSelectedYear = document.getElementById("rdSelectedYear");
        const rdSelectedMonth = document.getElementById("rdSelectedMonth");
        // const rdSelectedMonthOptions = document.querySelectorAll("#rdSelectedMonth ~ ul.options .select-option");

        const rdSelectedMonthOptions = document
          .querySelectorAll(".selector-wraplist")[1] // Select the second selector-wraplist
          .querySelectorAll("ul.options .select-option");
        const rdSelectedYearOptions = document
          .querySelectorAll(".selector-wraplist")[0] // Select the second selector-wraplist
          .querySelectorAll("ul.options .select-option");

        // console.log('select year', rdSelectedMonthOptions)


        if (rdSelectedYear.textContent.trim() === "0") {


          // Disable the first two <li> elements
          rdSelectedMonthOptions[0].classList.add("disabled");
          rdSelectedMonthOptions[1].classList.add("disabled");
          rdSelectedMonthOptions[0].style.pointerEvents = "none";
          rdSelectedMonthOptions[1].style.pointerEvents = "none";
          rdSelectedMonthOptions[0].style.opacity = "0.5";
          rdSelectedMonthOptions[1].style.opacity = "0.5";
          // document.getElementById("rdSelectedMonth").textContent=6;
        } else {
          // Re-enable them if the condition is not met
          rdSelectedMonthOptions[0].classList.remove("disabled");
          rdSelectedMonthOptions[1].classList.remove("disabled");
          rdSelectedMonthOptions[0].style.pointerEvents = "auto";
          rdSelectedMonthOptions[1].style.pointerEvents = "auto";
          rdSelectedMonthOptions[0].style.opacity = "1";
          rdSelectedMonthOptions[1].style.opacity = "1";
        }


        if (rdSelectedMonth.textContent.trim() === "0" || rdSelectedMonth.textContent.trim() === "3") {
          rdSelectedYearOptions[0].classList.add("disabled");
          rdSelectedYearOptions[0].style.pointerEvents = "none";
          rdSelectedYearOptions[0].style.opacity = "0.5";

        } else {
          rdSelectedYearOptions[0].classList.remove("disabled");
          rdSelectedYearOptions[0].style.pointerEvents = "auto";
          rdSelectedYearOptions[0].style.opacity = "1";

        }
        GetValues();
        // rdUpdateDueDate();
      }


      // const monthSelect =document.getElementById("rdSelectedYear").textContent;


      // // Update the interest rate when the page loads
      // rdUpdateInterestRate();
      document.getElementById("rdDeposit-Amt").addEventListener('blur', () => {
        checkNearestHundred(document.getElementById("rdDeposit-Amt").value.replace(/,/g, ""))
      })

      // Call the function to initialize event listeners
      handleCustomerValueChange();

      // Call the functions to initialize
      handleQuickSelectionClick();

      // Select all .selector-wraplist elements
      const selectorWrapLists = document.querySelectorAll(".recurring-deposit-calculator .selector-wraplist");

      // Add a variable to keep track of the currently open dropdown
      let activeDropdown = null;

      // Iterate through each .selector-wraplist element
      selectorWrapLists.forEach((selectorWrapList) => {
        const selectorBtn = selectorWrapList.querySelector(".recurring-select-btn");
        const optionsList = selectorWrapList.querySelector(".options");
        const sBtnText = selectorWrapList.querySelector(".sBtn-text");
        const options = selectorWrapList.querySelectorAll(".select-option");

        // Add click event listener to toggle the active class and display options
        selectorBtn.addEventListener("click", function (event) {
          event.stopPropagation(); // Prevent click from propagating to the document

          // Close any other open dropdown
          if (activeDropdown && activeDropdown !== selectorWrapList) {
            activeDropdown.classList.remove("active");
            const activeOptionsList = activeDropdown.querySelector(".options");
            activeOptionsList.style.display = "none";
          }

          // Toggle the 'active' class on the clicked element
          const isCurrentlyActive = selectorWrapList.classList.contains("active");
          if (isCurrentlyActive) {
            selectorWrapList.classList.remove("active");
            optionsList.style.display = "none";
            activeDropdown = null;
          } else {
            selectorWrapList.classList.add("active");
            optionsList.style.display = "block";
            activeDropdown = selectorWrapList;
          }
        });

        // Handle option selection
        options.forEach((option) => {
          option.addEventListener("click", function () {
            // Get the selected option's text content
            const selectedText = this.querySelector(".option-text").textContent;

            // Update the displayed button text
            sBtnText.textContent = selectedText;

            // Close the dropdown
            selectorWrapList.classList.remove("active");
            optionsList.style.display = "none";
            activeDropdown = null;

            // Trigger custom logic, if needed
            tenureSelector();
            GetValues();
          });
        });
      });

      // Add a document click event listener to close any open dropdown when clicking outside
      document.addEventListener("click", () => {
        if (activeDropdown) {
          activeDropdown.classList.remove("active");
          const activeOptionsList = activeDropdown.querySelector(".options");
          activeOptionsList.style.display = "none";
          activeDropdown = null;
        }
      });

      // Close all dropdowns if clicked anywhere outside
      document.addEventListener("click", function (event) {
        selectorWrapLists.forEach((selectorWrapList) => {
          if (!selectorWrapList.contains(event.target)) {
            const optionsList = selectorWrapList.querySelector(".options");
            selectorWrapList.classList.remove("active"); // Remove 'active' class
            optionsList.style.display = "none"; // Hide options
          }
        });
      });



      const slider = document.getElementById("rdRange");
      const radioButtons = document.querySelectorAll(
        '.recurring-deposit-calculator .form-group.frequency input[type="radio"]'
      );

      // Ensure the slider is initialized as a noUiSlider
      if (slider.noUiSlider) {
        slider.noUiSlider.on("slide", () => {
          radioButtons.forEach((radio) => {
            radio.checked = false;
          });
        });
      }



      let rdSelectedYears =
        parseInt(document.getElementById("rdSelectedYear").textContent, 10) || 0;
      let selectedMonth =
        parseInt(document.getElementById("rdSelectedMonth").textContent, 10) || 0;

      if (rdSelectedYears === 0) {
        rdSelectedYears = document.getElementById(
          "rdSelectedYear"
        ).textContent = 0;
      }
      if (selectedMonth === 0) {
        selectedMonth = document.getElementById(
          "rdSelectedMonth"
        ).textContent = 6;
        GetValues();
      }


      setTimeout(() => {
        tenureSelector();
        GetValues();
      }, 700);



      const dateInput = document.getElementById("rdDateValue");
      const tooltip = dateInput.nextElementSibling;
      tooltip.style.display = "none";
      dateInput.addEventListener("blur", function () {
        if (!dateInput.value.trim()) {
          tooltip.style.display = "inline";
        } else {
          tooltip.style.display = "none";
        }
      });


      // JavaScript to handle the dropdown functionality
      if (document.querySelector('.recurring-deposit-calculator .calculatorsWrapper')?.dataset.calclazy == 'false') {
        window.addEventListener("scroll", scrollEventForCalc);
      } else {
        handleInputFocusBlur(
          ".deposit-calculator .inner_form_wrap input[type='text']",
          GetValues
        );
        initializeSliders(
          ".recurring-deposit-calculator .range_main_wrap.deposit_wrap",
          ["#rdDeposit-Amt"],
          GetValues
        );
        validateNumericInputs(".numericOnly");
        validateNumericDotInputs(".numericDotInputs");
        GetValues();
        attachEventListeners();
      }

    }

    function scrollEventForCalc() {
      handleInputFocusBlur(
        ".deposit-calculator .inner_form_wrap input[type='text']",
        GetValues
      );
      initializeSliders(
        ".recurring-deposit-calculator .range_main_wrap.deposit_wrap",
        ["#rdDeposit-Amt"],
        GetValues
      );
      validateNumericInputs(".numericOnly");
      validateNumericDotInputs(".numericDotInputs");
      GetValues();

      window.removeEventListener("scroll", scrollEventForCalc);
    }


    function handleQuickSelectionClick() {
      const quickSelectionInputs = document.querySelectorAll(
        ".recurring-deposit-calculator .quick-selection-flags input"
      );
      const tractorLoanInput = document.getElementById("rdDeposit-Amt");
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
      });

      document
        .querySelectorAll(".recurring-deposit-calculator .quick-selection-flags input")
        .forEach(function (input) {
          input.addEventListener("click", function () {
            // debugger
            const value = parseInt(this.getAttribute("data-value"));
            const rdDepositInput = document.getElementById("rdDeposit-Amt");

            // Update input value
            rdDepositInput.value = value
              .toLocaleString("en-IN", {
                maximumFractionDigits: 0,
              })
              .replace(/\.0+$/, "");

            // Update noUiSlider directly
            const slider = document.querySelector(".recurring-deposit-calculator .slider").noUiSlider;

            slider.set(value);
            // handleInputFocusBlur(
            //   rdDepositInput,
            //   GetValues
            // );
            let innerFormWrap = rdDepositInput.closest(".inner_form_wrap");
            let inputWrap = rdDepositInput.closest(".input_wrap");
            let tooltip = inputWrap.querySelector(".tooltip");
            let slidernew = innerFormWrap.querySelector(".slider");
            if (!input.closest(".month_year_wrap") && slidernew) {
              let minValue = parseFloat(slidernew.getAttribute("min"));
              // let maxValue = parseFloat(slider.getAttribute("max"));
              let maxValue =
                slidernew.noUiSlider.options.range.max ||
                parseFloat(slidernew.getAttribute("max"));
              let inputValue = parseFloat(removeCommas(rdDepositInput.value));

              if (inputValue < minValue || inputValue > maxValue) {
                inputWrap.classList.add("out-of-bounds");
                tooltip.style.display = "inline";
              } else {
                inputWrap.classList.remove("out-of-bounds");
                tooltip.style.display = "none";
              }
            }

            GetValues();

            // Call GetValues to ensure calculations are updated
            // GetValues();
          });
        });
    }

    function handleCustomerValueChange() {

      const radioButtons = document.querySelectorAll(
        '.recurring-deposit-calculator input[name="rd_customer_value"]'
      );
      radioButtons.forEach((radio) => {
        radio.addEventListener("change", function () {
          // debugger

          const fdInterestRateInput = document.getElementById("rdInterestRate");

          if (document.getElementById("rdCustomer_sCitizen").checked) {

            document.getElementById("rdCustomer_sCitizen").nextElementSibling.classList.add("checkedRadio");
            document.getElementById("rdCustomer_regular").nextElementSibling.classList.remove("checkedRadio");

            // Parse the current value of the FDInterestRate input and add 0.5
            const currentRate = parseFloat(fdInterestRateInput.textContent) || 0;
            fdInterestRateInput.textContent = (currentRate + 0.5).toFixed(2) + "%"; // Set value with 0.5 added
            GetValues();
          } else {
            const currentRate = parseFloat(fdInterestRateInput.textContent) || 0;

            fdInterestRateInput.textContent = (currentRate - 0.5).toFixed(2) + "%";

            document.getElementById("rdCustomer_sCitizen").nextElementSibling.classList.remove("checkedRadio");
            document.getElementById("rdCustomer_regular").nextElementSibling.classList.add("checkedRadio");


            // Revert to original rate if Regular is selected
            // const originalRate =
            //   parseFloat(fdInterestRateInput.getAttribute("data-original-rate")) || 0;
            // fdInterestRateInput.textContent = originalRate.toFixed(2) + '%';
            // rdUpdateInterestRate(rdSelectedYears,selectedMonth);
            GetValues();
          }
        });
      });
    }

    function GetValues() {
      // debugger;
      // dateValue = new Date(document.getElementById("rdDateValue").value);
      rdDateValue = document.getElementById("rdDateValue").value;
      const [day, month, year] = rdDateValue.split("-");
      const rdFormattedDate = new Date(`${year}-${month}-${day}`);

      // const dateValue = new Date();
      // console.log("dateValue", dateValue);

      const rdInitialDeposit = parseFloat(
        document.getElementById("rdDeposit-Amt").value.replace(/,/g, "")
      );

      let rdSelectedYears =
        parseInt(document.getElementById("rdSelectedYear").textContent, 10) || 0;
      let selectedMonth =
        parseInt(document.getElementById("rdSelectedMonth").textContent, 10) || 0;
      const rdROI =
        parseFloat(
          document.getElementById("rdInterestRate").textContent.replace("%", "")
        ) || 0;

      document.getElementById("tablesContainer").innerHTML = ""; // Clear any existing tables

      // window.onload = function () {
      // debugger

      // };
      rdUpdateInterestRate(rdSelectedYears, selectedMonth);
      // console.log("rdSelectedYears", rdSelectedYears);
      // console.log("selectedMonth", selectedMonth);

      const selectedMonths = rdSelectedYears * 12 + selectedMonth;
      const rdTenure = selectedMonths;
      // console.log("rdTenure", rdTenure)

      // validation for Tenure Limit

      const tenureLimit = 120;
      const minimumTenure = 6;
      const rdTooltip = document.getElementById("tenure-tooltip");
      if (rdTenure > tenureLimit || minimumTenure < 6) {
        rdTooltip.style.display = "inline";
      } else {
        rdTooltip.style.display = "none";
      }

      let cumulativeInterest = 0;
      let remainingDaysFromLastMonth = 0;
      let previousTableCumulativeInterest = 0;
      let lastTableDepositAmount = 0;
      let lastTableCumulativeInterest = 0;
      let lastCurrentDate;

      const container = document.getElementById("tablesContainer"); // Target the container where tables will be appended

      for (let i = 0; i <= rdTenure; i += 3) {
        let tableCumulativeInterest = 0; // Reset table cumulative interest for each set
        let table = document.createElement("table"); // Create table element
        table.setAttribute("border", "1");
        table.style.marginBottom = "20px";

        // Add the table header
        table.innerHTML = `
      <thead>
        <tr>
          <th>Index</th>
          <th>Month Name</th>
          <th>Days Carried Forward</th>
          <th>Remaining Days in the Month</th>
          <th>Days in Year</th>
          <th>Deposit Amount</th>
          <th>Interest Amount</th>
          <th>Interest Formula</th>
          <th>Cumulative Interest</th>
          <th>Total Cumulative Interest for Table</th>
        </tr>
      </thead>
    // `;
        const tbody = document.createElement("tbody"); // Create a tbody for rows

        let previousDepositAmount = 0;
        let previousCumulativeInterest = 0;
        // console.log('date value before loop', rdFormattedDate);

        for (let j = 0; j < 4 && i + j <= rdTenure; j++) {
          // debugger;
          const rdCurrentDate = new Date(
            rdFormattedDate.getFullYear(),
            rdFormattedDate.getMonth() + i + j,
            rdFormattedDate.getDate()
          );

          lastCurrentDate = rdCurrentDate
            .toLocaleDateString("en-GB")
            .replace(/\//g, "-");
          const monthName = rdCurrentDate.toLocaleString("default", {
            month: "numeric",
          });
          const daysInMonth = new Date(
            rdCurrentDate.getFullYear(),
            rdCurrentDate.getMonth() + 1,
            0
          ).getDate();
          const daysCarriedForward =
            j === 0 && remainingDaysFromLastMonth > 0
              ? 0
              : rdCurrentDate.getDate() - 1;
          const remainingDays =
            j === 0 && remainingDaysFromLastMonth > 0
              ? remainingDaysFromLastMonth
              : daysInMonth - daysCarriedForward;
          const daysInYear =
            new Date(rdCurrentDate.getFullYear(), 1, 29).getMonth() === 1
              ? 366
              : 365;

          let deposit =
            (i + j + 1) * rdInitialDeposit + previousTableCumulativeInterest;
          let interestAmount;
          let interestFormula;

          if (j === 0) {
            interestAmount = (deposit * remainingDays * (rdROI / 100)) / daysInYear;
            cumulativeInterest += interestAmount;
            interestFormula = `(${deposit.toFixed(2)} * ${remainingDays} * ${rdROI / 100
              }) / ${daysInYear}`;
          } else {
            const previousMonthDeposit = deposit - rdInitialDeposit;
            interestAmount =
              ((previousMonthDeposit * daysCarriedForward +
                deposit * remainingDays) *
                (rdROI / 100)) /
              daysInYear;
            cumulativeInterest += interestAmount;
            interestFormula = `(((${previousMonthDeposit.toFixed(
              2
            )} * ${daysCarriedForward}) + (${deposit.toFixed(
              2
            )} * ${remainingDays})) * ${rdROI / 100}) / ${daysInYear}`;
          }

          if (j === 3 || i + j + 1 >= rdTenure + 1) {
            interestAmount =
              (previousDepositAmount * daysCarriedForward * (rdROI / 100)) /
              daysInYear;
            cumulativeInterest =
              Math.round(previousCumulativeInterest) + Math.round(interestAmount);
            interestFormula = `(${previousDepositAmount.toFixed(
              2
            )} * ${daysCarriedForward} * ${rdROI / 100}) / ${daysInYear}`;
          }

          tableCumulativeInterest += interestAmount;

          // Create table row and append to tbody
          const row = document.createElement("tr");
          row.innerHTML = `
        <td>${i + j + 1}</td>
        <td>${monthName}</td>
        <td>${daysCarriedForward}</td>
        <td>${remainingDays}</td>
        <td>${daysInYear}</td>
        <td>${deposit.toFixed(2)}</td>
        <td>${interestAmount.toFixed(2)}</td>
        <td>${interestFormula}</td>
        <td>${cumulativeInterest.toFixed(2)}</td>
        <td>${tableCumulativeInterest.toFixed(2)}</td>
      `;
          tbody.appendChild(row);

          // Store values for final calculation
          if (i + j + 1 === rdTenure) {
            lastTableDepositAmount = deposit;
            lastTableCumulativeInterest = tableCumulativeInterest;
          }

          previousDepositAmount = deposit;
          previousCumulativeInterest = cumulativeInterest;
        }

        table.appendChild(tbody); // Append tbody to table
        container.appendChild(table); // Append table to container

        previousTableCumulativeInterest = cumulativeInterest;
      }

      // const tables = container.querySelector("table");
      var tables = document.querySelectorAll(".recurring-deposit-calculator table");

      if (tables.length < 2) {
        return;
      }

      const secondLastTable = tables[tables.length - 2];
      const lastRow = secondLastTable.querySelector("tbody tr:last-child");
      const lastColumnValue = lastRow
        .querySelector("td:last-child")
        .textContent.trim();

      const sum = lastTableDepositAmount + Math.round(lastColumnValue);

      // console.log("sum", sum)
      const aggInterestAmount = sum - rdInitialDeposit * rdTenure;

      const fdReturn = document.getElementById("rdFinalAmount");
      // fdReturn.textContent = sum.toLocaleString("en-IN", {
      //   maximumFractionDigits: 0,
      // });
      // const roundedVal = checkNearestHundred(sum);
      // console.log("rounded_val", rounded_val);
      fdReturn.textContent = (isNaN(sum) ? 0 : sum).toLocaleString(
        "en-IN",
        {
          maximumFractionDigits: 0,
        }
      );

      const maturityDate = document.getElementById("rdDueDate");
      maturityDate.textContent = lastCurrentDate;

      const aggInterest = document.getElementById("rdAggInterestAmount");
      aggInterest.textContent = (
        isNaN(aggInterestAmount) ? 0 : aggInterestAmount
      ).toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      });

      document.getElementById("rdDateValue").addEventListener("input", GetValues);
    }
    function getRDRateByMonths(totalMonths) {
      return rdRateSlabs
        .filter(slab => slab.months <= totalMonths)
        .sort((a, b) => b.months - a.months)[0]; // pick the closest lower slab
    }

    // function rdUpdateInterestRate(year, month) {
    //   // debugger
    //   // const selectedMonth = parseInt($("#month").val());
    //   const selectedYear = parseInt(year, 10);
    //   // const selectedMonths = parseInt(document.querySelector('#period1'));
    //   const selectedMonths = parseInt(month);
    //   const selectedMonth = selectedYear * 12 + selectedMonths;
    //   let newRate;

    //   if (selectedMonth === 6) {
    //     newRate = rdBaseRate;
    //   } else if (selectedMonth === 9) {
    //     newRate = 5.75;
    //   } else if (selectedMonth === 12) {
    //     newRate = 6.6;
    //   } else if (
    //     selectedMonth === 15
    //   ) {
    //     newRate = 7.1;
    //   } else if (selectedMonth === 18) {
    //     newRate = 7.25
    //   } else if (selectedMonth >= 21) {
    //     newRate = 7.0;
    //   } else {
    //     // For months less than 6
    //     const monthsBelow6 = 6 - selectedMonth;
    //     newRate = rdBaseRate - monthsBelow6 * (1.25 / 3); // Decrement from base rate
    //   }

    //   // Adjust rate based on user type
    //   // const userType = document.querySelector('input[name="rd_customer_value"]:checked')?.value;

    //   // if (userType === "Senior Citizen") {
    //   //   newRate += rdSeniorCitizenAdjustment;
    //   // }

    //   if (document.getElementById("rdCustomer_sCitizen").checked) {
    //     newRate += rdSeniorCitizenAdjustment;
    //   }
    //   // Set the calculated interest rate
    //   // $("#annualRate").val(newRate.toFixed(2));
    //   document.getElementById("rdInterestRate").textContent =
    //     newRate.toFixed(2) + "%";
    // }
    function rdUpdateInterestRate(year, month) {
      const selectedYear = parseInt(year, 10) || 0;
      const selectedMonths = parseInt(month, 10) || 0;

      const totalMonths = selectedYear * 12 + selectedMonths;
      let newRate = 0;

      const slab = getRDRateByMonths(totalMonths);

      if (slab) {
        // Use senior rate if checked
        newRate = document.getElementById("rdCustomer_sCitizen")?.checked
          ? slab.senior
          : slab.rate;
      } else if (totalMonths < 6) {
        const monthsBelow6 = 6 - selectedMonths;
        newRate = document.getElementById("rdCustomer_sCitizen")?.checked ? (rdBaseRate - monthsBelow6 * (1.25 / 3) + rdSeniorCitizenAdjustment) : rdBaseRate - monthsBelow6 * (1.25 / 3); // Decrement from base rate
      }

      // Update the UI
      document.getElementById("rdInterestRate").textContent =
        newRate.toFixed(2) + "%";
    }

  }

}