import {
  pageName,
  pageCategory,
  pageSubCategory,
  languageSelect,
} from "../../adobeDatalayer/js/pageParams";
import { calculatorDataLayer } from "./calc-datalayer";
import { updateRangeColor, validateAmountInput, validateRateInput,inputChangeEvent } from "../../calculators/js/common-calci";

var eligiResultDataLayer = {
  monthlyIncome: null,
  loanTenure: null,
  interestRate: null,
  existingEmi: null,
  loanEligibility: null,
};
var userObj;

document.addEventListener("DOMContentLoaded", function () {
  var grossRange = document.getElementById("gross-income-range");
  var grossInp = document.getElementById("gross-income-inp");

  var tenureRange = document.getElementById("le-tenure-range");
  var tenureInp = document.getElementById("le-tenure-inp");

  var rateRange = document.getElementById("le-rate-range");
  var rateInp = document.getElementById("le-rate-inp");

  var emiRange = document.getElementById("le-emi-range");
  var emiInp = document.getElementById("le-emi-inp");

  var eligibilityResult = document.getElementById("eligibility-result");
  var hlEmiResult = document.getElementById("hl-emi-result");

  var modal = document.querySelector("#eligi-modal");
  var backdrop = document.querySelector("#eligi-backdrop");
  var modalCloseBtn = document.querySelector("#eligi-close");

  function hideModal(modal, backdrop) {
    modal.classList.remove("modal-open");
    document.body.style.overflow = "unset";
    setTimeout(() => {
      modal.style.display = "none";
      backdrop.classList.add("bd-hidden");
    }, 350);
  }

  function showModal(modal, backdrop) {
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
    setTimeout(function () {
      modal.classList.add("modal-open");
      backdrop.classList.remove("bd-hidden");
    }, 1);
  }

  modalCloseBtn &&
    modalCloseBtn.addEventListener("click", function () {
      hideModal(modal, backdrop);
    });

  backdrop &&
    backdrop.addEventListener("click", function () {
      hideModal(modal, backdrop);
    });

  function calPVPMT(rate, nper, pmt, type) {
    return (pmt / rate) * (1 - 1 / (1 + rate) ** nper) * (1 + rate * type);
  }

  function eligibilityCalculator(g, t, r, e) {
    var gross = g;
    var otheremi = e;
    var terms = t;
    var roi = r;

    if (gross <= 25000) {
      var iirFoir = 0.4;
    } else if (gross <= 50000) {
      var iirFoir = 0.45;
    } else if (gross <= 100000) {
      var iirFoir = 0.5;
    } else {
      var iirFoir = 0.55;
    }

    if (gross * iirFoir < otheremi) {
      showModal(modal, backdrop);

      return { hlEmi: 0, propertyCost: 0 };
    }

    var hlEmi = Math.round(gross * iirFoir - otheremi);
    var propertyCost = Math.round(
      calPVPMT(roi / 100 / 12, terms * 12, hlEmi, 0)
    );

    return {
      hlEmi,
      propertyCost,
    };
  }

  function fetchCal() {
    var result = eligibilityCalculator(
      grossRange.value,
      tenureRange.value,
      rateRange.value,
      emiRange.value
    );

    eligibilityResult.innerHTML =
      '<span class="text-super">₹ </span>' +
      result.propertyCost.toLocaleString("en-in");

    eligiResultDataLayer.monthlyIncome = grossRange.value;
    eligiResultDataLayer.loanTenure = tenureRange.value;
    eligiResultDataLayer.interestRate = rateRange.value;
    eligiResultDataLayer.existingEmi = emiRange.value;
    eligiResultDataLayer.loanEligibility = result.propertyCost;
  }
  function setUpSlider(range,input)
  {
    updateRangeColor(range, input,true);
    fetchCal();
    range.addEventListener("input", function () {
      updateRangeColor(range, input,true);
    });
    range.addEventListener("change", function () {
      updateRangeColor(range, input,true);
      fetchCal();
      userObj = {
        monthlyIncome: eligiResultDataLayer.monthlyIncome,
        loanTenure: eligiResultDataLayer.loanTenure,
        interestRate: eligiResultDataLayer.interestRate,
        existingEmi: eligiResultDataLayer.existingEmi,
        loanEligibility: eligiResultDataLayer.loanEligibility,
      };
      calculatorDataLayer(
        userObj,
        this,
        "range",
        pageName,
        pageCategory,
        pageSubCategory,
        languageSelect,
        "check_eligibility"
      );
    });

  }

  function initSlider(range, input) {
    setUpSlider(range,input)
    input && input.addEventListener("input", function (e) {
      validateAmountInput(e,range,input,fetchCal,true)
      });
      input && input.addEventListener("change", function (e) {
        inputChangeEvent(e, range,input,fetchCal,true)
        userObj = {
          monthlyIncome: eligiResultDataLayer.monthlyIncome,
          loanTenure: eligiResultDataLayer.loanTenure,
          interestRate: eligiResultDataLayer.interestRate,
          existingEmi: eligiResultDataLayer.existingEmi,
          loanEligibility: eligiResultDataLayer.loanEligibility,
        };
        calculatorDataLayer(
          userObj,
          this,
          "input",
          pageName,
          pageCategory,
          pageSubCategory,
          languageSelect,
          "check_eligibility"
        );
      });
  }
  function initRateSlider(range, input) {
    setUpSlider(range,input);
    input && input.addEventListener("input", function (e) {
          validateRateInput(e, range,input,fetchCal,true)
      });
    input && input.addEventListener("change", function (e) {
      inputChangeEvent(e, range,input,fetchCal,true)
        userObj = {
          monthlyIncome: eligiResultDataLayer.monthlyIncome,
          loanTenure: eligiResultDataLayer.loanTenure,
          interestRate: eligiResultDataLayer.interestRate,
          existingEmi: eligiResultDataLayer.existingEmi,
          loanEligibility: eligiResultDataLayer.loanEligibility,
        };
        calculatorDataLayer(userObj,this,"input",pageName,pageCategory,pageSubCategory,languageSelect,"check_eligibility");
      });
  }
  initSlider(grossRange, grossInp);
  initSlider(tenureRange, tenureInp);
  initRateSlider(rateRange, rateInp);
  initSlider(emiRange, emiInp);
});
