/*******************************************API Config Module - Start******************************************************/
(function (_global) {
    var _apiConfig = (function (jsHelper) {
        if (exceptionUtility) {
            exceptionUtility.dependencyCheck([jsHelper], "API Config");
        }
        /**
         * API Constant Values
         */

        var DEMO = "DEMO";

        var DOWNLOAD_APP = "DOWNLOAD_APP";

        var SEARCH = "SEARCH";

        var RELATIONS = "RELATIONS";
        var LMSAPIDATA = "LMSAPIDATA";
        var BLOGSAPI = "BLOGSAPI";
        var COUNTRIESDATAAPI = "COUNTRIESDATAAPI";
        var CITYDATAAPI = "CITYDATAAPI";
        var LEAD = "LEAD"
        var ADMINPORTAL = "ADMINPORTAL"
        var LEADAPITARGET = "LEADAPITARGET";
        var DEVELOPERPORTALCITYDATAAPI = "DEVELOPERPORTALCITYDATAAPI";
        /**
         * API Constants 
         */

        var apiConstants = {};
        apiConstants[DEMO] = DEMO;
        apiConstants[SEARCH] = SEARCH;
        apiConstants[RELATIONS] = RELATIONS;
        apiConstants[LMSAPIDATA] = LMSAPIDATA;
        apiConstants[BLOGSAPI] = BLOGSAPI;
        apiConstants[COUNTRIESDATAAPI] = COUNTRIESDATAAPI;
        apiConstants[CITYDATAAPI] = CITYDATAAPI;
        apiConstants[LEAD] = LEAD;
        apiConstants[ADMINPORTAL] = ADMINPORTAL;
        apiConstants[LEADAPITARGET] = LEADAPITARGET;
        apiConstants[DEVELOPERPORTALCITYDATAAPI] = DEVELOPERPORTALCITYDATAAPI;
        /**
         * API Selectors
         */

        var apiSelectors = {};
        apiSelectors[DEMO] = "demo";
        apiSelectors[DOWNLOAD_APP] = "DownloadAppSmsServlet";
        apiSelectors[SEARCH] = "searchapi";
        apiSelectors[RELATIONS] = "investorRelations";
        apiSelectors[LMSAPIDATA] = "lmsapidata";
        apiSelectors[BLOGSAPI] = "blogsapi";
        apiSelectors[COUNTRIESDATAAPI] = "countriesDataApi";
        apiSelectors[CITYDATAAPI] = "cityDataApi";
        apiSelectors[LEAD] = "lead";
        apiSelectors[ADMINPORTAL] = "adminportal";
        apiSelectors[LEADAPITARGET] = "leadApiTarget";
        apiSelectors[DEVELOPERPORTALCITYDATAAPI] = "graphql/execute.json/housingdevelopmentfinancecorp/cityMaster";



        /**
         * API Config Object to expose
         */


        var apiConfig = {};
        Object.keys(apiConstants).forEach(function (eachApiConstant) {
            apiConfig[eachApiConstant] = jsHelper.freezeObj({
                "name": apiConstants[eachApiConstant],
                "selector": apiSelectors[eachApiConstant],
            });
        });
        return jsHelper.freezeObj(apiConfig);
    })(window.jsHelper);
    window.jsHelper.defineReadOnlyObjProp(window, 'apiConfig', _apiConfig);
})(window || this || {});
