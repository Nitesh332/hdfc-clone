
import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

export function calculatorDataLayer(userObj, inpType, type, pageName, pageCategory, pageSubCategory, languageSelect, calculatorType) {
  var dataLabel;
    dataLabel = $(inpType).closest('.calculator-inp-wrap').find('.calculator-inp-label').text()

  // Data Layer
  let eventObjData = {
    "linkInfo": {
      "linkName": 'changed_' + dataLabel.trim().replace(/\(|\)/g, '').replace(/ /g, '_').toLowerCase(),
      "linkPosition": pageCategory + ':' + pageSubCategory,
      "linkType": "slider",
      "linkhref": ""
    },
    "userInfo": userObj,
  };

  if (calculatorType == 'afforability_calculator' || calculatorType == 'home_loan_eligibility_calculator' || calculatorType == 'home_loan_emi_calculator' || calculatorType == 'refinance_calculator') {
    eventObjData.linkInfo.linkPosition = pageCategory + ":" + calculatorType
  }

  if (inpType == 'range' && inpType.$element.closest('.panel-active').attr('id') == 'refinance-calculator') {
    calculatorType = inpType.$element.closest('.panel-active').attr('id').replaceAll('-', '_').toLowerCase();
    eventObjData.linkInfo.linkPosition = pageCategory + ":" + calculatorType
  }
  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
}

export function emiStickyCard(eachEl) {
  let linkName = $(eachEl).text().trim().replace(/ /g, "_").toLowerCase();
  let linkType = "link";
  let linkHref = $(eachEl).attr("href");

  var eventObjData = {
    "linkInfo": {
      "linkName": linkName,
      "linkType": linkType,
      "linkPosition": "floating_emi_card",
      "linkhref": linkHref ? linkHref : ''
    }
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

  var eachElText = eachEl.innerText.toLowerCase();
  if (eachElText.includes('call')) {
    var formName = $(eachEl).parents('.emi-starting-card-teaser').siblings('.hidden').find('#for-datalayer-formname').val().trim().replace(/ /g, "_").toLowerCase();
    var formId = $(eachEl).parents('.emi-starting-card-teaser').siblings('.hidden').find('#for-datalayer-formid').val().trim().replace(/ /g, "-").toLowerCase();

    eventObjData = {
      "userInfo": eventObjData.userInfo,
      "formInfo": {
        "formName": formName,
        "formId": formId
      }
    };

    localStorage.setItem('formInfo', JSON.stringify(eventObjData['formInfo']))
    setTimeout(() => {
    pushData("formload", pageName + ":" + formName, formName, pageSubCategory + ":" + formName, languageSelect, eventObjData);
    },1000)
  }
}