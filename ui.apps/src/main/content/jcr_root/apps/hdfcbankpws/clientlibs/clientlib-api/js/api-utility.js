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
        var CardGetApi = function (rootPath, rootPathParam) {
            var apiData = {};
            apiData.name = apiConfig.CARD_API.name;
            apiData.selector = apiConfig.CARD_API.selector;
            apiData.endpoint = apiConfig.CARD_API.endpoint + '.json' + rootPathParam;
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.CardGetApi = CardGetApi;
        /***********GET CARD API**********/

        /***********GET BANNER WIDGET PRODUCT API**********/
        var getBannerProduct = function (rootPath, rootPathParam) {
            var apiData = {};
            apiData.name = apiConfig.BANNER_PRODUCT.name;
            apiData.selector = apiConfig.BANNER_PRODUCT.selector;
            apiData.endpoint = apiConfig.BANNER_PRODUCT.endpoint + '.json' + rootPathParam;
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getBannerProduct = getBannerProduct;
        /***********GET BANNER WIDGET PRODUCT API**********/

        /***********GET BANNER WIDGET SERVICE API**********/
        var getBannerService = function (rootPath, rootPathParam) {
            var apiData = {};
            apiData.name = apiConfig.BANNER_SERVICE.name;
            apiData.selector = apiConfig.BANNER_SERVICE.selector;
            apiData.endpoint = apiConfig.BANNER_SERVICE.endpoint + '.json' + rootPathParam;
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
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
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getBlogService = getBlogService;
        
        /***********GET BLOG SERVICE API**********/

        /***********GET BLOG BY CATEGORY SERVICE API**********/
        var getBlogServiceByCategory = function (category) {
            var apiData = {};
            apiData.name = apiConfig.BANNER_SERVICE.name;
            apiData.selector = apiConfig.BLOG_SERVICE_CATEGORY.selector;
            apiData.endpoint = apiConfig.BLOG_SERVICE_CATEGORY.endpoint + ";category=" + category + ";";
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getBlogServiceByCategory = getBlogServiceByCategory;
        /***********GET BLOG BY CATEGORY SERVICE API**********/

        /***********GET BLOG BY SUB CATEGORY SERVICE API**********/
        var getBlogServiceBySubCategory = function (category, subCategory) {
            var apiData = {};
            apiData.name = apiConfig.BANNER_SERVICE.name;
            apiData.selector = apiConfig.BLOG_SERVICE_SUBCATEGORY.selector;
            apiData.endpoint = apiConfig.BLOG_SERVICE_SUBCATEGORY.endpoint + ";category=" + category + ";subCategory=" + subCategory + ";";
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getBlogServiceBySubCategory = getBlogServiceBySubCategory;
        /***********GET BLOG BY SUB CATEGORY SERVICE API**********/        

        /***********GET BRANCH LOCATOR SERVICE API**********/
        var getBranchLocatorService = function () {
            var apiData = {};
            apiData.name = apiConfig.BANNER_SERVICE.name;
            apiData.selector = apiConfig.BRANCH_LOCATOR.selector;
            apiData.endpoint = apiConfig.BRANCH_LOCATOR.endpoint;
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getBranchLocatorService = getBranchLocatorService;
        /***********GET BRANCH LOCATOR SERVICE API**********/

         var getStateCityService = function () {
            var apiData = {};
            apiData.name = apiConfig.BANNER_SERVICE.name;
            apiData.selector = apiConfig.STATE_CITY.selector;
            apiData.endpoint = apiConfig.STATE_CITY.endpoint;
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getStateCityService = getStateCityService;

           /***********GET BRANCH LOCATOR SERVICE API**********/
        var getBranchLocatorServiceByState = function (geographicalState) {
            var apiData = {};
            apiData.name = apiConfig.BANNER_SERVICE.name;
            apiData.selector = apiConfig.BRANCH_LOCATOR_BY_STATE.selector;
            apiData.endpoint = apiConfig.BRANCH_LOCATOR_BY_STATE.endpoint + ";geographicalState=" + geographicalState + ";";
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getBranchLocatorServiceByState = getBranchLocatorServiceByState;
        
        //GET DATA BY PINCODE QUERY
        var getBranchLocatorServiceByPincode = function (pincode) {
            var apiData = {};
            apiData.name = apiConfig.BANNER_SERVICE.name;
            apiData.selector = apiConfig.BRANCH_LOCATOR_BY_STATECITY.selector;
            apiData.endpoint = apiConfig.BRANCH_LOCATOR_BY_STATECITY.endpoint + ".pincode." + pincode + ".json";
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getBranchLocatorServiceByPincode = getBranchLocatorServiceByPincode;
        
        
        //GET DATA BY CITY QUERY
        var getBranchLocatorServiceByCityQuery = function (city) {
            var apiData = {};
            apiData.name = apiConfig.BANNER_SERVICE.name;
            apiData.selector = apiConfig.BRANCH_LOCATOR_BY_STATECITY.selector;
            apiData.endpoint = apiConfig.BRANCH_LOCATOR_BY_STATECITY.endpoint + ".city." + city + ".json";
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getBranchLocatorServiceByCityQuery = getBranchLocatorServiceByCityQuery;



         var getBranchLocatorServiceByStateCity = function (geographicalState,city) {
            var apiData = {};
            apiData.name = apiConfig.BANNER_SERVICE.name;
            apiData.selector = apiConfig.BRANCH_LOCATOR_BY_STATECITY.selector;
            apiData.endpoint = apiConfig.BRANCH_LOCATOR_BY_STATECITY.endpoint + "." + geographicalState + "." + city + ".json";
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getBranchLocatorServiceByStateCity = getBranchLocatorServiceByStateCity;



        /***********GET BRANCH LOCATOR SERVICE API**********/



        /***********GET DYNAMIC FAQ API**********/
        var getDynamicFaq = function (rootPath, rootPathParam, category, subCategory) {
            var apiData = {};
            apiData.name = apiConfig.DYNAMIC_FAQ.name;
            apiData.endpoint = apiConfig.DYNAMIC_FAQ.endpoint + '.' + category + '.' + subCategory + '.json' + rootPathParam;
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getDynamicFaq = getDynamicFaq;
        /***********GET DYNAMIC FAQ API**********/

        /***********GET DYNAMIC FAQ CATEGORY API**********/
        var getDynamicFaqCategory = function (rootPath, rootPathParam) {
            var apiData = {};
            apiData.name = apiConfig.DYNAMIC_FAQ_CATEGORY.name;
            apiData.endpoint = apiConfig.DYNAMIC_FAQ_CATEGORY.endpoint + '.json' + rootPathParam;
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getDynamicFaqCategory = getDynamicFaqCategory;
        /***********GET DYNAMIC FAQ CATEGORY API**********/

        /***********GET PDF SERVICE API**********/
        var getPdfService = function (rootPathParam, filterObj) {
            var apiData = {};
            apiData.name = apiConfig.PDF_SERVICE.name;
            apiData.selector = apiConfig.PDF_SERVICE.selector;
            if (typeof (filterObj) === 'object') {
                apiData.endpoint = apiConfig.PDF_SERVICE.endpoint + '.json' + rootPathParam + "/" + (filterObj[0] != null ? filterObj[0] + "/" : '') + (filterObj[1] != null ? filterObj[1] + "/" : '') + (filterObj[2] != null ? filterObj[2] : '');
            } else if (filterObj) {
                apiData.endpoint = apiConfig.PDF_SERVICE.endpoint + '.json' + rootPathParam + "/" + (filterObj != null ? filterObj : '');
            } else {
                apiData.endpoint = apiConfig.PDF_SERVICE.endpoint + '.json' + rootPathParam;
            }
            return new Promise(function (resolve, reject) {
                getcall(apiData, {}).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getPdfService = getPdfService;
        /***********GET PDF SERVICE API**********/


        return jsHelper.freezeObj(apiUtilityObj);
    })(_global.jsHelper, _global.appConfig, _global.apiConfig, _global.ajaxUtility);
    _global.jsHelper.defineReadOnlyObjProp(_global, 'apiUtility', _apiUtility);
})(this);
/*******************************************API Utility Module - End******************************************************/