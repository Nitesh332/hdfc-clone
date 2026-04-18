/*******************************************App Config - Start******************************************************/

(function (_global) {
  var _appConfig = (function (jsHelper) {
    if (exceptionUtility) {
      exceptionUtility.dependencyCheck([jsHelper], "App Config");
    }

    var appName = "housingdevelopmentfinancecorp";
    var contentRoot = "/content/" + appName;
    var apiRoot = contentRoot + "/api";
    var apiExtension = ".json";
    return jsHelper.freezeObj({
      appName: appName,
      contentRoot: contentRoot,
      apiRoot: apiRoot,
      apiExtension: apiExtension
    });
  })(_global.jsHelper);

  _global.jsHelper.defineReadOnlyObjProp(_global, 'appConfig', _appConfig);
})(window || this || {});

/*******************************************App Config - Start******************************************************/