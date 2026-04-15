import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs, resetValuesMin, } from "../../../js/calculatorsCommonScript";
// import { FullCalendar } from "fullcalendar/index.js";
// import dayGridPlugin from '@fullcalendar/daygrid';
// // You might also need to import interaction, timegrid, or list plugins, depending on your needs.
// import interaction from '@fullcalendar/interaction';
// import timeGridPlugin from '@fullcalendar/timegrid';
// import listPlugin from '@fullcalendar/list';
import { Calendar } from "fullcalendar/index.js";
// Define specific getValues function
// import 'fullcalendar/index.js';
// import 'fullcalendar/index.cjs';

const locationText = document.querySelector(".amb-calculator #locationLable") ? document.querySelector(".amb-calculator #locationLable").innerText : "Select Location";
const defaultValue = document.querySelector("#result-input").value;
if (document.querySelector('.calculatorsWrapper')?.classList.contains("ambCalc")) {
  document.querySelectorAll('.ambCalc [data-attributename]').forEach((dataAdd) => {
    dataAdd.setAttribute(dataAdd.dataset.attributename, dataAdd.dataset.attributevalue);
  });

  function ambGetValues() {
    var jsonData = [];
    var checkedCells = {}; // Reset the checkedCells object for the new month
    let ambValue;
    var firstInstiance = true;
    var currentMonthStart = null;
    var currentMonthEnd = null;

    const ambValuesObj = document.getElementById("accTypeVal").dataset.ambvalues;
    const ambData = JSON.parse(ambValuesObj);

    // const ambData = {
    // "Regular Savings Account": {
    //   "Metro/Urban": 10000,
    //   "Semi Urban": 5000,
    //   "Rural (AQB)": 2500,
    // },
    // "Women Savings Account": {
    //   "Metro/Urban": 10000,
    //   "Semi Urban/Rural": 5000,
    // },
    // "Savings Max Account": {
    //   "All Locations": 25000,
    // },
    // "Kids Advantage Account": {
    //   "Rural/Urban": 5000,
    // },
    // "Senior Citizen Account": {
    //   "All Locations": 5000,
    // },
    // "DigiSave Youth Account": {
    //   "Metro/Urban": 5000,
    //   "Semi Urban/Rural": 2500,
    // },
    // "GIGA Savings Account": {
    //   Urban: 10000,
    //   Rural: 5000,
    // },
    // "Pragati Savings Account": {
    //   "Semi Urban/Rural (AQB)": 2500,
    // },
    // };

    // Select all .select-btn and .selector-wraplist elements
    const selectorBtns = document.querySelectorAll(".select-btn");
    const selectorWrapLists = document.querySelectorAll(".selector-wraplist");

    // Loop through all the .select-btn elements
    selectorBtns.forEach(function (selectorbtn, index) {
      const selectorWrapList = selectorWrapLists[index];

      // Dropdown component: Toggle dropdown visibility when button is clicked
      selectorbtn.addEventListener("click", function (event) {
        event.stopPropagation();

        // Remove 'active' from all other selectorWrapLists
        selectorWrapLists.forEach(function (wrap, i) {
          if (wrap !== selectorWrapList) {
            wrap.classList.remove("active");
            const options = wrap.querySelector(".options");
            if (options) options.style.display = "none";
          }
        });

        // Toggle current dropdown
        selectorWrapList.classList.toggle("active");
        const options = selectorWrapList.querySelector(".options");
        if (options.style.display === "none" || options.style.display === "") {
          options.style.display = "block";
          options.scrollTop = 0;
        } else {
          options.style.display = "none";
        }

      });

      // Close the dropdown if clicked anywhere outside the .selector-wraplist
      document.addEventListener("click", function (event) {
        if (!selectorWrapList.contains(event.target)) {
          selectorWrapList.classList.remove("active");
          const options = selectorWrapList.querySelector(".options");
          options.style.display = "none";
        }
      });

      // Handle option selection
      const options = selectorWrapList.querySelectorAll(".select-option");
      options.forEach(function (option) {
        option.addEventListener("click", function (event) {
          // Get the selected option's text content
          const selectedText = this.querySelector(".option-text").textContent;

          const sBtnText = selectorWrapList.querySelector(".sBtn-text");
          sBtnText.textContent = selectedText; // Change the text to the selected option
          selectorWrapList.classList.remove("active");
          const optionsList = selectorWrapList.querySelector(".options");
          optionsList.style.display = "none";
        });
      });
    });

    function validateInputAndCheckbox(
      inputFieldId,
      checkboxId,
      errorMessageId,
      checkedCells
    ) {
      const ErrinputValue = parseFloat(
        document.getElementById(inputFieldId).value
      );

      // const ErrinputValue = document.getElementById("result-input").value;

      const dateCheckbox = document.getElementById(checkboxId);
      const errorMessage = document.getElementById(errorMessageId);

      const isDateChecked = Object.keys(checkedCells).length == 0 ? true : false;
      if (/\d/.test(ErrinputValue) && isDateChecked) {
        errorMessage.textContent = "Please select a date.";
        errorMessage.style.display = "block";
        return false; // Indicate validation failure
      } else {
        errorMessage.textContent = "";
        errorMessage.style.display = "none";
        return true; // Indicate validation success
      }
    }

    function resultTable(jsonData) {
      const checkedDates = Object.values(checkedCells).map(cell => cell.date);

      // Filter jsonData to keep only entries with dates present in checkedDates
      const filteredJsonData = jsonData.filter(entry => checkedDates.includes(entry.date));
      jsonData = filteredJsonData;
      const calculateTable = document.querySelector(".calculate-table");


      if (!jsonData || jsonData.length === 0) {
        calculateTable.style.visibility = "hidden"; // Hide the table container
        return;
      }

      // Sort data by date
      jsonData.sort((a, b) => new Date(a.date) - new Date(b.date));

      // const amountVal = jsonData[0]?.value.replace(/[^0-9.]/g, "")
      const amountVal = jsonData[0]?.value !== undefined && jsonData[0]?.value !== null
        ? String(jsonData[0].value).replace(/[^0-9.]/g, "")
        // : "0"; // Default to "0" if value is null or undefined

        // const amountValue = jsonData[i].value !== undefined && jsonData[i].value !== null
        // ? String(jsonData[i].value).replace(/[^0-9.]/g, "")
        : "0"; // Default to "0" if value is null or undefined



      // Group data by consecutive dates and same amount
      const groupedData = [];

      let currentGroup = {
        startDate: jsonData[0]?.date,
        endDate: jsonData[0]?.date,
        amount: amountVal,
        days: 1,
      };

      for (let i = 1; i < jsonData.length; i++) {
        const amountValue = jsonData[i].value !== undefined && jsonData[i].value !== null
          ? String(jsonData[i].value).replace(/[^0-9.]/g, "")
          : "0";

        if (
          amountValue === currentGroup.amount && // Same amount
          new Date(jsonData[i].date) - new Date(currentGroup.endDate) === 86400000 // Consecutive day
        ) {
          currentGroup.endDate = jsonData[i].date;
          currentGroup.days++;
        } else {
          groupedData.push({ ...currentGroup });
          currentGroup = {
            startDate: jsonData[i].date,
            endDate: jsonData[i].date,
            amount: amountValue,
            days: 1,
          };
        }
      }

      groupedData.push({ ...currentGroup });

      if (groupedData.length === 0) {
        calculateTable.style.display = "none"; // Hide the table container
        return;
      }

      // Generate rows for the table
      let rows = "";
      for (let group of groupedData) {
        const formattedAmount = parseFloat(group.amount).toLocaleString("en-IN", {
          maximumFractionDigits: 0, // No decimal places
        });
        const formattedStartDate = new Date(group.startDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
        const formattedEndDate = new Date(group.endDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
        rows += `
                <tr class="table-body-row">
                    <td class="table-body-data">${formattedStartDate}</td>
                    <td class="table-body-data">${formattedEndDate}</td>
                    <td class="table-body-data">${group.days}</td>
                    <td class="table-body-data">₹ ${formattedAmount}</td>
                </tr>`;
      }

      // Append rows to the table body
      const tableBody = document.querySelector("#result-table .table-body");
      if (tableBody) {
        tableBody.innerHTML = rows; // Insert rows into the tbody
      } else {
      }

      // Display the table container
      calculateTable.style.display = "block";

      // Initialize table pagination
      initializeTablePagination("result-table", "prevBtn", "nextBtn");

      toggleCalculateTableVisibility();
    }

    function toggleCalculateTableVisibility() {
      const calculateTable = document.querySelector(".calculate-table");
      const tableBody = document.querySelector("#result-table .table-body");

      if (tableBody && tableBody.children.length > 0) {
        calculateTable.style.visibility = "visible"; // Show the table if there are rows
      } else {
        calculateTable.style.visibility = "hidden"; // Hide the table if no rows
      }
    }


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

    // Selecting dropdowns and inputs
    const accountTypeDropdown = document.querySelector(".account-type-select .options");
    const locationDropdown = document.querySelector(".location-select .options");
    const locationDropdownLabel = document.querySelector(".location-select .sBtn-text .sbtn-label");
    const ambAmountInput = document.getElementById("ambAmount");
    const accountTypeError = document.getElementById("accountTypeError");
    const locationError = document.getElementById("locationError");
    const accountDropdown = document.getElementById("accTypeVal"); // The dropdown for account types
    const ambTextElement = document.getElementById("ambRequired"); // The text element that shows AMB/AQB


    // Function to populate account types
    function populateAccountTypes() {
      accountTypeDropdown.innerHTML = ""; // Clear existing options
      const awbInputfield = document.querySelector(".awb-required .text-input-box");
      for (let accountType in ambData) {
        let li = document.createElement("li");
        li.className = "select-option";

        let a = document.createElement("a");
        a.className = "option-text";
        a.href = "javascript:void(0);";
        a.title = accountType;
        a.textContent = accountType;

        li.appendChild(a);
        accountTypeDropdown.appendChild(li);

        // Click handler for selecting an account type
        li.addEventListener("click", function () {
          const selectedAccountType = accountType;
          document.querySelector(".account-type-select .sBtn-text .sbtn-label").textContent = selectedAccountType;
          accountTypeError.style.display = "none";

          locationDropdownLabel.innerHTML = locationText; // Reset locations
          ambAmountInput.value = "";

          if (ambData[selectedAccountType]) {
            populateLocations(selectedAccountType);
          }

          // Update the hidden dropdown value to match the selection
          accountDropdown.value = selectedAccountType;

          // Trigger the change event manually to update "AMB" to "AQB"
          accountDropdown.dispatchEvent(new Event("change"));
          const locationSelectBtn = document.querySelector(".location-select");
          locationSelectBtn.classList.remove("disabled");
          awbInputfield.classList.remove("disabled");
          hasSubmitted = false;
        });
      }
    }

    // Event listener for changing AMB to AQB when selecting "Regular Savings Account"
    if (accountDropdown && ambTextElement) {
      accountDropdown.addEventListener("change", function () {
        updateAMBText(); // Function to update the text dynamically
      });
    }

    // Function to update AMB/AQB text dynamically
    function updateAMBText() {
      const selectedAccountType = accountDropdown.value;
      const selectedLocation = document.querySelector(".location-select .sBtn-text .sbtn-label")?.textContent || "";

      if (selectedAccountType === "Regular Savings Account" && selectedLocation.includes("AQB")) {
        ambTextElement.textContent = "AQB Required: ";
      } else {
        ambTextElement.textContent = "AMB Required: ";
      }
    }
    let savedAmbValue = null;
    // Populate locations in UL
    function populateLocations(accountType) {
      locationDropdown.innerHTML = ""; // Clear existing options
      const locations = Object.keys(ambData[accountType]);

      locations.forEach((location) => {
        let locLi = document.createElement("li");
        locLi.className = "select-option";

        let locA = document.createElement("a");
        locA.className = "option-text";
        locA.href = "javascript:void(0);";
        locA.title = location;
        locA.textContent = location;

        locLi.appendChild(locA);
        locationDropdown.appendChild(locLi);

        // Click handler for selecting a location
        locLi.addEventListener("click", function () {
          document.querySelector(".location-select .sBtn-text .sbtn-label").textContent = location;
          // locationError.style.display = "none";

          const ambValue = ambData[accountType][location];
          if (ambValue) {
            ambAmountInput.value = `₹ ${ambValue.toLocaleString("en-IN", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            })}`;
            savedAmbValue = ambValue;
          } else {
            ambAmountInput.value = "";
            savedAmbValue = null;
          }

          // Update AMB/AQB text dynamically
          updateAMBText();
        });
      });
    }


    // Update options dynamically
    function updateOptions() {
      const selectedAccountType = document
        .querySelector(".account-type-select .sBtn-text")
        .textContent.trim();
      if (ambData[selectedAccountType]) {
        populateLocations(selectedAccountType);
      } else {
        locationDropdown.innerHTML = ""; // Clear locations
        ambAmountInput.value = "";
      }
    }

    // Initialize dropdowns
    populateAccountTypes();

    document
      .getElementById("accountType")
      .addEventListener("change", function () {
        updateOptions();
      });
    updateOptions();



    document.querySelector("#accountType .options").addEventListener("click", (e) =>
      handleDropdownSelection(e, "accountType")
    );

    // Add event listener for location dropdown
    document.querySelector("#location .options").addEventListener("click", (e) =>
      handleDropdownSelection(e, "location")
    );

    //calendar month and year dropdown
    function populateDateDropdowns() {
      const monthDropdown = document.querySelector("#month-dropdown .options");
      const yearDropdown = document.querySelector("#year-dropdown .options");

      const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];

      // Populate month dropdown
      months.forEach((month, index) => {
        const li = document.createElement("li");
        li.classList.add("select-option");
        li.dataset.value = index + 1; // Months 1-12
        li.innerHTML = `<a class="option-text" href="javascript:void(0);" title="${month}">${month}</a>`;
        monthDropdown.appendChild(li);
      });

      // Populate year dropdown (2009 to 2026)
      for (let year = 2019; year <= 2050; year++) {
        const li = document.createElement("li");
        li.classList.add("select-option");
        li.dataset.value = year;
        li.innerHTML = `<a class="option-text" href="javascript:void(0);" title="${year}">${year}</a>`;
        yearDropdown.appendChild(li);
      }

      // Set default to current date
      const currentDate = new Date();
      const currentMonthIndex = currentDate.getMonth(); // 0-11
      const currentYear = currentDate.getFullYear();

      // Update active classes and labels
      updateDropdownLabel("month-dropdown", months[currentMonthIndex]);
      updateDropdownLabel("year-dropdown", currentYear);

      // Event listeners for month and year options
      document
        .querySelector("#month-dropdown .options")
        .addEventListener("click", (e) =>
          handleDropdownSelection(e, "month-dropdown")
        );
      document
        .querySelector("#year-dropdown .options")
        .addEventListener("click", (e) =>
          handleDropdownSelection(e, "year-dropdown")
        );
    }

    function handleDropdownSelection(event, dropdownId) {
      const target = event.target.closest(".select-option");
      if (!target) return;

      const selectedValue = target.dataset.value;
      const selectedText = target.textContent;

      // Update label
      updateDropdownLabel(dropdownId, selectedText);

      // Clear previous active state
      const options = document.querySelectorAll(`#${dropdownId} .select-option`);
      options.forEach((option) => option.classList.remove("active"));

      // Mark clicked item as active
      target.classList.add("active");

      // Trigger calendar update
      updateCalendarDate();
    }

    function updateDropdownLabel(dropdownId, text) {
      const label = document.querySelector(`#${dropdownId} .sBtn-label`);
      if (label) {
        label.textContent = text;
      }
    }

    function updateCalendarDate() {
      const monthElement = document.querySelector(
        "#month-dropdown .select-option.active"
      );
      const yearElement = document.querySelector(
        "#year-dropdown .select-option.active"
      );

      const month = monthElement ? monthElement.dataset.value : null;
      const year = yearElement ? yearElement.dataset.value : null;

      if (month || year) {
        const selectedDate = new Date(year, month - 1, 1);

        // Call the calendar.gotoDate method with the selected date
        if (window.calendar) {
          calendar.gotoDate(selectedDate);
        }
        updateDropdownsFromCalendar(selectedDate);
      }
    }

    // Initialize dropdowns on page load
    populateDateDropdowns();

    // Add event listeners to update calendar on month or year change
    document
      .getElementById("month-dropdown")
      .addEventListener("change", updateCalendarDate);
    document
      .getElementById("year-dropdown")
      .addEventListener("change", updateCalendarDate);

    // document
    // .getElementById("month-picker")
    // .addEventListener("change", updateCalendarDate);

    function validateDropdowns() {
      const selectedAccountTypeInput = document.getElementById("accTypeVal");
      const selectedAccountType = selectedAccountTypeInput.textContent;
      const accountTypeError = document.getElementById("accountTypeError");
      const monthBalanceElement = document.querySelector(".month-balance#monthBalanceAmt");

      const locationLable = document.getElementById("locationLable");
      const selectedLocationVal = locationLable.textContent;
      const locationError = document.getElementById("locationError");
      let isValid = true;
      let scrolled = false; // Track if we've already scrolled to an error
      const locationSelectBtn = document.querySelector(".location-select");
      accountDropdown.addEventListener("change", function () {
        const selectedAccountType = accountDropdown.value;
        if (selectedAccountType === "Select Account Type") {
          accountTypeError.style.display = "block";
        } else {
          accountTypeError.style.display = "none";
        }
      });

      // Check account type selection
      if (selectedAccountType === "Select Account Type") {
        accountTypeError.style.display = "block";
        document.querySelector(".month-balance#monthBalanceAmt").style.visibility = "visible";
        document.getElementById("monthBalanceAmt").style.visibility = "visible";
        isValid = false;
        if (!scrolled) {
          accountTypeError.scrollIntoView({ behavior: "smooth", block: "center" });
          scrolled = true;
        }
      } else {
        accountTypeError.style.display = "none";
      }

      // Check location  selection
      locationDropdown.addEventListener("click", function () {
        const selectedLocationVal = locationDropdownLabel.textContent.trim(); // Get the selected location value
        if (!locationSelectBtn.classList.contains("disabled")) {
          if (selectedLocationVal === locationText) {
            locationError.style.display = "block";
            isValid = false;
            if (!scrolled) {
              locationError.scrollIntoView({ behavior: "smooth", block: "center" });
              scrolled = true;
            }
          } else {
            locationError.style.display = "none";
          }
        } else {
          locationError.style.display = "none";
        }
      });

      if (!locationSelectBtn.classList.contains("disabled")) {
        if (selectedLocationVal === locationText) {
          locationError.style.display = "block";
          isValid = false;
          if (!scrolled) {
            locationError.scrollIntoView({ behavior: "smooth", block: "center" });
            scrolled = true;
          }
        } else {
          locationError.style.display = "none";
          isValid = true;
        }
      } else {
        locationError.style.display = "none";
      }

      if (isValid) {
        monthBalanceElement.style.visibility = "visible"; // Show the element
      } else {
        monthBalanceElement.style.visibility = "hidden"; // Hide the element
      }

      return isValid;
    }


    function InitialiseDate(info) { }

    function selectDate(info) {
      var startDate = new Date(info.startStr);
      var endDate = new Date(info.endStr);

      // Ensure the end date is inclusive
      endDate.setDate(endDate.getDate() - 1);

      // Get the current month's start and end dates
      const currentMonthStart = new Date(
        calendar.getDate().getFullYear(),
        calendar.getDate().getMonth(),
        1
      );
      const currentMonthEnd = new Date(
        calendar.getDate().getFullYear(),
        calendar.getDate().getMonth() + 1,
        0
      ); // Last day of current month
      function resetTime(date) {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate());
      }



      const startDateWithoutTime = resetTime(startDate);
      const currentMonthStartWithoutTime = resetTime(currentMonthStart);
      const currentMonthEndWithoutTime = resetTime(currentMonthEnd);

      // Iterate over all days in the selected range
      while (startDate <= endDate) {
        // Check if the date is within the current month
        if (
          startDateWithoutTime >= currentMonthStartWithoutTime &&
          startDateWithoutTime <= currentMonthEndWithoutTime
        ) {

          var dayDateStr = startDate.toISOString().split("T")[0];
          var checkboxId = `checkbox-${startDate.getDate()}`;
          var pId = `p-${startDate.getDate()}`;

          var checkbox = document.getElementById(checkboxId);
          var pTag = document.getElementById(pId);
          if (pTag) {
            pTag.classList.add("value-selected"); // Add the class
          }

          if (checkbox) {
            if (checkbox.checked) {
              // Uncheck the checkbox if it is already checked
              checkbox.checked = false;
              delete checkedCells[checkboxId];
              pTag.textContent = "";
            } else {
              // Check the checkbox if it is not already checked
              checkbox.checked = true;
              checkedCells[checkboxId] = {
                pTag: pTag,
                date: dayDateStr,
                uniqueId: Math.random().toFixed(5).slice(2),
              };
              // delete checkedCells[checkboxId];
              pTag.textContent = "";
            }

            // Hide error message if any checkbox is checked
            const checkboxes = document.querySelectorAll("input[type='checkbox']");
            const anyChecked = Array.from(checkboxes).some(cb => cb.checked);
            const errorMessage = document.getElementById("errorMessage");
            if (anyChecked && errorMessage) {
              errorMessage.style.display = "none";
            }
          }
        }
        startDate.setDate(startDate.getDate() + 1);
      }
    }

    function onSubmit(info, checkedCells) {
      // Add the keypress event listener for the Enter key
      document.getElementById("result-input").addEventListener("keypress", function (event) {
        let inputField = document.getElementById("result-input");

        if (event.key === "Enter") {
          if (inputField.value == "") {
            event.preventDefault(); // Prevent default behavior if the input is empty
            return; // Stop further execution
          }
        }
      });

      var inputValue = parseFloat(document.getElementById("result-input").value.replace(/,/g, '').replace(/₹\s?/g, ''));
      var result = document.getElementById("monthBalanceAmt");

      const isValid = validateInputAndCheckbox(
        "result-input",
        "checkbox",
        "errorMessage",
        checkedCells
      );

      const isValid2 = validateDropdowns()

      var errmsg = document.getElementById("errorMessage");

      // Display the balance div

      // Show the balance div
      if (!isValid || !isValid2) {
        result.style.visibility = "hidden"; // Hide the element
        document.querySelector(".calculate-table").style.display = "none";
        return; // Stop further processing if validation fails
      } else {
        errmsg.style.display = "none";
        result.style.visibility = "visible"; // Show the element
        document.querySelector(".calculate-table").style.display = "block";
      }

      var totalDays =
        (currentMonthEnd.getTime() - currentMonthStart.getTime()) /
        (1000 * 60 * 60 * 24);
      totalDays = Math.floor(totalDays) - 1;
      var enteredDays = Object.keys(checkedCells).length;
      var totalEnteredValues = 0;
      var currentDate = new Date(currentMonthStart);


      const errorSpan = document.getElementById("input-error");
      if (enteredDays > 0 && (isNaN(inputValue) || inputValue === "")) {
        errorSpan.style.display = "block"; // Show the error message
        // errorSpan.style.color = "red";

        return; // Stop the function execution until a valid value is entered
      } else {
        errorSpan.style.display = "none"; // Hide the error message


      }

      // Collect data for JSON, only for checked cells within the current month
      for (var checkboxId in checkedCells) {

        var cellData = checkedCells[checkboxId];
        var cellDate = new Date(cellData.date);

        if (cellDate >= currentMonthStart && cellDate <= currentMonthEnd) {
          if (cellData.pTag.textContent === "") {
            // cellData.pTag.textContent = inputValue
            cellData.pTag.textContent = `₹${parseFloat(inputValue).toLocaleString("en-IN", {
              maximumFractionDigits: 0, // No decimal places
            })}`;
          }


          // totalEnteredValues += parseFloat(cellData.pTag.textContent);
          var numericValue = parseFloat(
            cellData.pTag.textContent.replace(/[^0-9.]/g, "") // Strip ₹ and spaces
          );
          totalEnteredValues += numericValue;

          var existingEntry = jsonData.find(
            (entry) => entry.date === cellData.date
          );

          if (existingEntry) {
            existingEntry.value = cellData.pTag.textContent;

          } else {

            jsonData.push({
              uniqueId: cellData.uniqueId,
              date: cellData.date,
              value: numericValue,
            });
          }
        }
      }

      // Update balance to maintain for rest of the month
      // document.getElementById("monthBalanceAmts").innerHTML = balanceToMaintain(totalDays, enteredDays, totalEnteredValues);
      let balance = balanceToMaintain(totalDays, enteredDays, totalEnteredValues);
      document.getElementById("monthBalanceAmts").innerHTML =
        (balance === "Maintained" || balance === "Not Maintained") ? balance : `₹ ${balance}`;


      if (enteredDays !== 0) {
        firstInstiance = false;

      }


      // Apply AMB value or balance for unchecked dates
      while (currentDate <= currentMonthEnd) {
        var day = currentDate.getDate();
        var pTag = document.getElementById(`p-${day}`);
        var checkbox = document.getElementById(`checkbox-${day}`);
        if (pTag) {
          pTag.classList.add("value-selected");
        }
        if (checkbox && checkbox.checked) {
          // Skip checked dates, as they are already handled above
        } else {
          // Set AMB value on first instance, or balance for remaining days otherwise
          const MaintainedBalanceDiv = document.querySelector('.month-balance');
          MaintainedBalanceDiv.classList.remove("red", "green"); // Remove error classes
          MaintainedBalanceDiv.classList.add("blue"); // Add success class
          let balance = balanceToMaintain(totalDays, enteredDays, totalEnteredValues);
          if (firstInstiance) {

            pTag.textContent = `₹${savedAmbValue.toLocaleString("en-IN", {
              maximumFractionDigits: 0, // No decimal places
            })}` || "";
            document.getElementById("monthBalanceAmt").classList.add("blue");
            MaintainedBalanceDiv.style.visibility = "visible";
          }
          else {
            if (balance === "Maintained") {
              pTag.textContent = "Maintained";
            } else {
              pTag.textContent = `₹${balance}`;
            }
          }

        }
        currentDate.setDate(currentDate.getDate() + 1); // Move to the next day
      }


      resultTable(jsonData);
      validateDropdowns();




    }
    function updateCheckboxes(info) {
      // Remove existing checkboxes
      document
        .querySelectorAll(".checkbox-container")
        .forEach((container) => container.remove());

      // Add checkboxes only to days of the current month
      var monthStart = new Date(info.view.currentStart);
      var monthEnd = new Date(info.view.currentEnd);

      document.querySelectorAll(".fc-daygrid-day").forEach((dayEl) => {
        var dayDate = new Date(dayEl.getAttribute("data-date"));

        // Check if the parent element does NOT have the class "fc-day-other"
        if (!dayEl.classList.contains("fc-day-other")) {
          var dayFrame = dayEl.querySelector(
            ".fc-daygrid-day-frame.fc-scrollgrid-sync-inner"
          );

          if (dayFrame) {
            var checkboxContainer = document.createElement("div");
            checkboxContainer.className = "checkbox-container";

            var checkboxId = `checkbox-${dayDate.getDate()}`;
            var pId = `p-${dayDate.getDate()}`;

            checkboxContainer.innerHTML = `
                    <input type="checkbox" id="${checkboxId}" data-date="${dayDate.toISOString().split("T")[0]}" />
                    <p id="${pId}"></p>
                `;

            dayFrame.appendChild(checkboxContainer);
            var checkbox = checkboxContainer.querySelector(`#${checkboxId}`);
            checkbox.addEventListener("change", function () {
              var pTag = document.getElementById(pId);
              if (this.checked) {
                checkedCells[checkboxId] = {
                  pTag: pTag,
                  date: dayDate.toISOString().split("T")[0], // Store as ISO string
                  uniqueId: Math.random().toFixed(5).slice(2),
                };
                pTag.textContent = "";

                // Hide the error message when any date is selected
                const errorMessage = document.getElementById("errorMessage");
                if (errorMessage) errorMessage.style.display = "none";
              } else {
                delete checkedCells[checkboxId];
                pTag.textContent = "";
              }
            });
          }
        }
      });
    }

    function balanceToMaintain(totalDays, enteredDays, totalEnteredValues) {
      var remainingDays = totalDays - enteredDays;
      var daysInMonth = totalDays * savedAmbValue;
      var balanceToMaintain =
        totalEnteredValues >= daysInMonth
          ? "Maintained"
          : remainingDays === 0
            ? "Not Maintained"
            : `${Math.round(
              (daysInMonth - totalEnteredValues) / remainingDays
            ).toLocaleString("en-IN", {
              maximumFractionDigits: 0, // No decimal places
            })}`;

      const notMaintainedBalanceDiv = document.querySelector('.month-balance');

      // Ensure the div exists before proceeding
      if (notMaintainedBalanceDiv) {
        // Display the balance div and apply styles based on `balanceToMaintain`
        if (balanceToMaintain === "Maintained") {
          document.querySelector(".month-balance").style.marginTop = "0";
          notMaintainedBalanceDiv.style.visibility = "visible"; // Show the div
          notMaintainedBalanceDiv.classList.remove("red", "blue");
          notMaintainedBalanceDiv.classList.add("green");
          document.querySelector("#monthBalanceAmt span").textContent = "Your average monthly balance is";
        } else if (balanceToMaintain === "Not Maintained") {
          document.querySelector(".month-balance").style.marginTop = "0";
          notMaintainedBalanceDiv.style.visibility = "visible"; // Show the div
          notMaintainedBalanceDiv.classList.remove("green", "blue");
          notMaintainedBalanceDiv.classList.add("red");
          document.querySelector("#monthBalanceAmt span").textContent = "Your average monthly balance is";
        } else {
          document.querySelector(".month-balance").style.marginTop = "0";
          notMaintainedBalanceDiv.style.visibility = "visible"; // Show the div
          document.querySelector("#monthBalanceAmt span").textContent = "Average monthly balance to be maintained :";
        }
      }


      return balanceToMaintain;
    }

    //calendar openview
    var calendarEl = document.getElementById("calendar");

    var calendar = new Calendar(calendarEl, {
      initialView: "dayGridMonth",
      selectable: true,
      headerToolbar: {
        left: "prev",
        right: "next",
      },

      dayCellDidMount: function (info) {
        if (!info.el.classList.contains("fc-day-other")) {
          InitialiseDate(info);
        }

        //change 1
        document.getElementById("amb-submit-btn").addEventListener("click", function () {
          validateDropdowns();
          onSubmit(info, checkedCells, jsonData);
          toggleCalculateTableVisibility();
        });

        // document.getElementById("amb-submit-btn").addEventListener("click", function (event) {
        //   const inputField = document.getElementById("result-input");
        //   const inputValue = inputField.value.trim(); // Trim whitespace

        //   if (inputValue === "") {
        //     event.preventDefault(); // Prevent the submit action
        //     const errorSpan = document.getElementById("input-error");
        //     errorSpan.style.display = "block"; // Show the error message
        //     errorSpan.textContent = "Please enter a value in the input field before submitting.";
        //     return; // Stop further execution
        //   } else {
        //     const errorSpan = document.getElementById("input-error");
        //     errorSpan.style.display = "none"; // Hide the error message
        //     onSubmit(info, checkedCells); // Call the onSubmit function
        //     toggleCalculateTableVisibility(); // Update table visibility
        //     validateDropdowns();
        //   }
        // });
      },

      datesSet: function (info) {
        const calculateTable = document.querySelector(".calculate-table");
        const monthBalanceAmt = document.getElementById("monthBalanceAmt");
        if (calculateTable) {
          calculateTable.style.display = "none";
          monthBalanceAmt.style.visibility = "hidden";
        }
        checkedCells = {}; // Reset the checkedCells object for the new month
        jsonData = []; // Clear the jsonData array

        currentMonthStart = new Date(info.view.currentStart);
        currentMonthEnd = new Date(info.view.currentEnd);
        currentMonthEnd.setDate(currentMonthEnd.getDate() + 1);
        updateCheckboxes(info);

        // Update the month and year dropdowns based on the current view
        const selectedDate = new Date(currentMonthStart); // Use the start of the current month
        updateDropdownsFromCalendar(selectedDate);
      },

      select: function (info) {
        selectDate(info);
        calendar.unselect();
      },
    });

    calendar.render();

    function updateDropdownsFromCalendar(date) {
      // Create a new copy of the date object to avoid mutating the original
      const currentDate = new Date(date);

      const month = currentDate.getMonth(); // 0-11
      const year = currentDate.getFullYear();

      // Update the month dropdown
      const monthDropdown = document.querySelector("#month-dropdown .options");
      const monthOptions = monthDropdown.querySelectorAll(".select-option");
      monthOptions.forEach((option) => {
        if (parseInt(option.dataset.value) === month + 1) { // Match 1-based month index
          option.classList.add("active");
          updateDropdownLabel("month-dropdown", option.textContent);
        } else {
          option.classList.remove("active");
        }
      });

      // Update the year dropdown
      const yearDropdown = document.querySelector("#year-dropdown .options");
      const yearOptions = yearDropdown.querySelectorAll(".select-option");
      yearOptions.forEach((option) => {
        if (parseInt(option.dataset.value) === year) {
          option.classList.add("active");
          updateDropdownLabel("year-dropdown", option.textContent);
        } else {
          option.classList.remove("active");
        }
      });
    }
    calendar.render();

    // Function to update dropdowns based on the calendar's current view


    document
      .getElementById("selectAll-btn")
      .addEventListener("click", function () {
        const checkboxes = document.querySelectorAll("input[type='checkbox']"); // Select all checkboxes
        checkboxes.forEach((checkbox) => {
          checkbox.checked = true; // Check each checkbox
          const checkboxId = checkbox.id;
          const pTag = document.getElementById(`p-${checkboxId.split("-")[1]}`);

          // Add to checkedCells if not already added
          if (!checkedCells[checkboxId]) {
            const date = checkbox.dataset.date;
            checkedCells[checkboxId] = {
              pTag: pTag,
              date: date,
              uniqueId: Math.random().toFixed(5).slice(2),
            };
            pTag.textContent = "";
          }
        });

        const errorMessage = document.getElementById("errorMessage");
        errorMessage.style.display = "none";

      });



    document.getElementById("amb-reset-btn").addEventListener("click", function () {

      const checkboxes = document.querySelectorAll("input[type='checkbox']");
      const resetResult = document.getElementById("monthBalanceAmt");

      resetResult.style.visibility = "hidden"; // Hide the element


      const tableBody = document.querySelector("#result-table .table-body");
      if (tableBody) {
        tableBody.innerHTML = "";
      }

      // Hide the table container
      const calculateTable = document.querySelector(".calculate-table");
      if (calculateTable) {
        calculateTable.style.display = "none";
      }


      const allPTags = document.getElementsByClassName("value-selected");
      const text = document.getElementById("required-balance");
      const isValidChecks = validateInputAndCheckbox(
        "result-input",
        "checkbox",
        "errorMessage",
        checkedCells
      );
      const errID = document.getElementById("errorMessage");
      const errID2 = document.getElementById("input-error");

      if (!isValidChecks) {
        // Stop further processing if validation fails

        errID.style.display = "none";
        // return;
      } else {
        errID2.style.display = "none";
      }
      // Array.from(allPTags).forEach((pTag) => {
      //   pTag.textContent = "";
      // });

      // Or use a for...of loop directly
      for (const pTag of allPTags) {
        pTag.textContent = "";
      }

      // Uncheck all checkboxes
      checkboxes.forEach((checkbox) => {
        checkbox.checked = false;
      });

      // Clear the checkedCells object
      for (const key in checkedCells) {
        const pTag = checkedCells[key].pTag;

        // Clear text in the corresponding <p> tag
        if (pTag) {
          pTag.textContent = "";
        }
      }
      jsonData = [];

      // Reset the checkedCells object
      checkedCells = {};

      // document.getElementById("result-table").innerHTML = "";
      document.getElementById("result-input").value = "0";

      text.textContent = "Balance to Maintain for Rest of Month : ₹ 0.00";

      // document.getElementById(".calculate-table").innerHTML = "";
      document.querySelector(".calculate-table").style.display = "none";
    });

  }

  document.getElementById("result-input").addEventListener("input", function () {
    let inputField = document.getElementById("result-input");
    let inputValue = inputField.value.replace(/,/g, ''); // Remove existing commas
    const inputError = document.getElementById("input-error");

    // Limit the input to 7 digits
    if (inputValue.length > 7) {
      inputValue = inputValue.slice(0, 7); // Trim to 7 digits
    }

    inputField.value = inputValue; // Update the input field without commas

    if (inputError && inputError.style.display !== "none") {
      inputError.style.display = "none";
    }

  });

  document.getElementById("result-input").addEventListener("blur", function () {
    let inputField = document.getElementById("result-input");
    let inputValue = inputField.value.replace(/,/g, ''); // Remove commas
    let parsedValue = parseFloat(inputValue);

    if (!isNaN(parsedValue)) {
      inputField.value = parsedValue.toLocaleString("en-IN"); // Format with commas
    }
    if (inputField.value === "") {
      // inputField.value = "0";
      inputField.value = defaultValue;
    }
  });

  document.getElementById("result-input").addEventListener("focus", function () {
    let inputField = document.getElementById("result-input");
    let inputValue = inputField.value.replace(/,/g, ''); // Remove commas on focus

    if (inputField.value === "0") {
      inputField.value = "";
    } else {
      inputField.value = inputValue;
    } // Update the input field without commas
  });

  document.getElementById("result-input").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
      event.preventDefault(); // Prevent the default behavior of the Enter key

      let inputField = document.getElementById("result-input");
      let inputValue = inputField.value.replace(/,/g, ''); // Remove commas
      let parsedValue = parseFloat(inputValue);

      if (!isNaN(parsedValue)) {
        inputField.value = parsedValue.toLocaleString("en-IN"); // Format with commas
      }
      // Remove focus from the input field
      inputField.blur();

      // Trigger the submit button click programmatically
      document.getElementById("amb-submit-btn").click();
    }
  });

  ambGetValues();
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  function isSafariOrAndroidBrowser() {
    const userAgent = navigator.userAgent.toLowerCase();
    const isAndroid = userAgent.includes("android");
    const isMobileScreen = window.innerWidth <= 768; // Check for mobile screen width (768px or less)

    return isAndroid && isMobileScreen; // Only return true for Android on mobile screens
  }

  if (isSafariOrAndroidBrowser()) {
    const style = document.createElement('style');
    style.textContent = `
    body.darkscreen .calculatorsWrapper.ambCalc input[type=checkbox]:checked {
      background: #000;
      accent-color: #000;
      border: 1px solid #fff;
    }
  `;
    document.head.appendChild(style);
  }

  const accountTypeBtn = document.querySelector('.account-type-select .select-btn');
  const accountTypeError = document.getElementById('accountTypeError');
  const accountTypeLabel = document.querySelector('.account-type-select #accTypeVal');
  const accountTypeWrap = document.querySelector('.account-type-select.selector-wraplist');



  // Location Dropdown Error Handling
  const locationBtn = document.querySelector('.location-select .select-btn');
  const locationError = document.getElementById('locationError');
  const locationLabel = document.querySelector('.location-select #locationLable');
  const locationWrap = document.querySelector('.location-select.selector-wraplist');


  let hasSubmitted = false;

  // On submit button click, set the flag
  document.getElementById("amb-submit-btn").addEventListener("click", function () {
    hasSubmitted = true;
    // You may want to call your validation here as well
    // validateDropdowns();


    // Hide error when dropdown opens (optional, for better UX)
    if (accountTypeBtn) {
      accountTypeBtn.addEventListener('click', function () {
        // Hide error if a valid account type is already selected
        if (accountTypeLabel.innerText !== 'Select Account Type') {
          if (accountTypeError) accountTypeError.style.display = 'none';
          return;
        }
        // Check if the dropdown does NOT have the 'active' class
        if (!accountTypeWrap.classList.contains('active')) {
          if (accountTypeError) accountTypeError.style.display = 'block';
        } else {
          if (accountTypeError) accountTypeError.style.display = 'none';
        }
      });
    }
    if (locationBtn && hasSubmitted) {
      locationBtn.addEventListener('click', function () {
        if (locationLabel.innerText !== locationText) {
          if (locationError) locationError.style.display = 'none';
          return
        }

        if (!locationWrap.classList.contains('active')) {
          if (locationError) locationError.style.display = 'block';
        } else {
          if (locationError) locationError.style.display = 'none';
        }
      });
    }
  

    // Only show error on outside click if submit was attempted
    document.addEventListener('click', function (event) {
      if (!hasSubmitted) return; // Don't show error unless submit was clicked

      const isAccountTypeRelated = accountTypeWrap && accountTypeWrap.contains(event.target);
      const isAccountTypeBtn = accountTypeBtn && accountTypeBtn.contains(event.target);
      const isLocationRelated = locationWrap && locationWrap.contains(event.target);
      const isLocationBtn = locationBtn && locationBtn.contains(event.target);

      // Account Type
      if (
        !isAccountTypeRelated &&
        !isAccountTypeBtn &&
        accountTypeLabel.innerText === 'Select Account Type'
      ) {
        accountTypeError.style.display = 'block';
      } else if (
        !isAccountTypeRelated &&
        !isAccountTypeBtn &&
        accountTypeLabel.innerText !== 'Select Account Type'
      ) {
        accountTypeError.style.display = 'none';
      }

      // Location (only if not disabled)
      if (
        !isLocationRelated &&
        !isLocationBtn &&
        locationLabel.innerText === locationText &&
        !locationWrap.classList.contains('disabled') &&
        hasSubmitted
      ) {
        locationError.style.display = 'block';
      }
    });

  });

};


