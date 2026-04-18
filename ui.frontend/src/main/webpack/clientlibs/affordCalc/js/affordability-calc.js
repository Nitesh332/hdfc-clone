import { pushData } from "../../adobeDatalayer/js/pushData";
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";
import { calculatorDataLayer } from '../../calculators/js/data-layer';
import { updateRangeColor,validateAmountInput,validateRateInput,inputChangeEvent,inputBlurEvent } from "../../calculators/js/common-calci";
var affordResultDataLayer = {
    downPayment: null,
    monthlyIncome: null,
    loanTenure: null,
    interestRate: null,
    existingEmi: null,
    loanEligibility: null,
    propertyCost: null,
    monthlyEmi:null,
}
var userObj;

document.addEventListener('DOMContentLoaded', function () {

    var affordGrossRange = document.getElementById('afford-gross-range');
    var affordGrossInp = document.getElementById('afford-gross-inp');

    var affordOtheremiRange = document.getElementById('afford-emi-range');
    var affordOtheremiInp = document.getElementById('afford-emi-inp');

    var affordTenureRange = document.getElementById('afford-tenure-range');
    var affordTenureInp = document.getElementById('afford-tenure-inp');

    var affordRoiRange = document.getElementById('afford-rate-range');
    var affordRoiInp = document.getElementById('afford-rate-inp');

    var affordDownpaymentRange = document.getElementById('afford-down-payment-range');
    var affordDownpaymentInp = document.getElementById('afford-down-payment-inp');

    var affordabilityResult = document.getElementById('affordability-result');
    var hlAffordabilityResult = document.getElementById('hl-affordability-result');
    var emiCalcultorResult= document.getElementById("show-emi-result")

    var loanAmount2 = 0;

    var modal = document.querySelector('#afford-error');
    var backdrop = document.querySelector('#afford-backdrop');
    var modalCloseBtn = document.querySelector('#afford-close');
    function hideModal(modal, backdrop) {
        modal.classList.remove('modal-open')
        document.body.style.overflow = 'unset'
        setTimeout(() => {
            modal.style.display = 'none'
            backdrop.classList.add('bd-hidden')
        }, 500);
    }

    function showModal(modal, backdrop) {
        modal.style.display = 'block'
        document.body.style.overflow = 'hidden'
        setTimeout(function () {
            modal.classList.add('modal-open')
            backdrop.classList.remove('bd-hidden')
        }, 1)
    }

    modalCloseBtn && modalCloseBtn.addEventListener('click', function () {
        hideModal(modal, backdrop)
    })

    backdrop && backdrop.addEventListener('click', function () {
        hideModal(modal, backdrop)
    })

    function calPVPMT(rate, nper, pmt, type) {
        return (pmt / rate) * (1 - (1 / ((1 + rate) ** nper))) * (1 + rate * type)
    }

    // Logic as per Requirement 
    function affordabilityCalculation(downpayment, gross, tenure, rate, emis) {

        if (gross <= 25000) {
            var iirFoir = 0.4;
        } else if (gross <= 50000) {
            var iirFoir = 0.45;
        } else if (gross <= 100000) {
            var iirFoir = 0.5;
        } else {
            var iirFoir = 0.55;
        }

        if ((gross * iirFoir) < emis) {
            showModal(modal, backdrop);
        }

        // Logic as per Requirement 

        var hlEmi = gross * iirFoir - emis;
        var loanAmount1 = calPVPMT(rate / 100 / 12, tenure * 12, hlEmi, 0);

        if (downpayment <= 200000) {
            loanAmount2 = (downpayment / 0.1) - downpayment;
        } else if (downpayment <= 1875000) {
            loanAmount2 = (downpayment / 0.2) - downpayment;
        } else {
            loanAmount2 = (downpayment / 0.25) - downpayment;
        }

        var loanAmount = Math.min(loanAmount1, loanAmount2).toFixed();
        var propertyCost = parseInt(loanAmount) + parseInt(downpayment);

        if (loanAmount1 > 0) {
            loanAmount = loanAmount
            propertyCost = propertyCost
        } else {
            loanAmount = 0;
            propertyCost = propertyCost;
            if (propertyCost < 0) {
                propertyCost = 0;
            }
        }

        return {
            loanAmount,
            propertyCost
        }
    }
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
        }
    
        detailDesc += "</tbody></table>";
    
        return {
          emi: Math.round(emi1),
        }
    }
    function fetchCal() {
        var result = affordabilityCalculation(affordDownpaymentRange.value, affordGrossRange.value, affordTenureRange.value, affordRoiRange.value, affordOtheremiRange.value)
        var emiResult = emiCalculator(parseInt(result.loanAmount),affordRoiRange.value,affordTenureRange.value);
        if(emiCalcultorResult)
        {
            emiCalcultorResult.innerHTML='<span class="text-super">₹</span>' + Number(emiResult.emi).toLocaleString('en-IN')
        }
        affordabilityResult.innerHTML = '<span class="text-super">₹</span>' + Number(result.loanAmount).toLocaleString('en-IN')
        hlAffordabilityResult.innerHTML = '<span class="text-super">₹</span>' + result.propertyCost.toLocaleString('en-in');

        affordResultDataLayer.downPayment = affordDownpaymentRange.value
        affordResultDataLayer.monthlyIncome = affordGrossRange.value
        affordResultDataLayer.loanTenure = affordTenureRange.value
        affordResultDataLayer.interestRate = affordRoiRange.value
        affordResultDataLayer.existingEmi = affordOtheremiRange.value
        affordResultDataLayer.loanEligibility = result.loanAmount
        affordResultDataLayer.propertyCost = result.propertyCost
        affordResultDataLayer.monthlyEmi = emiResult.emi
    }

    function setupSlider(range,input)
    {
      updateRangeColor(range,input);
      fetchCal();
      range.addEventListener("input",function()
      {
            range.focus();
          updateRangeColor(range,input,false,true)
      });
      range.addEventListener("change",function()
      {
          updateRangeColor(range,input,false,false);
          fetchCal()
          userObj = {
              "downPayment": affordResultDataLayer.downPayment,
              "monthlyIncome": affordResultDataLayer.monthlyIncome,
              "loanTenure": affordResultDataLayer.loanTenure,
              "interestRate": affordResultDataLayer.interestRate,
              "existingEmi": affordResultDataLayer.existingEmi,
              "loanEligibility": affordResultDataLayer.loanEligibility,
              "propertyCost": affordResultDataLayer.propertyCost,
              "monthlyEMI": affordResultDataLayer.monthlyEmi,
          }
          calculatorDataLayer(userObj, this, 'range', pageName, pageCategory, pageSubCategory, languageSelect, 'afforability_calculator')
      });
    }
    function initSlider(range, input) {
        setupSlider(range,input)
        inputBlurEvent(input)
        input &&
        input.addEventListener("input", function (e) {
            validateAmountInput(e,range,input,fetchCal,false,true)
        });
        input && input.addEventListener('change', function (e) {
            inputChangeEvent(e, range,input,fetchCal)
            userObj = {
                "downPayment": affordResultDataLayer.downPayment,
                "monthlyIncome": affordResultDataLayer.monthlyIncome,
                "loanTenure": affordResultDataLayer.loanTenure,
                "interestRate": affordResultDataLayer.interestRate,
                "existingEmi": affordResultDataLayer.existingEmi,
                "loanEligibility": affordResultDataLayer.loanEligibility,
                "propertyCost": affordResultDataLayer.propertyCost,
                "monthlyEMI": affordResultDataLayer.monthlyEmi,
            }
            calculatorDataLayer(userObj, this, 'input', pageName, pageCategory, pageSubCategory, languageSelect, 'afforability_calculator')
        })
    }

    function initRateSlider(range, input) {
        setupSlider(range,input)
        input && input.addEventListener('input', function (e) {
            validateRateInput(e, range,input,fetchCal)
        })
        input && input.addEventListener('change', function (e) {
            inputChangeEvent(e, range,input,fetchCal)
            userObj = {
                "downPayment": affordResultDataLayer.downPayment,
                "monthlyIncome": affordResultDataLayer.monthlyIncome,
                "loanTenure": affordResultDataLayer.loanTenure,
                "interestRate": affordResultDataLayer.interestRate,
                "existingEmi": affordResultDataLayer.existingEmi,
                "loanEligibility": affordResultDataLayer.loanEligibility,
                "propertyCost": affordResultDataLayer.propertyCost,
                "monthlyEMI": affordResultDataLayer.monthlyEmi,
            }
            calculatorDataLayer(userObj, this, 'input', pageName, pageCategory, pageSubCategory, languageSelect, 'afforability_calculator')
        })
    }


    initSlider(affordGrossRange, affordGrossInp)
    initSlider(affordOtheremiRange, affordOtheremiInp)
    initSlider(affordTenureRange, affordTenureInp)
    initRateSlider(affordRoiRange, affordRoiInp)
    initSlider(affordDownpaymentRange, affordDownpaymentInp)

    $(".affordability-calculator .calc-apply-online").on("click", function (e) {
        let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        let linkHref = $(this).attr("href");

        let eventObjData = {
            "linkInfo": {
                "linkName": linkName,
                "linkType": linkType,
                "linkPosition": pageCategory + ':' + 'afforability_calculator',
                "linkhref": linkHref
            },
            "userInfo": {
                "downPayment": affordResultDataLayer.downPayment,
                "monthlyIncome": affordResultDataLayer.monthlyIncome,
                "loanTenure": affordResultDataLayer.loanTenure,
                "interestRate": affordResultDataLayer.interestRate,
                "existingEmi": affordResultDataLayer.existingEmi,
                "loanEligibility": affordResultDataLayer.loanEligibility,
                "propertyCost": affordResultDataLayer.propertyCost,
                "monthlyEMI": affordResultDataLayer.monthlyEmi,
            },
        };

        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    });

    $(".affordability-calculator .calc-contact-you").on("click", function (e) {
        let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        let linkHref = $(this).attr("href");

        let eventObjData = {
            "linkInfo": {
                "linkName": linkName,
                "linkType": linkType,
                "linkPosition": pageCategory + ':' + 'afforability_calculator',
                "linkhref": linkHref
            },
            "userInfo": {
                "downPayment": affordResultDataLayer.downPayment,
                "monthlyIncome": affordResultDataLayer.monthlyIncome,
                "loanTenure": affordResultDataLayer.loanTenure,
                "interestRate": affordResultDataLayer.interestRate,
                "existingEmi": affordResultDataLayer.existingEmi,
                "loanEligibility": affordResultDataLayer.loanEligibility,
                "propertyCost": affordResultDataLayer.propertyCost,
                "monthlyEMI": affordResultDataLayer.monthlyEmi,
            },
        };

        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    });
})