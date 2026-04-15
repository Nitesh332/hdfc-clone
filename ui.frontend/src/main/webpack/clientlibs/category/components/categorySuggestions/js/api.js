import { callCardSuggestorApi } from "../../compare-product-common/js/api";

export function getCardSuggestionData(inputs) {
  return new Promise(function (resolve, reject) {
    callCardSuggestorApi(categorySelector.rootPathParam).then(function (data) {
      dataMapping.suggestedCard = [];
      dataMapping.cardDetails.forEach(function (eachCard) {
        let occupationAndIncomeMatch = false;

        if (Array.isArray(eachCard.occupation) && inputs.occupationType !== undefined) {
          const matchedIndex = eachCard.occupation.findIndex(cardOccupation => cardOccupation === inputs.occupationType);
          
          if (matchedIndex !== -1 && Array.isArray(eachCard.annualIncome) && eachCard.annualIncome.length > matchedIndex) {
            if (inputs.annualIncome === undefined || Number(eachCard.annualIncome[matchedIndex]) <= inputs.annualIncome) {
              occupationAndIncomeMatch = true;
            }
          }
        } else {
          if ((inputs.annualIncome === undefined || Number(eachCard.annualIncome) <= inputs.annualIncome) && (inputs.occupationType === undefined || eachCard.occupation == inputs.occupationType)) {
            occupationAndIncomeMatch = true;
          }
        }

        if (
          occupationAndIncomeMatch &&
          (inputs.upiSpend === undefined || Number(eachCard.upiSpend) >= inputs.upiSpend) &&
          (inputs.cardPrivilege === undefined || inputs.cardPrivilege.some(privilege => eachCard.primaryCardCategory.includes(privilege)))
        ) {
          dataMapping.suggestedCard.push(eachCard);
          updateDataMapping();
        }
      });
      resolve(dataMapping.suggestedCard);
    }).catch(function (err) {
      console.log("Err :  ", err);
      reject();
    });
  });
}