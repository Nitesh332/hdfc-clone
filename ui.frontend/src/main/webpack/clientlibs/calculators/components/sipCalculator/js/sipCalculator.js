/* eslint-disable max-len */
import { handleInputFocusBlur, initializeSliders, validateNumericDotInputs, validateNumericInputs } from "../../../js/calculatorsCommonScript";


// Function to calculate SIP and total interest for Regular SIP
function sipCalculate(amount, annualReturnRate, installments, sipFrequency) {
    let periodsPerYear, totalPeriods, periodRate;

    switch (sipFrequency) {
        case "monthly":
            periodsPerYear = 12;
            totalPeriods = installments;
            periodRate = annualReturnRate / 100 / periodsPerYear;
            break;
        case "quarterly":
            periodsPerYear = 4;
            totalPeriods = Math.ceil(installments / (periodsPerYear / 4));
            periodRate = annualReturnRate / 100 / periodsPerYear;
            break;
        case "half-yearly":
            periodsPerYear = 2;
            totalPeriods = Math.ceil(installments / (periodsPerYear / 2));
            periodRate = annualReturnRate / 100 / periodsPerYear;
            break;
        default:
            throw new Error("Invalid SIP frequency");
    }

    let sipTotalInvested = amount * installments;
    let futureValue = 0;

    if (sipFrequency === "quarterly") {
        let principal = amount;
        let rate = document.getElementById("sipInterestRate-Amt").value / 12 / 100;
        let result = principal * rate * (3 + 3 * rate + Math.pow(rate, 2));

        for (let i = 2; i <= totalPeriods; i++) {
            let principalMultiple = principal * i;
            futureValue =
                (principalMultiple + result) *
                rate *
                (3 + 3 * rate + Math.pow(rate, 2)) +
                result;
            result = futureValue;
            futureValue = principalMultiple + result;
        }
    } else {
        for (let i = 0; i < totalPeriods; i++) {
            futureValue += amount * Math.pow(1 + periodRate, totalPeriods - i);
        }
    }

    const sipTotalInterest = Math.round(futureValue - sipTotalInvested);
    const sipFinalAmount = Math.round(futureValue);

    let years, remainingPeriods;
    let remainingPeriodsText = "";

    if (sipFrequency === "monthly") {
        years = Math.floor(installments / 12);
        remainingPeriods = installments % 12;
        remainingPeriodsText = `${years} ${years === 1 ? 'year' : 'years'} ${remainingPeriods === 0 ? '' : `${remainingPeriods} ${remainingPeriods === 1 ? 'month' : 'months'}`
            }`;

            document.getElementById("monthly").nextElementSibling.classList.add("checkedItem");
            document.getElementById("quarterly").nextElementSibling.classList.remove("checkedItem");

    } else if (sipFrequency === "quarterly") {
        years = Math.floor(installments / 4);
        remainingPeriods = installments % 4;
        remainingPeriodsText = `${years} ${years === 1 ? 'year' : 'years'} ${remainingPeriods === 0 ? '' : `${remainingPeriods * 3} ${remainingPeriods * 3 === 1 ? 'month' : 'months'}`
            }`;

            document.getElementById("monthly").nextElementSibling.classList.remove("checkedItem");
        document.getElementById("quarterly").nextElementSibling.classList.add("checkedItem");
    }

    return {
        sipTotalInvested,
        sipTotalInterest,
        sipFinalAmount,
        yearsMonths: remainingPeriodsText.trim(),
    };
}


function updateSliderMax(maxValue) {
    const sliderElement = document.getElementById("sipTenure");
    sliderElement.noUiSlider.updateOptions({
        range: {
            min: 12,
            max: maxValue
        }
    });
    const ancestorElement = sliderElement.closest(".sip_range_wrap");
    const maxAmountElement = ancestorElement.querySelector(".max_amt");

    maxAmountElement.textContent = maxValue;
    if (maxValue === 360) {
        document.getElementById('sipTenuremax').innerHTML = 360
    } else {
        document.getElementById('sipTenuremax').innerHTML = 120
        // document.getElementById("sipTenure-Amt").value = 120
    }
    console.log(maxValue)
    // sipTenure-Amt
    handleInputFocusBlur(".sip-calculator .inner_form_wrap input[type='text']", sipGetValues);
}

function sipGetValues() {
    let loanAmountInput = document.getElementById("sipAmount-Amt").value;
    let loanAmount = parseFloat(loanAmountInput.replace(/,/g, "")) || parseFloat(document.querySelector("#sipAmountRange.slider").noUiSlider.get());
    let interestRate = parseFloat(document.getElementById("sipInterestRate-Amt").value);
    let loanTenure = parseInt(document.getElementById("sipTenure-Amt").value, 10);
    const sipFrequency = document.querySelector(
        'input[name="sipFrequency"]:checked'
    ).value;

    if (loanAmount && interestRate && loanTenure) {
        const calculationResult = sipCalculate(
            loanAmount,
            interestRate,
            loanTenure,
            sipFrequency
        );

        document.getElementById("sipFinalAmount").innerHTML = calculationResult.sipFinalAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
        document.getElementById("sipTotalInvested").innerHTML = calculationResult.sipTotalInvested.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
        document.getElementById("sipTotalInterest").innerHTML = calculationResult.sipTotalInterest.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
        document.querySelector('.eligibilityNotificationCtn .plus').innerText = calculationResult.sipFinalAmount.toLocaleString("en-IN", { maximumFractionDigits: 2 }).replace(/\.0+$/, "");
        document.querySelector('.eligibilityNotificationCtn .description').innerText = calculationResult.yearsMonths;
    }
}


if (document.querySelector('.sip-calculator .calc_wrap')?.classList.contains('sip_calc')) {

    document.querySelectorAll('input[name="sipFrequency"]').forEach(input => {
        input.addEventListener("change", () => {
            let loanTenure = parseInt(document.getElementById("sipTenure-Amt").value, 10);
            const sipFrequency = document.querySelector(
                'input[name="sipFrequency"]:checked'
            ).value;
            if (sipFrequency === "quarterly") {
                updateSliderMax(120)
                if (loanTenure > 120) {
                    document.getElementById("sipTenure-Amt").value = 120
                }
            } else {
                updateSliderMax(360)
            }
            sipGetValues()
        })
    })

  if (document.querySelector('.sip-calculator .calc_wrap.sip_calc')?.dataset.calclazy == 'false') {
    window.addEventListener("scroll", scrollEventForCalc);
  } else {
    document
        .querySelector('input[name="sipFrequency"][value="monthly"]')
        .addEventListener("change", sipGetValues);
    document
        .querySelector('input[name="sipFrequency"][value="quarterly"]')
        .addEventListener("change", sipGetValues);
    // Initialize specific functionalities
    handleInputFocusBlur(".sip-calculator .inner_form_wrap input[type='text']", sipGetValues);
    initializeSliders(".range_main_wrap.sip_range_wrap", ["#sipAmount-Amt", "#sipTenure-Amt", "#sipInterestRate-Amt"], sipGetValues);
    validateNumericInputs(".numericOnly");
    validateNumericDotInputs(".numericDotInputs");

    // Initial values
    sipGetValues();
  }
}
document.addEventListener('DOMContentLoaded', () => {
    // Restrict input to numbers between 1 and 20 (inclusive) with up to 2 decimal places
    const interestRateInput = document.getElementById("sipInterestRate-Amt");
    try {
        interestRateInput.addEventListener("input", function () {
            let value = this.value;
            // Allow only valid numbers with up to 2 decimal places
            if (!/^\d*(\.\d{0,2})?$/.test(value)) {
                this.value = value.slice(0, -1); // Remove the last character if invalid
                return;
            }
            // Restrict value to between 1 and 20
            const numericValue = parseFloat(value);
            if (numericValue > 20) {
                this.value = "20.00"; // Set maximum value
            } else if (numericValue < 1 && value !== "") {
                this.value = "1.00"; // Set minimum value
            }
        });
        interestRateInput.addEventListener("blur", function () {
            const value = parseFloat(this.value);
            const tooltip = this.closest(".input_wrap").querySelector(".tooltip");
            // Handle invalid or empty values
            if (!value || value < 1 || value > 20) {
                this.value = "12.00"; // Reset to default value
                if (tooltip) tooltip.style.display = "block"; // Show tooltip
            } else {
                // Format valid numbers to 2 decimal places
                this.value = value.toFixed(2);
                if (tooltip) tooltip.style.display = "none"; // Hide tooltip
            }
        });
    } catch (error) {

    }
});

function scrollEventForCalc() {

  document
    .querySelector('input[name="sipFrequency"][value="monthly"]')
    .addEventListener("change", sipGetValues);
  document
    .querySelector('input[name="sipFrequency"][value="quarterly"]')
    .addEventListener("change", sipGetValues);
  // Initialize specific functionalities
  handleInputFocusBlur(".sip-calculator .inner_form_wrap input[type='text']", sipGetValues);
  initializeSliders(".range_main_wrap.sip_range_wrap", ["#sipAmount-Amt", "#sipTenure-Amt", "#sipInterestRate-Amt"], sipGetValues);
  validateNumericInputs(".numericOnly");
  validateNumericDotInputs(".numericDotInputs");

  // Initial values
  sipGetValues();

  window.removeEventListener("scroll", scrollEventForCalc);
}