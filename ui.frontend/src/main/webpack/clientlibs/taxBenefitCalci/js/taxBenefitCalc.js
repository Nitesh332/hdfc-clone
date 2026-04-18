import { pushData } from "../../adobeDatalayer/js/pushData";
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";
import { calculatorDataLayer } from '../../calculators/js/data-layer';
import { updateRangeColor,validateAmountInput,validateRateInput,inputChangeEvent,inputBlurEvent } from "../../calculators/js/common-calci";
var taxBenefitResultDataLayer = {
    principalAmount: null,
    annualIncome: null,
    loanTenure: null,
    interestRate: null,
    existingEmi: null,
    taxBeforeResult:null,
    taxAfterResult:null,
    saving:null
}
var userObj;
document.addEventListener("DOMContentLoaded", function () {
    var taxprincipalpaymentRange = document.getElementById("taxbenefit-principal-payment-range");
    var taxprincipalpaymentInp = document.getElementById("taxbenefit-principal-payment-inp");
    var taxAnnualRange = document.getElementById("taxbenefit-annual-range");
    var taxAnnualInp = document.getElementById("taxbenefit-annual-inp");

    var taxOtheremiRange = document.getElementById("taxbenefit-emi-range");
    var taxOtheremiInp = document.getElementById("taxbenefit-emi-inp");

    var taxTenureRange = document.getElementById("taxbenefit-tenure-range");
    var taxTenureInp = document.getElementById("taxbenefit-tenure-inp");

    var taxRoiRange = document.getElementById("taxbenefit-rate-range");
    var taxRoiInp = document.getElementById("taxbenefit-rate-inp");

    var taxBeforeResult = document.getElementById("tax-before-loan");
    var taxAfterResult = document.getElementById("tax-after-loan");
    var taxSaving = document.getElementById("saving-home-loans");



    var inputActive = false;
    function calculateTaxBenefit(
        annualIncome,
        otheremi,
        tenure,
        rateInterest,
        principalamount
    ) {
        var totalPrincipalPaid = 0;
        var totalInterestPaid = 0;
        var taxBeforeLoan = 0;
        var taxAfterLoan = 0;
        var savingHomeLoan = 0;
        var repayPeriod = tenure * 12;
        principalamount = principalamount.replaceAll(",", "");
        annualIncome = annualIncome.replaceAll(",", "");
        
        var differenceAmount = annualIncome - otheremi.replaceAll(",", "");
        // Calculate tax before loan
        taxBeforeLoan =
        1E6 <= differenceAmount ? 112500 + 30 * (Number(differenceAmount) - 1E6) / 100 : 5E5 <= differenceAmount ? 12500 + 20 * (Number(differenceAmount) - 5E5) / 100 : 3E5 <= differenceAmount ? 5 * (Number(differenceAmount) - 25E4) / 100 : 25E4 <= differenceAmount ? 5 * (Number(differenceAmount) - 25E4) / 100 : 0;
        principalamount = principalamount.replaceAll(",", "");
        var monthlyInterestRate = rateInterest / 1200;
        var monthlyEMI = calculateEMI(principalamount, repayPeriod, monthlyInterestRate);
        var currentYear = new Date().getFullYear();
        var nextYear = currentYear + 1;
        var currentMonth = new Date().getMonth();
        var startDate = new Date(currentYear, currentMonth); // 1st April
        var endDate = new Date(nextYear, 3);
        var monthlyDifference =
            endDate.getMonth() -
            startDate.getMonth() +
            12 * (endDate.getFullYear() - startDate.getFullYear());
        var principal;
        for (var i = 0; i < monthlyDifference; i++) {
            if(i==0)
            {
                principal = Number(principalamount)
            }

            var monthlyInterest = (principal * (rateInterest / 100 / 12)).toFixed(1);
            var monthlyPrincipal = (Number(monthlyEMI) - Number(monthlyInterest)).toFixed(1);
            totalPrincipalPaid =  (Number(totalPrincipalPaid)+ Number(monthlyPrincipal)).toFixed(1);
            totalInterestPaid = (Number(totalInterestPaid)+ Number(monthlyInterest)).toFixed(1);
            if (monthlyInterest <= 0) {
                break;
            }
            principal = principal- Number(monthlyPrincipal)
        }
        var totalTaxableIncome = (150000 < (Number(otheremi.replaceAll(",", "")) + Number(totalPrincipalPaid))) ?
            (differenceAmount - (150000 - Number(otheremi.replaceAll(",", "")))) :
            (differenceAmount - (Number(totalPrincipalPaid) + Number(otheremi.replaceAll(",", ""))));
        var overAllInterestPaid = (200000 < totalInterestPaid) ? (totalTaxableIncome - 200000) : (totalTaxableIncome - totalInterestPaid);
        taxAfterLoan = 1000000 <= overAllInterestPaid ? Math.round(112500 + 30 * (overAllInterestPaid - 1000000) / 100) : 500000 <= overAllInterestPaid ? Math.round(12500 + 20 * (overAllInterestPaid - 500000) / 100) : 300000 <= overAllInterestPaid ? Math.round(.05 * (overAllInterestPaid - 250000)) : 250000 <= overAllInterestPaid ? Math.round(.05 * (overAllInterestPaid - 250000)) : 0;
        taxAfterLoan = parseInt(taxAfterLoan);
        taxBeforeLoan= parseInt(taxBeforeLoan);
        savingHomeLoan = parseInt(taxBeforeLoan - taxAfterLoan);
        savingHomeLoan = savingHomeLoan < 0 ? 0 : savingHomeLoan; 
        taxAfterLoan = taxAfterLoan < 0 ? 0 : taxAfterLoan;
        taxBeforeLoan = taxBeforeLoan < 0 ? 0 : taxBeforeLoan;
        return {
            savingHomeLoan,
            taxAfterLoan,
            taxBeforeLoan

        }

    }
    function calculateEMI(principal, nper, rate) {
        var emi = ((rate *-principal *Math.pow(1 + rate, nper)) /(1 - Math.pow(1 + rate, nper))).toFixed(2);
        return emi;
    }
    function fetchCal() {
        var result = calculateTaxBenefit(
            taxAnnualRange.value,
            taxOtheremiRange.value,
            taxTenureRange.value,
            taxRoiRange.value,
            taxprincipalpaymentRange.value
        );
        taxAfterResult.innerHTML = '<span class="text-super">₹</span>' + Number(result.taxAfterLoan).toLocaleString('en-IN');
        taxBeforeResult.innerHTML = '<span class="text-super">₹</span>' + Number(result.taxBeforeLoan).toLocaleString('en-IN');
        taxSaving.innerHTML = '<span class="text-super">₹</span>' + Number(result.savingHomeLoan).toLocaleString('en-IN');
        taxBenefitResultDataLayer.principalAmount =  taxprincipalpaymentRange.value
        taxBenefitResultDataLayer.annualIncome = taxAnnualRange.value
        taxBenefitResultDataLayer.loanTenure = taxTenureRange.value
        taxBenefitResultDataLayer.interestRate = taxRoiRange.value
        taxBenefitResultDataLayer.existingEmi = taxOtheremiRange.value
        taxBenefitResultDataLayer.taxBeforeResult = result.taxBeforeLoan
        taxBenefitResultDataLayer.taxAfterResult = result.taxAfterLoan
        taxBenefitResultDataLayer.saving = result.savingHomeLoan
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
            "principalAmount": taxBenefitResultDataLayer.principalAmount,
            "annualIncome": taxBenefitResultDataLayer.annualIncome,
            "loanTenure": taxBenefitResultDataLayer.loanTenure,
            "interestRate": taxBenefitResultDataLayer.interestRate,
            "existingEmi": taxBenefitResultDataLayer.existingEmi,
            "taxBeforeResult": taxBenefitResultDataLayer.taxBeforeResult,
            "taxAfterResult": taxBenefitResultDataLayer.taxAfterResult,
            "saving": taxBenefitResultDataLayer.saving,
        }
        calculatorDataLayer(userObj, this, 'range', pageName, pageCategory, pageSubCategory, languageSelect, 'homeloan_tax_benefit_calculator')
      });
    }
    function initSlider(range, input) {
        inputBlurEvent(input);
        setupSlider(range,input)
        input &&
        input.addEventListener("input", function (e) {
            validateAmountInput(e,range,input,fetchCal,false,true)
        });
        input && input.addEventListener('change', function (e) {
            inputChangeEvent(e, range,input,fetchCal)
            userObj = {
                "principalAmount": taxBenefitResultDataLayer.principalAmount,
                "annualIncome": taxBenefitResultDataLayer.annualIncome,
                "loanTenure": taxBenefitResultDataLayer.loanTenure,
                "interestRate": taxBenefitResultDataLayer.interestRate,
                "existingEmi": taxBenefitResultDataLayer.existingEmi,
                "taxBeforeResult": taxBenefitResultDataLayer.taxBeforeResult,
                "taxAfterResult": taxBenefitResultDataLayer.taxAfterResult,
                "saving": taxBenefitResultDataLayer.saving,
            }
            calculatorDataLayer(userObj, this, 'input', pageName, pageCategory, pageSubCategory, languageSelect, 'homeloan_tax_benefit_calculator')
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
                "principalAmount": taxBenefitResultDataLayer.principalAmount,
                "annualIncome": taxBenefitResultDataLayer.annualIncome,
                "loanTenure": taxBenefitResultDataLayer.loanTenure,
                "interestRate": taxBenefitResultDataLayer.interestRate,
                "existingEmi": taxBenefitResultDataLayer.existingEmi,
                "taxBeforeResult": taxBenefitResultDataLayer.taxBeforeResult,
                "taxAfterResult": taxBenefitResultDataLayer.taxAfterResult,
                "saving": taxBenefitResultDataLayer.saving,
            }
            calculatorDataLayer(userObj, this, 'input', pageName, pageCategory, pageSubCategory, languageSelect, 'homeloan_tax_benefit_calculator')
        })
    }

    initSlider(taxAnnualRange, taxAnnualInp);
    initSlider(taxOtheremiRange, taxOtheremiInp);
    initSlider(taxTenureRange, taxTenureInp);
    initRateSlider(taxRoiRange, taxRoiInp);
    initSlider(taxprincipalpaymentRange, taxprincipalpaymentInp);

    $(".home-loan-tax-calculator .calc-apply-online").on("click", function (e) {
        let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        let linkHref = $(this).attr("href");

        let eventObjData = {
            "linkInfo": {
                "linkName": linkName,
                "linkType": linkType,
                "linkPosition": pageCategory + ':' + 'homeloan_tax_benefit_calculator',
                "linkhref": linkHref
            },
            "userInfo": {
                "principalAmount": taxBenefitResultDataLayer.principalAmount,
                "annualIncome": taxBenefitResultDataLayer.annualIncome,
                "loanTenure": taxBenefitResultDataLayer.loanTenure,
                "interestRate": taxBenefitResultDataLayer.interestRate,
                "existingEmi": taxBenefitResultDataLayer.existingEmi,
                "taxBeforeResult": taxBenefitResultDataLayer.taxBeforeResult,
                "taxAfterResult": taxBenefitResultDataLayer.taxAfterResult,
                "saving": taxBenefitResultDataLayer.saving,
            },
        };

        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
        if ($(this).hasClass('instant-call-modal')) {
            var formName = $(this).parents('.home-loan-tax-calculator').find('[name=calFormName]').val().trim().replace(/ /g, "_").toLowerCase();
            var formId = $(this).parents('.home-loan-tax-calculator').find('[name=calFormId]').val().trim().replace(/ /g, "_").toLowerCase();
            eventObjData = {
              "userInfo": eventObjData.userInfo,
              "formInfo": {
                "formName": formName,
                "formId": formId
              },
            }
            localStorage.setItem('formInfo', JSON.stringify(eventObjData['formInfo']));
            setTimeout(() => {
              pushData("formload", pageName + ":" + formName, formName, pageName + ":" + formName, languageSelect, eventObjData);
            }, 1000);
          }
    });

    $(".home-loan-tax-calculator .calc-contact-you").on("click", function (e) {
        let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        let linkHref = $(this).attr("href");

        let eventObjData = {
            "linkInfo": {
                "linkName": linkName,
                "linkType": linkType,
                "linkPosition": pageCategory + ':' + 'homeloan_tax_benefit_calculator',
                "linkhref": linkHref
            },
            "userInfo": {
                "principalAmount": taxBenefitResultDataLayer.principalAmount,
                "annualIncome": taxBenefitResultDataLayer.annualIncome,
                "loanTenure": taxBenefitResultDataLayer.loanTenure,
                "interestRate": taxBenefitResultDataLayer.interestRate,
                "existingEmi": taxBenefitResultDataLayer.existingEmi,
                "taxBeforeResult": taxBenefitResultDataLayer.taxBeforeResult,
                "taxAfterResult": taxBenefitResultDataLayer.taxAfterResult,
                "saving": taxBenefitResultDataLayer.saving,
            },
        };

        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    });
    $(function () {
        if (window.innerWidth <= 768) {
        $('.float-btn').show();
        
          $(window).on('scroll', function () {
            if ($(this).scrollTop() >= 475) {
              $('.float-btn').hide();
            } else {
              $('.float-btn').show();
            }
          })
        }
      })
});
