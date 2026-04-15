export function getBannerProduct(rootPathParam) {
    return new Promise(function (resolve, reject) {
        if (jsHelper.isDef(dataMapping.bannerProductDetails) && !jsHelper.isEmpObj(dataMapping.bannerProductDetails)) {
            resolve(dataMapping.bannerProductDetails);
        } else {
          dataMapping.getBannerProductDetails(apiConfig.BANNER_PRODUCT,rootPathParam).then(function (data) {
            dataMapping.bannerProductDetails = data;
                resolve(dataMapping.bannerProductDetails);
            }).catch(function (error) {
                reject(error);
            });
        }
    });
}

export function getBannerService(rootPathParam) {
    return new Promise(function (resolve, reject) {
        if (jsHelper.isDef(dataMapping.bannerServiceDetails) && !jsHelper.isEmpObj(dataMapping.bannerServiceDetails)) {
            resolve(dataMapping.bannerServiceDetails);
        } else {
          dataMapping.getBannerServiceDetails(apiConfig.BANNER_SERVICE,rootPathParam).then(function (data) {
            dataMapping.bannerServiceDetails = data;
                resolve(dataMapping.bannerServiceDetails);
            }).catch(function (error) {
                reject(error);
            });
        }
    });
}
