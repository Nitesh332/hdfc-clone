import { callCardSuggestorApi } from "../../compare-product-common/js/api";

export function getFilterdDataByPrimaryAndSecondaryCategory(primaryOption,SecondaryOption){
    return new Promise(function(resolve,reject){
        callCardSuggestorApi(uniqueCardObj.rootPathParam).then(function(){
            var segregatedData = [];
            dataMapping.cardDetails.forEach(function (eachCard) {
                if (eachCard.primaryCardCategory.includes(primaryOption) && eachCard.secondaryCardCategory.includes(SecondaryOption)) {
                    if (!segregatedData[primaryOption]) {
                        segregatedData[primaryOption] = [];
                    }
                    segregatedData[primaryOption].push(eachCard)
                }
            })
            resolve(segregatedData);
        }).catch(function(e){
            console.log(e);
        })
    })
}