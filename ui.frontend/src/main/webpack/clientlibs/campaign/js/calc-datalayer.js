
import { pushData } from '../../adobeDatalayer/js/pushData';

export function calculatorDataLayer(userObj, inpType, type, pageName, pageCategory, pageSubCategory, languageSelect, calculatorType) {
  var dataLabel;
  dataLabel = $(inpType).closest('.calculator-inp-wrap').find('.calculator-inp-label').text()

  // Data Layer
  let eventObjData = {
    "linkInfo": {
      "linkName": 'changed_' + dataLabel.trim().replace(/\(|\)/g, '').replace(/ /g, '_').toLowerCase(),
      "linkPosition": calculatorType,
      "linkType": "slider",
      "linkhref": ''
    },
    "userInfo": userObj,
  };

  pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
  localStorage.setItem('userobjcalculator', JSON.stringify(userObj))
  localStorage.setItem('calculatorType', JSON.stringify(calculatorType));
}