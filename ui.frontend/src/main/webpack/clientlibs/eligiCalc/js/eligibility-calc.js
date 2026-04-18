import { pushData } from "../../adobeDatalayer/js/pushData";
import {
  pageName,
  pageCategory,
  pageSubCategory,
  languageSelect,
} from "../../adobeDatalayer/js/pageParams";
import { calculatorDataLayer } from "../../calculators/js/data-layer";
import { inputChangeEvent, updateRangeColor, validateAmountInput, validateRateInput,inputBlurEvent } from "../../calculators/js/common-calci";
var eligiResultDataLayer = {
  monthlyIncome: null,
  loanTenure: null,
  interestRate: null,
  existingEmi: null,
  loanEligibility: null,
  emi: null,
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
      '<span class="text-super">₹</span>' +
      result.propertyCost.toLocaleString("en-in");
    hlEmiResult.innerHTML =
      '<span class="text-super">₹</span>' +
      result.hlEmi.toLocaleString("en-in") +
      '<span class="text-sub">/monthly</span>';

    eligiResultDataLayer.monthlyIncome = grossRange.value;
    eligiResultDataLayer.loanTenure = tenureRange.value;
    eligiResultDataLayer.interestRate = rateRange.value;
    eligiResultDataLayer.existingEmi = emiRange.value;
    eligiResultDataLayer.loanEligibility = result.propertyCost;
    eligiResultDataLayer.emi = result.hlEmi;
  }
  function setUpSlider(range,input)
  {
    updateRangeColor(range, input);
    fetchCal();
    range.addEventListener("input", function () {
      range.focus();
      updateRangeColor(range, input,false,true);
    });
    range.addEventListener("change", function () {
      updateRangeColor(range, input,false,false);
      fetchCal();
      userObj = {
        monthlyIncome: eligiResultDataLayer.monthlyIncome,
        loanTenure: eligiResultDataLayer.loanTenure,
        interestRate: eligiResultDataLayer.interestRate,
        existingEmi: eligiResultDataLayer.existingEmi,
        loanEligibility: eligiResultDataLayer.loanEligibility,
        emi: eligiResultDataLayer.emi,
      };
      calculatorDataLayer(
        userObj,
        this,
        "range",
        pageName,
        pageCategory,
        pageSubCategory,
        languageSelect,
        "home_loan_eligibility_calculator"
      );
    });
  }

  function initSlider(range, input) {
    setUpSlider(range,input);
    inputBlurEvent(input)
    input && input.addEventListener("input", function (e) {
        validateAmountInput(e,range,input,fetchCal,false,true)
      });
    input && input.addEventListener("change", function (e) {
        inputChangeEvent(e, range,input,fetchCal)
        userObj = {
          monthlyIncome: eligiResultDataLayer.monthlyIncome,
          loanTenure: eligiResultDataLayer.loanTenure,
          interestRate: eligiResultDataLayer.interestRate,
          existingEmi: eligiResultDataLayer.existingEmi,
          loanEligibility: eligiResultDataLayer.loanEligibility,
          emi: eligiResultDataLayer.emi,
        };
        calculatorDataLayer(userObj,this,"input",pageName,pageCategory,pageSubCategory,languageSelect,"home_loan_eligibility_calculator");
      });
  }
  function initRateSlider(range, input) {
    setUpSlider(range,input);
    input &&
      input.addEventListener("input", function (e) {
        validateRateInput(e, range,input,fetchCal)
      });
    input &&
      input.addEventListener("change", function (e) {
        inputChangeEvent(e, range,input,fetchCal)

        userObj = {
          monthlyIncome: eligiResultDataLayer.monthlyIncome,
          loanTenure: eligiResultDataLayer.loanTenure,
          interestRate: eligiResultDataLayer.interestRate,
          existingEmi: eligiResultDataLayer.existingEmi,
          loanEligibility: eligiResultDataLayer.loanEligibility,
          emi: eligiResultDataLayer.emi,
        };
        calculatorDataLayer(
          userObj,
          this,
          "input",
          pageName,
          pageCategory,
          pageSubCategory,
          languageSelect,
          "home_loan_eligibility_calculator"
        );
      });
  }

  initSlider(grossRange, grossInp);
  initSlider(tenureRange, tenureInp);
  initRateSlider(rateRange, rateInp);
  initSlider(emiRange, emiInp);

  $(".eligibility-calc .calc-apply-online").on("click", function (e) {
    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");
    var formName = $(this)
      .parents(".eligibility-calc")
      .find("[name=calFormName]")
      .val()
      .trim()
      .replace(/ /g, "_")
      .toLowerCase();
    var formId = $(this)
      .parents(".eligibility-calc")
      .find("[name=calFormId]")
      .val()
      .trim()
      .replace(/ /g, "_")
      .toLowerCase();

    let eventObjData = {
      linkInfo: {
        linkName: linkName,
        linkType: linkType,
        linkPosition: pageCategory + ":" + "home_loan_eligibility_calculator",
        linkhref: linkHref,
      },
      userInfo: {
        monthlyIncome: eligiResultDataLayer.monthlyIncome,
        loanTenure: eligiResultDataLayer.loanTenure,
        interestRate: eligiResultDataLayer.interestRate,
        existingEmi: eligiResultDataLayer.existingEmi,
        loanEligibility: eligiResultDataLayer.loanEligibility,
        emi: eligiResultDataLayer.emi,
      },
    };

    pushData(
      "click",
      pageName,
      pageCategory,
      pageSubCategory,
      languageSelect,
      eventObjData
    );

    if ($(this).attr("href") == undefined || $(this).attr("href") == "") {
      eventObjData = {
        userInfo: eventObjData.userInfo,
        formInfo: {
          formName: formName,
          formId: formId,
        },
      };

      localStorage.setItem(
        "formInfo",
        JSON.stringify(eventObjData["formInfo"])
      );
      setTimeout(() => {
        pushData(
          "formload",
          pageName + ":" + formName,
          formName,
          pageName + ":" + formName,
          languageSelect,
          eventObjData
        );
      }, 1000);
    }
  });
});

$(".eligibility-calc .calc-contact-you").on("click", function (e) {
  let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(this).attr("href");

  let eventObjData = {
    linkInfo: {
      linkName: linkName,
      linkType: linkType,
      linkPosition: pageCategory + ":" + "home_loan_eligibility_calculator",
      linkhref: linkHref,
    },
    userInfo: {
      monthlyIncome: eligiResultDataLayer.monthlyIncome,
      loanTenure: eligiResultDataLayer.loanTenure,
      interestRate: eligiResultDataLayer.interestRate,
      existingEmi: eligiResultDataLayer.existingEmi,
      loanEligibility: eligiResultDataLayer.loanEligibility,
      emi: eligiResultDataLayer.emi,
    },
  };

  pushData(
    "click",
    pageName,
    pageCategory,
    pageSubCategory,
    languageSelect,
    eventObjData
  );
});

$(".calculator-sub-text .cmp-text a").on("click", function (e) {
  let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(this).attr("href");

  let eventObjData = {
    linkInfo: {
      linkName: linkName,
      linkType: linkType,
      linkPosition: pageCategory + ":" + "home_loan_eligibility_calculator",
      linkhref: linkHref,
    },
    userInfo: {
      monthlyIncome: eligiResultDataLayer.monthlyIncome,
      loanTenure: eligiResultDataLayer.loanTenure,
      interestRate: eligiResultDataLayer.interestRate,
      existingEmi: eligiResultDataLayer.existingEmi,
      loanEligibility: eligiResultDataLayer.loanEligibility,
      emi: eligiResultDataLayer.emi,
    },
  };

  pushData(
    "click",
    pageName,
    pageCategory,
    pageSubCategory,
    languageSelect,
    eventObjData
  );
});
