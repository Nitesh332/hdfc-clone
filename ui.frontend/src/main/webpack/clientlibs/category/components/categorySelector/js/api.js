import { callCardSuggestorApi } from "../../compare-product-common/js/api";

export function getCardSuggestionData(inputs) {
    return new Promise(function(resolve,reject){
      callCardSuggestorApi(categorySelector.rootPathParam).then(function (data) {
        dataMapping.suggestedCard = [];
        dataMapping.cardDetails.forEach(function (eachCard) {
          if (Number(eachCard.annualIncome) >= inputs.annualIncome && eachCard.occupation == inputs.occupationType && Number(eachCard.upiSpend) >= inputs.upiSpend) {
            eachCard.primaryCardCategory.forEach(function (eachCat) {
              if (eachCat == inputs.cardPrivilege) {
                dataMapping.suggestedCard.push(eachCard);
                updateDataMapping();
              }
            })
          }
        })
        resolve(dataMapping.suggestedCard);
      }).catch(function (err) {
        console.log("Err :  ", err);
        reject();
      })
    })
  }