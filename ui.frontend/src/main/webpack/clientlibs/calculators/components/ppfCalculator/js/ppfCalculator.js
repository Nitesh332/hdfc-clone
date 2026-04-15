import { handleInputFocusBlur, initializeSliders, validateNumericInputs, validateNumericDotInputs, calculateEMI } from "../../../js/calculatorsCommonScript";
if(document.querySelector(".calculatorsWrapper")?.classList.contains("ppfCalc")){
document.querySelectorAll('.ppfCalc [data-attributename]').forEach((dataAdd) => {
  dataAdd.setAttribute(dataAdd.dataset.attributename, dataAdd.dataset.attributevalue);
});
   // Round the value to the nearest 100
   document.getElementById("ppfDepositAmount").addEventListener('blur', function() {
    const value = parseInt(this.value.replace(/,/g, ""));
    if (!isNaN(value)) {
      this.value = Math.round(value / 100) * 100;
    }
  });
  
  // table pagination function
  
  function initializeTablePagination(tableId, prevBtnId, nextBtnId) {
    const table = document.getElementById(tableId);
    const rows = Array.from(table.querySelectorAll("tbody tr"));
    const rowsPerPage = 10;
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
  
  function calculatePPF(ppfDepositsPerYear, ppfDepositAmount, rateOfInterest, duration) {
    const checkedRadioButton = document.querySelector('input[name="quick_sec_value"]:checked');
    const durationSelect = checkedRadioButton.getAttribute('data-value');
    const isNoDeposit = durationSelect === '20-no-deposit'; // 15+5 years without deposit
  
    let ppfTotalAmount = 0;
    let ppfTotalInterest = 0;
    let balance = 0;
    let accumulatedInterest = 0;
  
    const tableBody = document.querySelector('#scheduleTable tbody');
    tableBody.innerHTML = ''; // Clear previous table rows
  
    let periodsPerYear = ppfDepositsPerYear;
    let periodInterestRate = (rateOfInterest / periodsPerYear) / 100;
  
    for (let year = 1; year <= duration; year++) {
      let yearlyDeposit = 0;
      // For the first 15 years, always make deposits
      if (year <= 15 || (!isNoDeposit && year <= 20)) {
        for (let period = 1; period <= periodsPerYear; period++) {
          balance += ppfDepositAmount; // Add deposits
          let interest = balance * periodInterestRate;
          accumulatedInterest += interest;
          yearlyDeposit += ppfDepositAmount;
          ppfTotalAmount += ppfDepositAmount;
          ppfTotalInterest += interest;
        }
      } else if (isNoDeposit) {
  
        // For years 16-20, calculate interest without deposits
        let interest = balance * periodInterestRate * periodsPerYear;
        accumulatedInterest += interest;
        ppfTotalInterest += interest;
      }
  
      // Update the balance with the accumulated interest
      balance += accumulatedInterest;
  
      // Create and append the row to the table
      const row = document.createElement('tr');
      row.className = "table-body-row"
      row.innerHTML = `<td class="table-body-data" >Year ${year}</td>
                         <td class="table-body-data" >₹ ${Math.round(yearlyDeposit).toLocaleString('en-IN')}</td>
                         <td class="table-body-data" >₹ ${Math.round(accumulatedInterest).toLocaleString('en-IN')}</td>
                         <td class="table-body-data" >₹ ${Math.round(balance).toLocaleString('en-IN')}</td>`;
      tableBody.appendChild(row);
  
  
      // Reset accumulated interest for the next year
      accumulatedInterest = 0;
    }
  
    // Update the results section
    const ppfMaturityAmount = balance;
  
    // Initialize pagination for all tables
    initializeTablePagination("scheduleTable", "prevBtn", "nextBtn");
    return { ppfMaturityAmount, ppfTotalAmount, ppfTotalInterest }
  }
  
  calculatePPF()
  
  window.onload = function () {
    document.querySelector('#ppfDepositsPerYear').textContent=1;
   
    ppfGetValues();
  
  }
  
  //dropdown component
    // Select the .selector-wraplist element
    const selectorbtn = document.querySelector(".select-btn");
    const selectorWrapList = document.querySelector(".selector-wraplist");
  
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
        const selectedText = this.querySelector(".option-text").textContent;
  
        const sBtnText = selectorWrapList.querySelector(".sBtn-text");
        sBtnText.textContent = selectedText; // Change the text to the selected option
        selectorWrapList.classList.remove("active");
        const optionsList = selectorWrapList.querySelector(".options");
        optionsList.style.display = "none";
        updateMaxValue(selectedText)
        ppfGetValues()
      });
  
    });
  
  
    const maxVal1 = Number(document.querySelector('#ppfDepositLimitVals a[data-maxVal1]').getAttribute('data-maxVal1'));
    const maxVal2 = Number(document.querySelector('#ppfDepositLimitVals a[data-maxVal2]').getAttribute('data-maxVal2'));
    const maxVal3 = Number(document.querySelector('#ppfDepositLimitVals a[data-maxVal3]').getAttribute('data-maxVal3'));
    const maxVal4 = Number(document.querySelector('#ppfDepositLimitVals a[data-maxVal4]').getAttribute('data-maxVal4'));
    const maxVal6 = Number(document.querySelector('#ppfDepositLimitVals a[data-maxVal6]').getAttribute('data-maxVal6'));
    const maxVal12 = Number(document.querySelector('#ppfDepositLimitVals a[data-maxVal12]').getAttribute('data-maxVal12'));
    
    const minVal = Number(document.getElementById('ppfDepositAmountRange').getAttribute('min'));
    
  
  
  
  function updateMaxValue(val) {
    const ppfDepositAmountInputRange = document.getElementById('ppfDepositAmountRange');
    let maxValue = 0;
    let minValue = minVal;
    switch (val) {
      case '1':
        maxValue = maxVal1;
        break;
      case '2':
        maxValue = maxVal2;
        break;
      case '3':
        maxValue = maxVal3;
        break;
      case '4':
        maxValue = maxVal4;
        break;
      case '6':
        maxValue = maxVal6;
        break;
      case '12':
        maxValue = maxVal12;
        break;
      default:
        maxValue = maxVal12;
        break;
    }
  
    ppfDepositAmountInputRange.noUiSlider.updateOptions({
      range: {
        min: minValue,
        max: maxValue,
      },
    });
    document
      .querySelector("#ppfDepositAmountRange")
      .noUiSlider.set(maxValue);
  
    ppfDepositAmount.value = maxValue.toLocaleString('en-IN');
  
    document.getElementById("ppfMaxAmt").textContent = `₹ ${maxValue.toLocaleString('en-IN')}`;
    document.getElementById("ppfMaxVal").textContent = maxValue.toLocaleString('en-IN');
    
  }
  
  // function convertToIntegerString(value) {
  //   return Number(value).toString();
  // }
  
  // window.addEventListener("DOMContentLoaded", () => {
  //   const ppfAmountInputRange = document.getElementById('ppfDepositsPerYearRange');
  //   ppfAmountInputRange.noUiSlider.on("slide", (values) => {
  //     updateMaxValue(convertToIntegerString(values[0]))
  //   })
  //   const inputField = document.getElementById('ppfDepositsPerYear'); // Input field to update
  
  //   // Destroy the existing slider if it exists
  //   if (ppfAmountInputRange.noUiSlider) {
  //     ppfAmountInputRange.noUiSlider.destroy();
  //   }
  
  //   // Create a new slider
  //   noUiSlider.create(ppfAmountInputRange, {
  
  //     start: [1],
  //     range: {
  //       'min': [1],
  //       '16.67%': [2],
  //       '33.33%': [3],
  //       '50%': [4],
  //       // '66.67%': [5],
  //       '66.67%': [6],
  //       'max': [12]
  //     },
  //     connect: [true, false],
  //     snap: true,
  //     format: {
  
  //       to: (value) => Math.round(value),
  //       from: (value) => Math.round(value)
  //     },
  //   });
  
  //   // Update the input field with the slider value
  //   ppfAmountInputRange.noUiSlider.on("slide", (values) => {
  //     inputField.value = Math.round(values[0]); // Update the input field value
  //     updateMaxValue(convertToIntegerString(values[0]));
  //     ppfGetValues();
  //   });
  //   // Add event listener to the input field to update the slider
  //   inputField.addEventListener("input", () => {
  
  //     let inputValue = parseInt(inputField.value, 10);
  
  //     if (inputValue === 5) {
  //       // Snap to nearest valid value (4 or 6)
  //       inputValue = Math.abs(inputValue - 4) < Math.abs(inputValue - 6) ? 4 : 6;
  //     }
  
  //     // Update the slider with the validated value
  //     ppfAmountInputRange.noUiSlider.set(inputValue);
  //     inputField.value = Math.round(inputValue);
  //   });
  
  // });
  
  
  // document.getElementById('ppfDepositsPerYear').addEventListener('input', function () {
  //   updateMaxValue(this.value)
  // });
  
  // document.getElementById('ppfDepositsPerYear').addEventListener('blur', function () {
  //   updateMaxValue(this.value)
  // });
  
  
  
  
  
  //calculate on click
  
  
  document.getElementById('showPPFCalc').addEventListener('click', function () {
  
    const togglePPFTable = document.querySelector(".calculate-table")
    togglePPFTable.classList.toggle("show-calculate-table");
    const offset = 130;
    const tablePosition =
      togglePPFTable.getBoundingClientRect().top + window.scrollY;
  
    window.scrollTo({
      top: tablePosition - offset,
      behavior: "smooth",
    });
  });
  
  const radioButtons = document.querySelectorAll('input[name="quick_sec_value"]');
  radioButtons.forEach((radio) => {
    radio.addEventListener('click', ppfGetValues);
  });
  
  function ppfGetValues() {
    let ppfDepositsPerYear = parseFloat(document.getElementById("ppfDepositsPerYear").textContent)
    // let ppfDepositsPerYear = parseFloat(document.getElementById("ppfDepositsPerYear").value.replace(/,/g, "")) || 0;
    let ppfDepositAmount = parseFloat(document.getElementById("ppfDepositAmount").value.replace(/,/g, "")) || 0;
    let rateOfInterest = parseFloat(document.getElementById("rateOfInterest").value.replace(/,/g, "")) || 0;
  
    let selectedDataValue;  // Declare this variable outside the event listener
  
    // Initialize selectedDataValue with the currently checked radio button
    const checkedRadioButton = document.querySelector('input[name="quick_sec_value"]:checked');
    if (checkedRadioButton) {
      selectedDataValue = parseInt(checkedRadioButton.getAttribute('data-value'));
    }
  
    // Event listener to detect when the radio button is clicked
    document.querySelectorAll('input[name="quick_sec_value"]').forEach(function (radioButton) {
      radioButton.addEventListener('change', function () {
        // Update selectedDataValue when a radio button is clicked
        selectedDataValue = document.querySelector('input[name="quick_sec_value"]:checked').getAttribute('data-value');
      });
    });
  
    const { ppfMaturityAmount, ppfTotalAmount, ppfTotalInterest } = calculatePPF(ppfDepositsPerYear, ppfDepositAmount, rateOfInterest, selectedDataValue)
  
  
    document.getElementById('ppfMaturityAmount').textContent = isNaN(ppfMaturityAmount) ? 0: `${Math.round(ppfMaturityAmount).toLocaleString('en-IN')}`;
    document.getElementById('ppfTotalppfDepositAmount').textContent = isNaN(ppfTotalAmount)?0: ` ${Math.round(ppfTotalAmount).toLocaleString('en-IN')}`;
    document.getElementById('ppfTotalInterest').textContent = isNaN(ppfTotalInterest) ?0 :` ${Math.round(ppfTotalInterest).toLocaleString('en-IN')}`;
    
  }
  
  if (document.querySelector('.calculatorsWrapper.ppfCalc .calcTabs')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  }
  else{
  // Initialize specific functionalities
  handleInputFocusBlur(".cc_wraper .inner_form_wrap input[type='text']", ppfGetValues);
  initializeSliders(".cc_range_wrap", ["#ppfDepositAmount"], ppfGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");
  
  // Initial values
  ppfGetValues();
  }

  function scrollEventForCalc(){
    // Initialize specific functionalities
  handleInputFocusBlur(".cc_wraper .inner_form_wrap input[type='text']", ppfGetValues);
  initializeSliders(".cc_range_wrap", ["#ppfDepositAmount"], ppfGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");
  
  // Initial values
  ppfGetValues();
  }
  
  // display none  options
  
    let sliderElement = document.querySelector("#ppfDepositAmountRange");
    if (sliderElement) {
        sliderElement.noUiSlider.on("start", function () {
            document.querySelector(".options").style.display = "none";
        });
    
        sliderElement.noUiSlider.on("slide", function () {
            document.querySelector(".options").style.display = "none";
        });
    
    }
      
  
  // document.getElementById('ppfDepositsPerYear').addEventListener('input', function () {
  //   const allowedValues = [1, 2, 3, 4, 6, 12]; // Allowed steps for the slider
  //   let userValue = parseInt(this.value, 10);
  
  //   if (!allowedValues.includes(userValue)) {
  //     // Find the closest allowed value
  //     const closestValue = allowedValues.reduce((prev, curr) =>
  //       Math.abs(curr - userValue) < Math.abs(prev - userValue) ? curr : prev
  //     );
  
  //     // Update the input field and slider to the closest value
  //     this.value = closestValue;
  //     document.getElementById('ppfDepositsPerYearRange').noUiSlider.set(closestValue);
  
  //     // Update max value and call the calculation
  //     updateMaxValue(closestValue);
  //     ppfGetValues();
  //   }
  // });
}
