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
    var BLOG_SERVICE_CATEGORY = "BLOG_SERVICE_CATEGORY"; 
    var BLOG_SERVICE_SUBCATEGORY = "BLOG_SERVICE_SUBCATEGORY";
    var DYNAMIC_FAQ = "DYNAMIC_FAQ";
    var DYNAMIC_FAQ_CATEGORY = "DYNAMIC_FAQ_CATEGORY";
    var PDF_SERVICE = "PDF_SERVICE";
    var BRANCH_LOCATOR = "BRANCH_LOCATOR";
    var BRANCH_LOCATOR_BY_STATE = "BRANCH_LOCATOR_BY_STATE";
    var BRANCH_LOCATOR_BY_STATECITY = "BRANCH_LOCATOR_BY_STATECITY";
    var STATE_CITY = "STATE_CITY";


    /**
     * API Constants 
     */
    var apiConstants = {};
    apiConstants[CARD_API] = CARD_API;
    apiConstants[BANNER_PRODUCT] = BANNER_PRODUCT;
    apiConstants[BANNER_SERVICE] = BANNER_SERVICE;
    apiConstants[BLOG_SERVICE] = BLOG_SERVICE;
    apiConstants[BLOG_SERVICE_CATEGORY] = BLOG_SERVICE_CATEGORY;
    apiConstants[BLOG_SERVICE_SUBCATEGORY] = BLOG_SERVICE_SUBCATEGORY;
    apiConstants[DYNAMIC_FAQ] = DYNAMIC_FAQ;
    apiConstants[DYNAMIC_FAQ_CATEGORY] = DYNAMIC_FAQ_CATEGORY;
    apiConstants[PDF_SERVICE] = PDF_SERVICE;
    apiConstants[BRANCH_LOCATOR] = BRANCH_LOCATOR;
    apiConstants[BRANCH_LOCATOR_BY_STATE] = BRANCH_LOCATOR_BY_STATE;
    apiConstants[BRANCH_LOCATOR_BY_STATECITY] = BRANCH_LOCATOR_BY_STATECITY;
    apiConstants[STATE_CITY] = STATE_CITY;

    /**
     * API Selectors
     */
    var apiSelectors = {};
    apiSelectors[CARD_API] = "card_api";
    apiSelectors[BANNER_PRODUCT] = "banner_product";
    apiSelectors[BANNER_SERVICE] = "BANNER_SERVICE";
    apiSelectors[BLOG_SERVICE] = "BLOG_SERVICE";
    apiSelectors[BLOG_SERVICE_CATEGORY] = "BLOG_SERVICE_CATEGORY";
    apiSelectors[BLOG_SERVICE_SUBCATEGORY] = "BLOG_SERVICE_SUBCATEGORY";
    apiSelectors[DYNAMIC_FAQ_CATEGORY] = "DYNAMIC_FAQ_CATEGORY";
    apiSelectors[PDF_SERVICE] = "PDF_SERVICE";
    apiSelectors[BRANCH_LOCATOR] = "BRANCH_LOCATOR";
    apiSelectors[BRANCH_LOCATOR_BY_STATE] = "BRANCH_LOCATOR_BY_STATE";
    apiSelectors[BRANCH_LOCATOR_BY_STATECITY] = "BRANCH_LOCATOR_BY_STATECITY";
    apiSelectors[STATE_CITY] = "STATE_CITY";

    /**
     * API Endpoints
    */
    var apiEndpoints = {};
    apiEndpoints[CARD_API] = "/content/hdfcbankpws/api/products";
    apiEndpoints[BANNER_PRODUCT] = "/content/hdfcbankpws/api/bannerproduct";
    apiEndpoints[BANNER_SERVICE] = "/content/hdfcbankpws/api/bannerservice";
    apiEndpoints[BLOG_SERVICE] = "/graphql/execute.json/hdfcbankpws/getAllBlog";
    apiEndpoints[BLOG_SERVICE_CATEGORY] = "/graphql/execute.json/hdfcbankpws/getBlogByCategory";
    apiEndpoints[BLOG_SERVICE_SUBCATEGORY] = "/graphql/execute.json/hdfcbankpws/getBlogBySubCategory";
    apiEndpoints[DYNAMIC_FAQ] = "/content/hdfcbankpws/api/dynamicfaq";
    apiEndpoints[DYNAMIC_FAQ_CATEGORY] = "/content/hdfcbankpws/api/categoryfaq";
    apiEndpoints[PDF_SERVICE] = "/content/hdfcbankpws/api/pdfreport";
    apiEndpoints[BRANCH_LOCATOR] = "/graphql/execute.json/hdfcbankpws/getAllLocators";
    apiEndpoints[BRANCH_LOCATOR_BY_STATE] = "/graphql/execute.json/hdfcbankpws/getLocatorDetailsByState";
    apiEndpoints[BRANCH_LOCATOR_BY_STATECITY] = "/content/hdfcbankpws/api/branchlocator";
    apiEndpoints[STATE_CITY] = "/content/hdfcbankpws/api/city.json/content-fragments/branch-locator";


    var apiRoot = {};
    apiRoot[CARD_API] = "";
    apiRoot[BANNER_PRODUCT] = "";
    apiRoot[BANNER_SERVICE] = "";
    apiRoot[DYNAMIC_FAQ] = "";
    apiRoot[DYNAMIC_FAQ_CATEGORY] = "";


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