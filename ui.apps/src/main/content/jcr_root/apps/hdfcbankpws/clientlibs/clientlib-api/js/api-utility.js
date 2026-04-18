/*******************************************API Utility Module - Start******************************************************/
(function (_global) {
    var _apiUtility = (function fnApiUtility(jsHelper, appConfig, apiConfig, ajaxUtility) {
        if (exceptionUtility) {
            exceptionUtility.dependencyCheck([jsHelper, appConfig, apiConfig, ajaxUtility], "API Utility");
        }
        var apiUtilityObj = {};
        var call = function callApi(eachApiConfig, data) {
            return new Promise(function (resolve, reject) {
                var apiUrl = appConfig.apiRoot + "." + eachApiConfig.selector + appConfig.apiExtension;
                ajaxUtility
                    .postJson(apiUrl, data)
                    .then(function (responseText) {
                        resolve(responseText);
                    }).catch(function (error) {
                        reject(error);
                    });
            });
        }
        var getcall = function callApi(eachApiConfig, data) {
            return new Promise(function (resolve, reject) {
                var apiUrl =
                    (eachApiConfig.root != undefined ? eachApiConfig.root : appConfig.apiRoot) + eachApiConfig.endpoint + appConfig.apiExtension;
                ajaxUtility
                    .getJson(apiUrl, data)
                    .then(function (responseText) {
                        resolve(responseText);
                    })
                    .catch(function (error) {
                        reject(error);
                    });
            });
        };

        /***********GET CARD API**********/
        var CardGetApi = function (rootPath,rootPathParam) {
            var apiData = {};
            apiData.name = apiConfig.CARD_API.name;
            apiData.selector = apiConfig.CARD_API.selector;
            apiData.endpoint = apiConfig.CARD_API.endpoint + '.json' + '?' + 'rootPath=' + rootPathParam;
            return new Promise(function (resolve, reject) {
                getcall(apiData,{}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.CardGetApi = CardGetApi;
        /***********GET CARD API**********/
        
        /***********GET BANNER WIDGET PRODUCT API**********/
        var getBannerProduct = function (rootPath,rootPathParam) {
            var apiData = {};
            apiData.name = apiConfig.BANNER_PRODUCT.name;
            apiData.selector = apiConfig.BANNER_PRODUCT.selector;
            apiData.endpoint = apiConfig.BANNER_PRODUCT.endpoint + '.json' + '?' + 'rootPath=' + rootPathParam;
            return new Promise(function (resolve, reject) {
                getcall(apiData,{}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getBannerProduct = getBannerProduct;
        /***********GET BANNER WIDGET PRODUCT API**********/
        
        /***********GET BANNER WIDGET SERVICE API**********/
        var getBannerService = function (rootPath,rootPathParam) {
            var apiData = {};
            apiData.name = apiConfig.BANNER_SERVICE.name;
            apiData.selector = apiConfig.BANNER_SERVICE.selector;
            apiData.endpoint = apiConfig.BANNER_SERVICE.endpoint + '.json' + '?' + 'rootPath=' + rootPathParam;
            return new Promise(function (resolve, reject) {
                getcall(apiData,{}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getBannerService = getBannerService;
        /***********GET BANNER WIDGET SERVICE API**********/

        /***********GET BLOG SERVICE API**********/
        var getBlogService = function () {
            var apiData = {};
            apiData.name = apiConfig.BANNER_SERVICE.name;
            apiData.selector = apiConfig.BLOG_SERVICE.selector;
            apiData.endpoint = apiConfig.BLOG_SERVICE.endpoint;
            return new Promise(function (resolve, reject) {
                getcall(apiData,{}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getBlogService = getBlogService;
        /***********GET BLOG SERVICE API**********/


        return jsHelper.freezeObj(apiUtilityObj);
    })(_global.jsHelper, _global.appConfig, _global.apiConfig, _global.ajaxUtility);
    _global.jsHelper.defineReadOnlyObjProp(_global, 'apiUtility', _apiUtility);
})(this);
/*******************************************API Utility Module - End******************************************************/