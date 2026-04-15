import { callCardSuggestorApi } from "../../compare-product-common/js/api";

export function getFilterdDataByPrimaryAndSecondaryCategory(primaryOption) {
    return new Promise(function (resolve, reject) {
        callCardSuggestorApi(uniqueCardObj.rootPathParam).then(function () {
            var segregatedData = [];
            dataMapping.cardDetails.forEach(function (eachCard) {
                if (Array.isArray(eachCard?.benefitList)) {
                    const filterData = eachCard.benefitList.some(item => primaryOption.includes(item));
                    if (filterData) {
                        if (!segregatedData[primaryOption]) {
                            segregatedData[primaryOption] = [];
                        }
                        segregatedData[primaryOption].push(eachCard);
                    }
                }
            })
            resolve(segregatedData);
        }).catch(function (e) {
            console.log(e);
        })
    })
}