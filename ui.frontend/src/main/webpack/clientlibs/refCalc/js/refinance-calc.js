import { pushData } from "../../adobeDatalayer/js/pushData";
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";
import { calculatorDataLayer } from '../../calculators/js/data-layer';
import { updateRangeColor,inputChangeEvent, validateAmountInput, validateRateInput, inputBlurEvent } from "../../calculators/js/common-calci";

var refResultDataLayer = {
  existingLoanAmount: null,
  existingLoanTenure: null,
  existingInterestRate: null,
  loanTenure: null,
  interestRate: null,
  cashOutflow: null,
  existingEmi: null,
  proposedEmi: null,
  savingEmi: null,
}
var userObj;
document.addEventListener('DOMContentLoaded', function () {
  var principalRange = document.getElementById('ref-principal-range')
  var principalInp = document.getElementById('ref-principal-inp')
  var tenureRange = document.getElementById('ref-tenure-range')
  var tenureInp = document.getElementById('ref-tenure-inp')
  var rateRange = document.getElementById('ref-rate-range')
  var rateInp = document.getElementById('ref-rate-inp')
  var hlTenureRange = document.getElementById('ref-hl-tenure-range')
  var hlTenureInp = document.getElementById('ref-hl-tenure-inp')
  var hlRateRange = document.getElementById('ref-hl-rate-range')
  var hlRateInp = document.getElementById('ref-hl-rate-inp')
  var cashOutFlowResult = document.getElementById('cash-outflow-result')
  var existEmiResult = document.getElementById('exist-emi-result')
  var propEmiResult = document.getElementById('prop-emi-result')
  var savingResult = document.getElementById('saving-result')


  function calRefinance(p, t, r, hlT, hlR) {
    var principal = p
    var tenure = t
    var rate = r
    var hlTenure = hlT
    var hlRate = hlR
    var existingEmi = PMTRefinance(rate / 1200, tenure, -principal);
    var cashOutflow = tenure * 12 * existingEmi;
    var proposedEmi = PMTRefinance(hlRate / 1200, hlTenure, -principal);
    var proposedCashOutflow = hlTenure * 12 * proposedEmi;
    var totalSavingCashOutflow = cashOutflow - proposedCashOutflow;
    var savingonEMI = existingEmi - proposedEmi;
    function PMTRefinance(rate, tenure, principal) {
      tenure *= 12
      return rate * principal * Math.pow((1 + rate), tenure) / (1 - Math.pow((1 + rate), tenure));
    }
    return {
      totalSaving: Math.round(totalSavingCashOutflow),
      existingEmi: Math.round(existingEmi),
      proposedEmi: Math.round(proposedEmi),
      savingEmi: Math.round(savingonEMI)
    }
  }

  function fetchCal() {
    var result = calRefinance(principalRange.value, tenureRange.value, rateRange.value, hlTenureRange.value, hlRateRange.value)
    if (result.totalSaving > 0) {
      cashOutFlowResult.innerHTML = '<span class="text-super">₹</span>' + result.totalSaving.toLocaleString('en-in')
      refResultDataLayer.cashOutflow = result.totalSaving
    } else {
      cashOutFlowResult.innerHTML = '<span class="text-super">₹</span>' + 0
      refResultDataLayer.cashOutflow = 0
    }
    if (result.savingEmi > 0) {
      savingResult.innerHTML = '<span class="text-super">₹</span>' + result.savingEmi.toLocaleString('en-in')
      refResultDataLayer.savingEmi = result.savingEmi
    } else {
      savingResult.innerHTML = '<span class="text-super">₹</span>' + 0
      refResultDataLayer.savingEmi = 0
    }
    if (result.existingEmi > 0) {
      existEmiResult.innerHTML = '<span class="text-super">₹ </span>' + result.existingEmi.toLocaleString('en-in')
      refResultDataLayer.existingEmi = result.existingEmi
    } else {
      existEmiResult.innerHTML = '<span class="text-super">₹ </span>' + 0
      refResultDataLayer.existingEmi = 0
    }
    if (result.proposedEmi > 0) {
      propEmiResult.innerHTML = '<span class="text-super">₹ </span>' + result.proposedEmi.toLocaleString('en-in')
      refResultDataLayer.proposedEmi = result.proposedEmi
    } else {
      propEmiResult.innerHTML = '<span class="text-super">₹ </span>' + 0
      refResultDataLayer.proposedEmi = 0
    }

    refResultDataLayer.existingLoanAmount = principalRange.value
    refResultDataLayer.existingLoanTenure = tenureRange.value
    refResultDataLayer.existingInterestRate = rateRange.value
    refResultDataLayer.loanTenure = hlTenureRange.value
    refResultDataLayer.interestRate = hlRateRange.value
  }
  function setUpSlider(range,input)
  {
    updateRangeColor(range,input);
    fetchCal();
      range.addEventListener("input",function()
      {
          range.focus();
          updateRangeColor(range,input,false,true);
      })
    range.addEventListener("change",function()
    {
      updateRangeColor(range,input,false,false);
      fetchCal()

        userObj = {
          "existingLoanAmount": refResultDataLayer.existingLoanAmount,
          "existingLoanTenure": refResultDataLayer.existingLoanTenure,
          "existingInterestRate": refResultDataLayer.existingInterestRate,
          "loanTenure": refResultDataLayer.loanTenure,
          "interestRate": refResultDataLayer.interestRate,
          "cashOutflow": refResultDataLayer.cashOutflow,
          "existingEmi": refResultDataLayer.existingEmi,
          "proposedEmi": refResultDataLayer.proposedEmi,
          "savingEmi": refResultDataLayer.savingEmi,
        }
        calculatorDataLayer(userObj, this, 'range', pageName, pageCategory, pageSubCategory, languageSelect, 'refinance_calculator')
    })
  }
  function initSlider(range, input) {
    setUpSlider(range,input)
    inputBlurEvent(input)
    input && input.addEventListener('input', function (e) {
      validateAmountInput(e,range,input,fetchCal,false,true)
    })
    input && input.addEventListener('change', function (e) {
      inputChangeEvent(e, range,input,fetchCal)

      userObj = {
        "existingLoanAmount": refResultDataLayer.existingLoanAmount,
        "existingLoanTenure": refResultDataLayer.existingLoanTenure,
        "existingInterestRate": refResultDataLayer.existingInterestRate,
        "loanTenure": refResultDataLayer.loanTenure,
        "interestRate": refResultDataLayer.interestRate,
        "cashOutflow": refResultDataLayer.cashOutflow,
        "existingEmi": refResultDataLayer.existingEmi,
        "proposedEmi": refResultDataLayer.proposedEmi,
        "savingEmi": refResultDataLayer.savingEmi,
      }
      calculatorDataLayer(userObj, this, 'input', pageName, pageCategory, pageSubCategory, languageSelect, 'refinance_calculator')
    })
  }
  function initRateSlider(range, input) {
    setUpSlider(range,input)
      input && input.addEventListener('input', function (e) {
        validateRateInput(e, range,input,fetchCal)
    })
    input && input.addEventListener('change', function (e) {
      inputChangeEvent(e, range,input,fetchCal)
      userObj = {
        "existingLoanAmount": refResultDataLayer.existingLoanAmount,
        "existingLoanTenure": refResultDataLayer.existingLoanTenure,
        "existingInterestRate": refResultDataLayer.existingInterestRate,
        "loanTenure": refResultDataLayer.loanTenure,
        "interestRate": refResultDataLayer.interestRate,
        "cashOutflow": refResultDataLayer.cashOutflow,
        "existingEmi": refResultDataLayer.existingEmi,
        "proposedEmi": refResultDataLayer.proposedEmi,
        "savingEmi": refResultDataLayer.savingEmi,
      }
      calculatorDataLayer(userObj, this, 'input', pageName, pageCategory, pageSubCategory, languageSelect, 'refinance_calculator')
    })
  }

  initSlider(principalRange, principalInp)
  initSlider(tenureRange, tenureInp)
  initRateSlider(rateRange, rateInp)
  initRateSlider(hlRateRange, hlRateInp)
  initSlider(hlTenureRange, hlTenureInp)

  $(".refinance-calc .calc-apply-online").on("click", function (e) {
    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");

    let eventObjData = {
      "linkInfo": {
        "linkName": linkName,
        "linkType": linkType,
        "linkPosition": pageCategory + ':' + 'refinance_calculator',
        "linkhref": linkHref
      },
      "userInfo": {
        "existingLoanAmount": refResultDataLayer.existingLoanAmount,
        "existingLoanTenure": refResultDataLayer.existingLoanTenure,
        "existingInterestRate": refResultDataLayer.existingInterestRate,
        "loanTenure": refResultDataLayer.loanTenure,
        "interestRate": refResultDataLayer.interestRate,
        "cashOutflow": refResultDataLayer.cashOutflow,
        "existingEmi": refResultDataLayer.existingEmi,
        "proposedEmi": refResultDataLayer.proposedEmi,
        "savingEmi": refResultDataLayer.savingEmi,
      },
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
  });

  $(".refinance-calc .calc-contact-you").on("click", function (e) {
    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");

    let eventObjData = {
      "linkInfo": {
        "linkName": linkName,
        "linkType": linkType,
        "linkPosition": pageCategory + ':' + 'refinance_calculator',
        "linkhref": linkHref
      },
      "userInfo": {
        "existingLoanAmount": refResultDataLayer.existingLoanAmount,
        "existingLoanTenure": refResultDataLayer.existingLoanTenure,
        "existingInterestRate": refResultDataLayer.existingInterestRate,
        "loanTenure": refResultDataLayer.loanTenure,
        "interestRate": refResultDataLayer.interestRate,
        "cashOutflow": refResultDataLayer.cashOutflow,
        "existingEmi": refResultDataLayer.existingEmi,
        "proposedEmi": refResultDataLayer.proposedEmi,
        "savingEmi": refResultDataLayer.savingEmi,
      },
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
  });
})