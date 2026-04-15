import { passDatalayerValue, regex } from "../../adobeDatalayer/js/pageParams";

// document.addEventListener('DOMContentLoaded', function () {


// });

try {
    var allCalc = document.querySelectorAll(".calc_wrap .btn_wrap .cmp-teaser__action-link");
    allCalc.forEach(function (link) {

        try {

             link.addEventListener('click', function () {
                if (link.closest(".recurring-deposit-calculator")) {
                    return;
                }
                if(link.closest(".fd-calculator")) {
                    return;
                }
                const getValue = (selector, context = document, isText = false) => {
                    const el = context.querySelector(selector);
                    if (!el) return null;
                    const value = isText ? el.textContent : el.value || el.getAttribute("data-labeltext");
                    return value?.trim().replace(/\s+/g, '').replace(regex, '').toLowerCase() || null;
                };

                const calcWrap = link.closest(".calc_wrap");
                const graphWrap = link.closest(".graph_wrap");
                const calculatorWrp = link.closest('.calculator-wrp');
                const isMainCalculator = Boolean(calculatorWrp?.querySelector('.calculator-title .section-title'));
                const isRadioOption = link.closest(".calc_wrap");

                const linkName = link.getAttribute("data-labeltext")?.trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase() || '';
                const linkType = link.getAttribute('href') ? 'link' : 'button';

                let linkPosition = null;

                if (isMainCalculator) {
                    const basePosition = getValue('.calculator-title .section-title', calculatorWrp, false);
                    const radioOption = getValue(".calc_form_wrap .checkedItem span", isRadioOption, false);
                    const frequencyOpt = getValue(".calc_form_wrap .checkedItem", isRadioOption, false);
                    linkPosition = radioOption ? `${basePosition}_${radioOption}` : frequencyOpt ? `${basePosition}_${frequencyOpt}` : basePosition;
                } else {
                    const sectionTitle = getValue('.section-title', link.closest('.calc_container'), false);
                    const tabName = getValue('.cmp-tabs__tab--active .tab-text', link.closest('.calculator-tablist'));
                    linkPosition = `${sectionTitle}_${tabName}`;
                }

                let loanAmount = getValue('.range_main_wrap .form_control .amount_wrap input', calcWrap);
                const grossIncomeInput = calcWrap?.querySelector('#grossIncomeRange-Amt');
                const grossIncomeForAfford = calcWrap?.querySelector("#affordabilityGrossIncomeRange-Amt");
                const grossIncome = grossIncomeInput ? getValue('#grossIncomeRange-Amt', calcWrap) : grossIncomeForAfford ? getValue('#affordabilityGrossIncomeRange-Amt', calcWrap) : null;
                if (grossIncome) loanAmount = null;  // Prioritize grossIncome

                const downpaymentInput = calcWrap?.querySelector('#downPaymentRange-Amt');
                const downpayment = downpaymentInput ? getValue('#downPaymentRange-Amt', calcWrap) : null;
                if (downpayment) loanAmount = null;  // Prioritize downpayment

                let loanTenure = null;
                const yearInput = calcWrap?.querySelector('.range_main_wrap .form_control .year_wrap input');
                if (yearInput) {
                    const isYearBased = yearInput.closest(".range_main_wrap")?.querySelector(".number_wrap .min_amt")?.textContent.includes("year");
                    const yearVal = parseInt(yearInput.value.trim().replaceAll(regex, ""), 10);
                    loanTenure = isYearBased ? (yearVal * 12).toString() : yearVal.toString();
                } 
                else {
                    const yearVal = parseInt(getValue('.yearVal', calcWrap), 10);
                    const monthVal = parseInt(getValue('.monthsVal', calcWrap), 10);
                    loanTenure = (!isNaN(yearVal) && !isNaN(monthVal)) ? (yearVal * 12 + monthVal).toString() : null;
                }

                const yearInputHdfc = calcWrap?.querySelector('.range_main_wrap.homeLoanReTenureRangeHdfc .form_control .year_wrap input');
                if (yearInputHdfc) {
                    const isYearBasedHdfc = yearInputHdfc.closest(".range_main_wrap.homeLoanReTenureRangeHdfc")?.querySelector(".number_wrap .min_amt")?.textContent.includes("year");
                    const yearValHdfc = parseInt(yearInputHdfc.value.trim().replaceAll(regex, ""), 10);
                    var loanTenureHdfc = isYearBasedHdfc ? (yearValHdfc * 12).toString() : yearValHdfc.toString();
                } 

                // const loanTenureHdfc = link.closest(".calc_wrap")?.querySelector('.range_main_wrap .number_wrap .min_amt')?.textContent.includes("year");
                const interestRateHdfc = link.closest(".calc_wrap")?.querySelector('.range_main_wrap #homeReFixedInterestRateRange-Amt')?.value.trim().toLowerCase();

                let interestRate = link.closest(".calc_wrap")?.querySelector('.range_main_wrap .form_control .percent_wrap input')?.value.trim().toLowerCase();
                // let emiAmount = getValue('.main_emi_amt_wrap .emi_amt_wrap .amt_txt_wrap .emi_amt', calcWrap, true);
                // const goldLoanEmi = graphWrap?.querySelector('#goldLoanEmiResult');
                // if (goldLoanEmi) emiAmount = getValue('#goldLoanEmiResult', graphWrap, true);
                var emiAmount = getValue('.main_emi_amt_wrap #proposedEmiResult', graphWrap, true) || getValue('.emi_amt_wrap #homeLoanAffordabilityEmi', graphWrap, true) || getValue('.emi_amt_wrap .emiMonthVal .addCommaDefault', graphWrap, true) || getValue('.main_emi_amt_wrap .emi_amt_wrap .amt_txt_wrap .emi_amt', calcWrap, true) || getValue('#goldLoanEmiResult', graphWrap, true);

                if(getValue('.main_emi_amt_wrap #sipFinalAmount', calcWrap, true)) {
                    emiAmount = null;
                }

                // Amount payable
                let amountPayable = getValue('.main_emi_amt_wrap #easyEmiCCTotalAmount', calcWrap, true) || getValue('.main_emi_amt_wrap #easyEmiDCTotalAmount', calcWrap, true) || getValue('.main_emi_amt_wrap #sipFinalAmount', calcWrap, true) || getValue('.main_emi_amt_wrap #homeLoanEligibilityCashOutFlow', calcWrap, true) || getValue('.main_emi_amt_wrap #homeLoanAffordabilityResult', calcWrap, true) || getValue('.main_emi_amt_wrap .amt_wrap .amount_wrap .amount', calcWrap, true) || getValue('.emi_amt_wrap .ampPayVal .addCommaDefault', graphWrap, true);

                // const amountPayable = getValue('.main_emi_amt_wrap .amt_wrap .amount_wrap .amount', calcWrap, true);

                const icidValue = `website_organic_calculator_${linkPosition}:${linkType}:${linkName}`;
                const datalayerParams = {
                    link,
                    linkPosition: `website_organic_calculator_${linkPosition}`,
                    linkType,
                    linkName
                };

                if (emiAmount) datalayerParams["emi"] = emiAmount;
                if (loanAmount) datalayerParams["loanAmount"] = loanAmount;
                if (loanTenure) datalayerParams["loanTenure"] = loanTenure;
                if (interestRate) datalayerParams["interestRate"] = interestRate;
                if (amountPayable) datalayerParams["amountPayable"] = amountPayable;
                if (grossIncome) datalayerParams["grossIncome"] = grossIncome;
                if (downpayment) datalayerParams["downpayment"] = downpayment;
                if (loanTenureHdfc) datalayerParams["loanTenureHdfc"] = loanTenureHdfc;
                if (interestRateHdfc) datalayerParams["interestRateHdfc"] = interestRateHdfc;

                if (linkPosition) {
                    passDatalayerValue(datalayerParams, icidValue);
                }
            });

        } catch (error) {

        }
    });

} catch (error) {
}


try {
    let eligibilityNotificationCtn = document.querySelectorAll(".eligibilityNotificationCtn .cmp-teaser .cmp-teaser__content .cmp-teaser__action-link");
    eligibilityNotificationCtn?.forEach(function (link) {
        link?.addEventListener("click", function () {
            let linkPosition = link.closest('.eligibilityNotificationCtn')?.querySelector('.cmp-teaser__description p').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            var linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let linkPositionName = "website_organic_nudgestrip_" + linkPosition;
            let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPositionName ? linkPositionName : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });
} catch (error) {

}

//radio btn

try {
    let twowheelerloanemicalculatorBtn = document.querySelectorAll(".calculator-wrp .two-wheeler-loan-emi-calculator .two-wheeler-loan .calc_form_wrap .radioWrap.form-group .fieldset label");
    twowheelerloanemicalculatorBtn?.forEach(function (link) {
        link?.addEventListener("click", function () {
            // event.stopPropagation();
            let linkPosition = link.closest('.calculator-wrp')?.querySelector('.section-title').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            var linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let linkPositionName = "website_organic_calculator_" + linkPosition;
            let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPositionName ? linkPositionName : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

} catch (error) {
    void error;
}

try {
    let superbikeloanemicalculatorBtn = document.querySelectorAll(".calculator-wrp .super-bike-loan-emi-calculator .super-bike-loan .calc_form_wrap .radioWrap.form-group .fieldset label");
    superbikeloanemicalculatorBtn?.forEach(function (link) {
        link?.addEventListener("click", function () {
            // event.stopPropagation();
            let linkPosition = link.closest('.calculator-wrp')?.querySelector('.section-title').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            var linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let linkPositionName = "website_organic_calculator_" + linkPosition;
            let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPositionName ? linkPositionName : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

} catch (error) {
    void error;
}


try {
    let ccWrapperBtn = document.querySelectorAll(".calculatorsWrapper .total-mSpend-section .btn-wrap .cmp-teaser__action-link");
    ccWrapperBtn?.forEach(function (link) {
        link?.addEventListener("click", function () {
            // event.stopPropagation();
            let linkPosition = link.closest('.calculatorsWrapper')?.querySelector(".calculator-title").querySelector('.section-title').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            var linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let linkPositionName = "website_organic_calculator_" + linkPosition;
            let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPositionName ? linkPositionName : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

} catch (error) {
    void error;
}


try {
    let ccWrapperInnerBtn = document.querySelectorAll(".calculatorsWrapper .graph_wrap .btn_wrap .cmp-teaser__action-link");
    ccWrapperInnerBtn?.forEach(function (link) {
        link?.addEventListener("click", function () {
            // event.stopPropagation();
            if (link.closest('.calculatorsWrapper')?.querySelector(".calculator-title")) {
                let linkPosition = link.closest('.calculatorsWrapper')?.querySelector(".calculator-title").querySelector('.section-title').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                var linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                let linkPositionName = "website_organic_calculator_" + linkPosition;
                let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPositionName ? linkPositionName : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : ''
                };
                passDatalayerValue(datalayerParams, icidValue);
            }
        })
    });

} catch (error) {
    void error;
}

try {
    let goldLoanElgBtn = document.querySelectorAll(".calculatorsWrapper .graph_wrap .btn_wrap .cmp-teaser__action-link");
    goldLoanElgBtn?.forEach(function (link) {
        link?.addEventListener("click", function () {
            // event.stopPropagation();
            if (link.closest('.gold-loan-section')?.querySelector(".calculator-title")) {
                let linkPosition = link.closest('.gold-loan-section')?.querySelector(".calculator-title").querySelector('.section-title').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                var linkType = link.getAttribute('href') ? 'link' : 'button';
                let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
                let linkPositionName = "website_organic_calculator_" + linkPosition;
                let loan = link.closest(".graph_wrap.calculated-wrap").querySelector("#loanEligibility").textContent.trim().replace(regex, '').toLowerCase();
                let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPositionName ? linkPositionName : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : '',
                    "loan": loan ? loan : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            }
        })
    });

} catch (error) {
    void error;
}

try {
    let recurringDepositBtn = document.querySelectorAll(".recurring-deposit-calculator .btn_wrap .cmp-teaser__action-link");
    recurringDepositBtn?.forEach(function (link) {
        link?.addEventListener("click", function () {
            const regexNew = /[-@\n$%/^'&₹*:!()\'\?,\s+ ]/g;
            // event.stopPropagation();
            let linkPosition = link.closest('.calculator-wrp').querySelector('.section-title').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            var linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let radioOption = link.closest(".calc_wrap").querySelector(".calc_form_wrap .radioWrap .fieldset .checkedRadio").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkPositionName = "website_organic_calculator_" + linkPosition + "_" + radioOption;
            let icidValue = linkPositionName + ":" + linkType + ":" + linkName;


            let loanAmount = link.closest(".calc_wrap")?.querySelector('.range_main_wrap .form_control .amount_wrap #rdDeposit-Amt')?.value.trim().replaceAll(regex, "").toLowerCase();
            let interestRate = link.closest(".calc_wrap")?.querySelector('.interest-sec #rdInterestRate')?.textContent.trim().replaceAll(regexNew, '').toLowerCase();
            let year = link.closest(".calc_wrap")?.querySelector('#rdSelectedYear').textContent.trim().replace(regex, '').toLowerCase() * 12;
            let month = parseInt(link.closest(".calc_wrap")?.querySelector('#rdSelectedMonth').textContent.trim().replace(regex, '').toLowerCase());
            var loanTenure = (year + month).toString();
            let amountPayable = link.closest(".graph_wrap").querySelector("#rdFinalAmount").textContent.trim().replace(regex, '').toLowerCase();



            let datalayerParams = {
                "link": link ? link : '',
                "linkName": linkName ? linkName : '',
                "linkPosition": linkPositionName ? linkPositionName : '',
                "linkType": linkType ? linkType : '',
                "loanAmount" : loanAmount ? loanAmount : '',
                "loanTenure" : loanTenure ? loanTenure : '',
                "amountPayable" : amountPayable ? amountPayable : '',
                "interestRate" : interestRate ? interestRate : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

} catch (error) {
    void error;
}


try {
    let evBtn = document.querySelectorAll(".electric-vehicle-calc .btn_wrap .cmp-teaser__action-link");
    evBtn?.forEach(function (link) {
        link?.addEventListener("click", function () {
            let linkPosition = link.closest('.e-vehicle-calculator').querySelector('.section-title').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();;
            var linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let linkPositionName = "website_organic_calculator_" + linkPosition;
            let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkName": linkName ? linkName : '',
                "linkPosition": linkPositionName ? linkPositionName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

} catch (error) {
    void error;
}



try {
    let fixedDepositBtn = document.querySelectorAll(".fd-calculator .btn_wrap .cmp-teaser__action-link");
    fixedDepositBtn?.forEach(function (link) {
        link?.addEventListener("click", function () {
            const regexNew = /[-@\n$%/^'&₹*:!()\'\?,\s+ ]/g;

            let linkPosition = link.closest('.calculator-wrp').querySelector('.section-title').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            var linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let radioOption = link.closest(".calc_wrap").querySelector(".calc_form_wrap .radioWrap .fieldset .checkedRadio").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let typeOfDeposit = link.closest(".calc_wrap").querySelector(".selector-wraplist #fdDepositType").textContent.trim().replace(regex, '').toLowerCase();
            let linkPositionName = "website_organic_calculator_" + linkPosition + "_" + typeOfDeposit + "_" + radioOption;
            let icidValue = linkPositionName + ":" + linkType + ":" + linkName;

            let loanAmount = link.closest(".calc_wrap")?.querySelector('.range_main_wrap .form_control .amount_wrap #fdLoanAmount-Amt')?.value.trim().replaceAll(regex, "").toLowerCase();
            let interestRate = link.closest(".calc_wrap")?.querySelector('.interest-sec #FDInterestRate')?.textContent.trim().replaceAll(regexNew, '').toLowerCase();
            let months = parseInt(link.closest(".calc_wrap")?.querySelector('#fdTermMonths-Amt').value.trim().replace(regex, '').toLowerCase());
            let days = parseInt(link.closest(".calc_wrap")?.querySelector('#fdTermDays-Amt').value.trim().replace(regex, '').toLowerCase());
            let totalTenure = (months + (days / 30.44)).toFixed(2); // keeping 2 decimal precision
            let loanTenure = totalTenure.toString();
            let amountPayable = document.getElementById("fdMaturityAmt").textContent.trim().replace(regex, '').toLowerCase();

            let datalayerParams = {
                "link": link ? link : '',
                "linkName": linkName ? linkName : '',
                "linkPosition": linkPositionName ? linkPositionName : '',
                "linkType": linkType ? linkType : '',
                "loanAmount" : loanAmount ? loanAmount : '',
                "loanTenure" : loanTenure ? loanTenure : '',
                "amountPayable" : amountPayable ? amountPayable : '',
                "interestRate" : interestRate ? interestRate : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

} catch (error) {
    void error;
}


