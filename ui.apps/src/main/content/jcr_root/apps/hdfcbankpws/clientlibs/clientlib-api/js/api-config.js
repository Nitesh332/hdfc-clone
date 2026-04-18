/*******************************************API Config Module - Start******************************************************/
(function (_global) {
  var _apiConfig = (function (jsHelper) {
    if (exceptionUtility) {
      exceptionUtility.dependencyCheck([jsHelper], "API Config");
    }
    /**
     * API Constant Values
     */
    var CARD_API = "CARD_API";
    var BANNER_PRODUCT = "BANNER_PRODUCT";
    var BANNER_SERVICE = "BANNER_SERVICE";
    var BLOG_SERVICE = "BLOG_SERVICE";

    /**
     * API Constants 
     */
    var apiConstants = {};
    apiConstants[CARD_API] = CARD_API;
    apiConstants[BANNER_PRODUCT] = BANNER_PRODUCT;
    apiConstants[BANNER_SERVICE] = BANNER_SERVICE;
    apiConstants[BLOG_SERVICE] = BLOG_SERVICE;

    /**
     * API Selectors
     */
    var apiSelectors = {};
    apiSelectors[CARD_API] = "card_api";
    apiSelectors[BANNER_PRODUCT] = "banner_product";
    apiSelectors[BANNER_SERVICE] = "BANNER_SERVICE";
    apiSelectors[BLOG_SERVICE] = "BLOG_SERVICE";

    /**
     * API Endpoints
    */
    var apiEndpoints = {};
    apiEndpoints[CARD_API] = "/content/hdfcbankpws/api/products";
    apiEndpoints[BANNER_PRODUCT] = "/content/hdfcbankpws/api/bannerproduct";
    apiEndpoints[BANNER_SERVICE] = "/content/hdfcbankpws/api/bannerservice";
    apiEndpoints[BLOG_SERVICE] = "/graphql/execute.json/hdfcbankpws/getAllBlog";


    var apiRoot = {};
    apiRoot[CARD_API] = "";
    apiRoot[BANNER_PRODUCT] = "";
    apiRoot[BANNER_SERVICE] = "";


    /**
     * API Config Object to expose
     */
    var apiConfig = {};
    Object.keys(apiConstants).forEach(function (eachApiConstant) {
      apiConfig[eachApiConstant] = jsHelper.freezeObj({
        "name": apiConstants[eachApiConstant],
        "selector": apiSelectors[eachApiConstant],
        "endpoint": apiEndpoints[eachApiConstant],
        "root": apiRoot[eachApiConstant]
      });
    });
    return jsHelper.freezeObj(apiConfig);
  })(_global.jsHelper);
  _global.jsHelper.defineReadOnlyObjProp(_global, 'apiConfig', _apiConfig);
})(this);