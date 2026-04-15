export function getFaqData(rootPathParam , category , subCategory) {
    return new Promise(function (resolve, reject) {
        if (jsHelper.isDef(dataMapping.dynamicFaq) && !jsHelper.isEmpObj(dataMapping.dynamicFaq)) {
            resolve(dataMapping.dynamicFaq);
        } else {
          dataMapping.getDynamicFaqData(apiConfig.DYNAMIC_FAQ,rootPathParam , category , subCategory).then(function (data) {
            dataMapping.dynamicFaq = data;
                resolve(dataMapping.dynamicFaq);
            }).catch(function (error) {
                reject(error);
            });
        }
    });
}

export function getFaqDataCategory(rootPathParam) {
    return new Promise(function (resolve, reject) {
        if (jsHelper.isDef(dataMapping.dynamicFaqCategory) && !jsHelper.isEmpObj(dataMapping.dynamicFaqCategory)) {
            resolve(dataMapping.dynamicFaqCategory);
        } else {
          dataMapping.getDynamicFaqDataCategory(apiConfig.DYNAMIC_FAQ_CATEGORY,rootPathParam).then(function (data) {
            dataMapping.dynamicFaqCategory = data;
                resolve(dataMapping.dynamicFaqCategory);
            }).catch(function (error) {
                reject(error);
            });
        }
    });
}
