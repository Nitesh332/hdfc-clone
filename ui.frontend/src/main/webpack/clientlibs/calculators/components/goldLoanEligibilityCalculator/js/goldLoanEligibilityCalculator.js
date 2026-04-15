document.addEventListener("DOMContentLoaded", function () {
    if (document.querySelector('.gold-loan-eligibility-calculator .calc_wrap')?.classList.contains('gold-eligibility')) {
      if (document.querySelector('.gold-loan-eligibility-calculator .calc_wrap.gold-eligibility').dataset.calclazy == 'false') {
        window.addEventListener("scroll" , scrollEventForCalc);
      } else {
        scrollEventForCalc();
      }

    }
});


function scrollEventForCalc() {
  const rupeesSymbol = document.querySelector(".gold-eligibility .rupee") ? document.querySelector(".gold-eligibility .rupee").textContent : "";
  let caratData = parseInt(document.querySelector(".gold-eligibility").dataset.caratdata);

  let calculatedGoldLoanAmount = document.querySelector(".gold-eligibility .eligibility-gold-loan-results .rupee");
  calculatedGoldLoanAmount.setAttribute('id', 'loanEligibility');
  let parentElement = document.querySelector(".gold-eligibility .eligibility-gold-loan-results p");
  parentElement.classList.add("text_cont");

  function updateSerialNumbers() {
    document.querySelectorAll('tr.calGLoanSection.clonedInput').forEach((row, index) => {
      row.querySelector('td:first-child').textContent = `${index + 1}.`;
    });
  }
  // 72380
  const caratage24 = caratData;
  const caratValues = {
    24: caratage24,
    23: Math.round((caratage24 / 24) * 23),
    22: Math.round((caratage24 / 24) * 22),
    21: Math.round((caratage24 / 24) * 21),
    20: Math.round((caratage24 / 24) * 20),
    19: Math.round((caratage24 / 24) * 19),
    18: Math.round((caratage24 / 24) * 18),
  };

  function updateAmount(e) {
    const parentRow = e.target.closest("tr");
    const netWeightInput = parentRow.querySelector("#netWeight");
    const caratageSelect = parentRow.querySelector(".selector-wraplist .sBtn-text");
    const AmountSpan = parentRow.querySelector(".loan-amt");

    const netWeight = parseFloat(netWeightInput.value) || 0;
    const selectedCaratage = parseInt(caratageSelect.textContent.trim());
    const caratage = caratValues[selectedCaratage];

    const tooltip = netWeightInput.nextElementSibling;
    const isValid = validateNetWeight(netWeightInput.value);

    if (!isValid) {
      tooltip.style.display = 'inline';
      netWeightInput.style.borderColor = 'red';
      AmountSpan.textContent = '0';
      return;
    } else {
      tooltip.style.display = 'none';
      netWeightInput.style.borderColor = '';
    }

    const totalCaratage = Math.round(((caratage / 10) * netWeight * 75) / 100);
    AmountSpan.textContent = `${rupeesSymbol} ${totalCaratage.toLocaleString("en-IN", {
      maximumFractionDigits: 0,
    })}`

    updateGrossTotal();
    updateNetWeightTotal();
  }

  function validateNetWeight(value) {
    const numberValue = parseFloat(value);
    if (numberValue < 1 || numberValue > 500) {
      return false;
    }
    return true;
  }

  function updateGrossTotal() {
    let grossTotal = 0;
    document.querySelectorAll(".loan-amt").forEach((span) => {
      grossTotal += parseFloat(span.textContent.replace(/₹|,/g, '')) || 0;
    });

    const grossTotalFormatted = grossTotal
      .toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
      .replace(/\.0+$/, "");

    const grossTotalElement = document.getElementById("grossTotal");
    const loanEligibilityElement = document.getElementById("loanEligibility");

    if (grossTotalElement) {
      grossTotalElement.textContent = `${rupeesSymbol} ${grossTotalFormatted}`;
    }

    if (loanEligibilityElement) {
      loanEligibilityElement.textContent = `${rupeesSymbol} ${grossTotalFormatted}`;
    }
  }

  // function updateNetWeightTotal() {
  //     let netWeightTotal = 0;
  //     document.querySelectorAll(".netWeight").forEach((weight) => {
  //         netWeightTotal += parseFloat(weight.value) || 0;
  //         document.getElementById("totalWeight").textContent = netWeightTotal;
  //     });
  // }

  function updateNetWeightTotal() {
    let netWeightTotal = 0;
    let displayWeight;
    document.querySelectorAll(".netWeight").forEach((weight) => {
      netWeightTotal += parseFloat(weight.value) || 0;
      if (netWeightTotal % 1 !== 0) {
        displayWeight = parseFloat(netWeightTotal.toFixed(2)); // If the number has decimal points, format it to 2 decimal places
      } else {
        displayWeight = netWeightTotal; // If the number is whole, leave it as it is
      }
      document.getElementById("totalWeight").textContent = displayWeight.toFixed(2);
    });
  }

  function sanitizeInput(input) {
    let value = input.value;

    if (value === '.' || value === '') {
      value = '0';
    }
    value = value.replace(/[^0-9.]/g, '');
    const parts = value.split('.');
    if (parts.length > 2) {
      value = parts[0] + '.' + parts.slice(1).join('');
    }

    if (parts[0].length > 1 && parts[0].startsWith('0') && !parts[0].startsWith('0.')) {
      parts[0] = parts[0].replace(/^0+/, '');
      value = parts.join('.');
    }

    input.value = value;
  }

  function attachEventListeners(row) {
    const netWeightInput = row.querySelector("#netWeight");
    const caratageOptions = row.querySelectorAll(".selector-wraplist .select-option");
    const caratageSelect = row.querySelector(".selector-wraplist .sBtn-text");
    const selectCarat = row.querySelector(".select-carat");
    const dropdown = row.querySelector(".options");
    const selectorWraplist = row.querySelector(".selector-wraplist");

    caratageOptions.forEach(option => {
      option.addEventListener("click", function () {
        caratageSelect.textContent = option.textContent.trim();
        updateAmount({ target: caratageSelect });
        closeDropdown(row);
      });
    });

    netWeightInput.addEventListener("blur", updateAmount);
    netWeightInput.addEventListener("input", function () {
      sanitizeInput(this);
    });

    selectCarat.addEventListener("click", function (event) {
      event.stopPropagation(); // Prevents the click event from bubbling up
      const isVisible = selectorWraplist.classList.contains("active"); // Check if dropdown is active

      if (isVisible) {
        closeDropdown(row); // Close if already open
      } else {
        closeAllDropdowns(); // Close other open dropdowns
        selectorWraplist.classList.add("active"); // Add 'active' class
        dropdown.style.display = 'block'; // Ensure dropdown is displayed when active
      }
    });

    document.addEventListener("click", function (event) {
      if (!row.contains(event.target) && !selectCarat.contains(event.target)) {
        closeDropdown(row);
      }
    });
  }

  function closeDropdown(row) {
    const dropdown = row.querySelector(".options");
    const selectorWraplist = row.querySelector(".selector-wraplist");
    selectorWraplist.classList.remove("active"); // Remove 'active' class
    dropdown.style.display = 'none'; // Hide the dropdown
  }

  function closeAllDropdowns() {
    document.querySelectorAll(".selector-wraplist").forEach(selectorWraplist => {
      selectorWraplist.classList.remove("active"); // Remove 'active' from all
      const dropdown = selectorWraplist.querySelector(".options");
      if (dropdown) {
        dropdown.style.display = 'none'; // Hide all dropdowns
      }
    });
  }

  document.querySelectorAll("tr.calGLoanSection.clonedInput").forEach(attachEventListeners);

  let cloneCounter = document.querySelectorAll('.calGLoanSection').length;

  document.getElementById("addMoreFields").addEventListener("click", function () {
    if (cloneCounter < 10) {
      const clone = document.querySelector("tr.calGLoanSection.clonedInput").cloneNode(true);
      const deleteButtonCell = clone.querySelector("td:last-child");
      deleteButtonCell.innerHTML = '<button id="removeBtn" class="removeBtn icon-delete"></button>';

      const totalRow = document.getElementById("totalRow");
      totalRow.parentNode.insertBefore(clone, totalRow);

      attachEventListeners(clone);
      updateSerialNumbers();
      updateGrossTotal();
      updateNetWeightTotal();

      cloneCounter = document.querySelectorAll('.calGLoanSection').length;
    }

    if (cloneCounter >= 10) {
      document.getElementById("addMoreFields").disabled = true; // Disable the button
    }
  });

  document.querySelectorAll("tr.calGLoanSection.clonedInput").forEach((row) => {
    row.querySelector("#netWeight").dispatchEvent(new Event("blur"));
  });

  document.addEventListener("click", function (event) {
    if (event.target.classList.contains("removeBtn")) {
      const clonedInput = event.target.closest("tr.calGLoanSection.clonedInput");
      if (clonedInput) {
        clonedInput.remove();
        updateGrossTotal();
        updateNetWeightTotal();
        updateSerialNumbers();
        cloneCounter = document.querySelectorAll('.calGLoanSection').length;
      }
      if (cloneCounter < 10) {
        document.getElementById("addMoreFields").disabled = false; // Enable the button
      }
    }
  });

  updateSerialNumbers();

  window.removeEventListener("scroll" , scrollEventForCalc);
}