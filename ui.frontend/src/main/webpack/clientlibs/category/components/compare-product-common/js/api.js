import { addCardToPopUp } from "../../comparePopUp/js/biz";

export function callCardSuggestorApi(rootPathParam) {
    return new Promise(function (resolve, reject) {
        if (jsHelper.isDef(dataMapping.cardDetails) && !jsHelper.isEmpObj(dataMapping.cardDetails)) {
            resolve(dataMapping.cardDetails);
        } else {
            dataMapping.getCardDetails(apiConfig.CARD_API,rootPathParam).then(function (data) {
                dataMapping.cardDetails = data;
                updateDataMapping();
                addCardToPopUp();
                resolve(dataMapping.cardDetails);
            }).catch(function (error) {
                reject(error);
            })
        }
    })
}