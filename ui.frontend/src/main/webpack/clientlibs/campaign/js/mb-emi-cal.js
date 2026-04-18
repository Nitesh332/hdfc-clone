import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";
import { calculatorDataLayer } from "./calc-datalayer";
import { updateRangeColor, validateAmountInput,validateRateInput,inputChangeEvent } from "../../calculators/js/common-calci";

var emiResultDataLayer = {
  loanAmount: null,
  loanTenure: null,
  interestRate: null,
  emi: null,
}
var userObj;

document.addEventListener('DOMContentLoaded', function () {

  var loanRange = document.getElementById('mb-loan-amt-range')
  var loanInp = document.getElementById('mb-loan-amt-inp')

  var tenureRange = document.getElementById('mb-tenure-range')
  var tenureInp = document.getElementById('mb-tenure-inp')
  
  var rateRange = document.getElementById('mb-rate-range')
  var rateInp = document.getElementById('mb-rate-inp')
  var emiResult = document.getElementById('mb-monthly-emi')

  var loanResult = document.getElementById('principal-amt')
  var interestResult = document.getElementById('interest-amt')
  var totalResult = document.getElementById('total-amt')

  var chartID = document.getElementById('emi-chart')

  function emiCalculator(principal, rate, nper) {

    var loanamt = principal;
    var term = nper * 12;
    var interest = rate;
    var monthlyInterestRatio = (interest / 100) / 12;
    var top = Math.pow((1 + monthlyInterestRatio), term);
    var bottom = top - 1;
    var sp = top / bottom;
    var emi = Math.round(((loanamt * monthlyInterestRatio) * sp));
    var emi1 = (monthlyInterestRatio * -loanamt * Math.pow((1 + monthlyInterestRatio), term) / (1 - Math.pow((1 + monthlyInterestRatio), term))).toFixed(4);

    var interest = emi1 * term - loanamt;
    var total = Number(loanamt) + Number(interest);

    if (!emi1 || !interest || !total) return {
      principal: Math.round(loanamt),
      emi: 0,
      interest: 0,
      total: 0,
    }

    var str = 1;
    var stp = 12;
    var yr = [];
    var loanAmt = Number(loanamt);
    var detailDesc = '';
    var loanamtFinal = 0;
    var cusamtFinal = 0;
    var intpaidFinal = 0;
    var prinpaidFinal = 0;
    var closebalFinal = 0;
    var TotalIntAmt = 0;
    var TotalPayAmt = 0;
    var detailDesc = "<table><thead><tr><th>Year</th><th>Opening Balance</th><th>EMI*12</th><th>Interest paid yearly</th><th>Principal paid yearly</th><th>Closing Balance</th></thead><tbody>";

    for (var year = 1; year <= (term / 12); year++) {

      var yip = "";
      for (var mterm = str; mterm <= stp; mterm++) {

        var ip = Number(((rate * loanAmt) / 1200).toFixed(4));
        var pr = Number((emi1 - ip).toFixed(4));
        var cb = Number((loanAmt - pr).toFixed(4));
        loanAmt = cb;

        yip = Number((Number(yip) + ip).toFixed(4));
      }

      var cusamt = (emi1 * 12).toFixed(4);
      var intpaid = yip;

      var prinpaid = (cusamt - intpaid).toFixed(4);
      var closebal = (loanamt - prinpaid).toFixed(4);

      if (isNaN(loanamt)) {
        loanamtFinal = 0;
      } else {
        loanamtFinal = Math.round(loanamt).toLocaleString('en-IN');
      }

      if (isNaN(cusamt)) {
        cusamtFinal = 0;
      } else {
        cusamtFinal = Math.round(cusamt).toLocaleString('en-IN');
      }

      if (isNaN(intpaid)) {
        intpaidFinal = 0;
      } else {
        intpaidFinal = Math.round(intpaid).toLocaleString('en-IN');
      }

      if (isNaN(prinpaid)) {
        prinpaidFinal = 0;
      } else {
        prinpaidFinal = Math.round(prinpaid).toLocaleString('en-IN');
      }

      if (isNaN(closebal)) {
        closebalFinal = 0;
      } else {
        closebalFinal = Math.round(closebal).toLocaleString('en-IN');
        if (closebalFinal == '-0') {
          closebalFinal = 0;
        }
      }

      if (parseInt(intpaidFinal) > 0) {
        TotalIntAmt = parseInt(TotalIntAmt) + parseInt(intpaidFinal.replace(/,/g, ""));
      } else {
        TotalIntAmt = parseInt(TotalIntAmt) + 0;
      }
      detailDesc += "<tr><td>" + year + "</td><td>" + loanamtFinal + "</td><td>" + cusamtFinal + "</td><td>" + intpaidFinal + "</td><td>" + prinpaidFinal + "</td><td>" + closebalFinal + "</td></tr>";

      loanamt = closebal;

      // cntr++;
    }

    detailDesc += "</tbody></table>";

    return {
      principal: Math.round(principal),
      emi: Math.round(emi1),
      interest: Math.round(interest),
      total: Math.round(total),
      detailDesc
    }
  }

  function fetchCal() {
    var result = emiCalculator(loanRange.value, rateRange.value, tenureRange.value)
    emiResult.innerHTML = '<span>₹</span>' + result.emi.toLocaleString('en-US')

    emiResultDataLayer.loanAmount = loanRange.value
    emiResultDataLayer.loanTenure = tenureRange.value
    emiResultDataLayer.interestRate = rateRange.value
    emiResultDataLayer.emi = result.emi
  }
  function setUpSlider(range,input)
  {
    updateRangeColor(range,input,true)
    fetchCal();
    range && range.addEventListener("input",function()
    {
      updateRangeColor(range,input,true)
    })
    range && range.addEventListener("change",function()
    {
      updateRangeColor(range,input,true);
      fetchCal();
      userObj = {
        "loanAmount": emiResultDataLayer.loanAmount,
        "loanTenure": emiResultDataLayer.loanTenure,
        "interestRate": emiResultDataLayer.interestRate,
        "emi": emiResultDataLayer.emi,
      }
      calculatorDataLayer(userObj, this, 'range', pageName, pageCategory, pageSubCategory, languageSelect, 'calculate_emi')
    })
  }
  function initSlider(range, input) {
    setUpSlider(range,input)
    input && input.addEventListener('input', function (e) {
      validateAmountInput(e,range,input,fetchCal,true)
    })
    input && input && input.addEventListener('change', function (e) {
      inputChangeEvent(e, range,input,fetchCal,true)
      userObj = {
        "loanAmount": emiResultDataLayer.loanAmount,
        "loanTenure": emiResultDataLayer.loanTenure,
        "interestRate": emiResultDataLayer.interestRate,
        "emi": emiResultDataLayer.emi,
      }
      calculatorDataLayer(userObj, this, 'input', pageName, pageCategory, pageSubCategory, languageSelect, 'calculate_emi')
    })
  }
  function initRateSlider(range, input) {
    setUpSlider(range,input)
    input && input.addEventListener('input', function (e) {
      validateRateInput(e, range,input,fetchCal,true)
    })
    input && input.addEventListener('change', function (e) {
      inputChangeEvent(e, range,input,fetchCal,true)
      userObj = {
        "loanAmount": emiResultDataLayer.loanAmount,
        "loanTenure": emiResultDataLayer.loanTenure,
        "interestRate": emiResultDataLayer.interestRate,
        "emi": emiResultDataLayer.emi,
      }
      calculatorDataLayer(userObj, this, 'input', pageName, pageCategory, pageSubCategory, languageSelect, 'calculate_emi')
    })
  }

  initSlider(loanRange, loanInp)
  initSlider(tenureRange, tenureInp)
  initRateSlider(rateRange, rateInp)

})