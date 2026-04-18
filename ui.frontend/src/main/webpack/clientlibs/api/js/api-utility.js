/*******************************************API Utility Module - Start******************************************************/
(function (_global) {
    var _apiUtility = (function fnApiUtility(jsHelper, appConfig, apiConfig, ajaxUtility) {
        if (exceptionUtility) {
            exceptionUtility.dependencyCheck([jsHelper, appConfig, apiConfig, ajaxUtility], "API Utility");
        }
        var apiUtilityObj = {};
        var call = function callApi(eachApiConfig, data, selector, isEncrypt) {
            selector = selector ? "." + selector : "";
            return new Promise(function (resolve, reject) {
                var apiUrl = appConfig.apiRoot + "/" + eachApiConfig.selector + selector + appConfig.apiExtension;
                ajaxUtility
                    .postJson(apiUrl, data, isEncrypt)
                    .then(function (responseText) {
                        resolve(responseText);
                    }).catch(function (error) {
                        reject(error);
                    });

          });
      }
  

        var callTarget = function callApi(eachApiConfig, data, selector, isEncrypt) {
            selector = selector ? "." + selector : "";
            return new Promise(function (resolve, reject) {
                var apiUrl = appConfig.apiRoot + "/" + eachApiConfig.selector + selector + appConfig.apiExtension;
                ajaxUtility
                    .postJson(apiUrl, data, isEncrypt)
                    .then(function (responseText) {
                        resolve(responseText);
                    }).catch(function (error) {
                        reject(error);
                    });
        
            });
        }    

        var getcall = function callApi(eachApiConfig, data, selector) {
            selector = selector ? "." + selector : "";
            return new Promise(function (resolve, reject) {
                var apiUrl = appConfig.apiRoot + "/" + eachApiConfig.selector + selector + appConfig.apiExtension;
                ajaxUtility
                    .getJson(apiUrl, data)
                    .then(function (responseText) {
                        resolve(responseText);
                    }).catch(function (error) {
                        reject(error);
                    });
            });
        }
        var getDeveloperPortalcall = function callApi(eachApiConfig, data, selector) {
            selector = selector ? "." + selector : "";
            return new Promise(function (resolve, reject) {
                var apiUrl = location.origin + "/" + eachApiConfig.selector;
                ajaxUtility
                    .getJson(apiUrl, data)
                    .then(function (responseText) {
                        resolve(responseText);
                    }).catch(function (error) {
                        reject(error);
                    });
            });
        }

        var getPdfs = function callApi(eachApiConfig, data) {
            return new Promise(function (resolve, reject) {
              data = JSON.stringify(data).replace(':', '=').replaceAll('\"', '').replaceAll('{','').replaceAll('}','')
              var apiUrl = appConfig.apiRoot + "/" + eachApiConfig.selector + appConfig.apiExtension + "?" + data;
                ajaxUtility
                    .getJson(apiUrl, {})
                    .then(function (responseText) {
                        resolve(responseText);
                    }).catch(function (error) {
                        reject(error);
                    });
            });
        }

      /***********POST DEMO API**********/
      var demoPostApi = function demoPostApi(data) {
          return new Promise(function (resolve, reject) {
              call(apiConfig.DEMO, data)
                  .then(function (response) {
                      if (jsHelper.isStr(response)) {
                          response = jsHelper.parseJson(response);
                      }
                      resolve(response);
                  }).catch(function (err) {
                      reject(err);
                  });
          });
      }
      apiUtilityObj.demoPostApi = demoPostApi;

      /***********POST DEMO API**********/

      /***********GET DEMO API**********/

      var demoGetApi = function (data) {
          return new Promise(function (resolve, reject) {
              getcall(apiConfig.demo, data).then(function (response) {
                  resolve(response);
              }).catch(function (error) {
                  reject(error);
              })
          });
      }
      apiUtilityObj.demoGetApi = demoGetApi;

      /***********GET DEMO API**********/

      /***********DOWNLOAD APP API**********/


      var downloadAppApiFn = function (data) {
          return new Promise(function (resolve, reject) {
              call(apiConfig.DOWNLOAD_APP, data).then(function (response) {
                  resolve(response);
              }).catch(function (error) {
                  reject(error);
              })
          })
      }
      apiUtilityObj.downloadAppApiFn = downloadAppApiFn;


      /***********DOWNLOAD APP API**********/

      /***********SEARCH API**********/


      var searchApiFn = function (data) {
          return new Promise(function (resolve, reject) {
              call(apiConfig.SEARCH, data).then(function (response) {
                  resolve(response);
              }).catch(function (error) {
                  reject(error);
              })
          })
      }
      apiUtilityObj.searchApiFn = searchApiFn;


      /***********SEARCH API**********/

      /***********INVESTORS/ABOUT US (PDFS) API**********/


      var relationsApiFn = function (data) {
          return new Promise(function (resolve, reject) {
            getPdfs(apiConfig.RELATIONS, data).then(function (response) {
                  resolve(response);
              }).catch(function (error) {
                  reject(error);
              })
          })
      }
      apiUtilityObj.relationsApiFn = relationsApiFn;


      /***********INVESTORS/ABOUT US (PDFS) API**********/

      /***********INVESTORS/ABOUT US (PDFS) API**********/


      var lmsApiFn = function (data, selector, isEncrypt) {
          return new Promise(function (resolve, reject) {
              call(apiConfig.LMSAPIDATA, data, selector, isEncrypt).then(function (response) {
                  resolve(response);
              }).catch(function (error) {
                  reject(error);
              })
          })
      }
      apiUtilityObj.lmsApiFn = lmsApiFn;


      /***********INVESTORS/ABOUT US (PDFS) API**********/

      /***********INVESTORS/ABOUT US (PDFS) API**********/


      var blogApiFn = function (data) {
          return new Promise(function (resolve, reject) {
              call(apiConfig.BLOGSAPI, data).then(function (response) {
                  resolve(response);
              }).catch(function (error) {
                  reject(error);
              })
          })
      }
      apiUtilityObj.blogApiFn = blogApiFn;


      /***********INVESTORS/ABOUT US (PDFS) API**********/

      /***********Master City API**********/


        var countriesDataApiFn = function (data, selector) {
            return new Promise(function (resolve, reject) {
                getcall(apiConfig.COUNTRIESDATAAPI, data, selector).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            })
        }
        apiUtilityObj.countriesDataApiFn = countriesDataApiFn;


        var cityDataApiFn = function (data, selector) {
            return new Promise(function (resolve, reject) {
                getcall(apiConfig.CITYDATAAPI, data, selector).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            })
        }
        apiUtilityObj.cityDataApiFn = cityDataApiFn;

        var leadApiFn = function (data, selector, isEncrypt) {
            return new Promise(function (resolve, reject) {
                call(apiConfig.LEAD, data, selector, isEncrypt).then(function (response) {
                  resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            })
        }
        apiUtilityObj.leadApiFn = leadApiFn;

        var adminPortalFn = function (data) {
            return new Promise(function (resolve, reject) {
                call(apiConfig.ADMINPORTAL, data).then(function (response) {
                    resolve(response);
                }).catch(function (error) {
                    reject(error);
                })
            })
        }
        apiUtilityObj.adminPortalFn = adminPortalFn;


      /***********Master City API**********/


        /***********GET DEVELOPER PORTAL CITY DATA API**********/
        var getDeveloperPortalCityMasterFn = function () {
            var apiData = {};
            apiData.name = apiConfig.DEVELOPERPORTALCITYDATAAPI.name;
            apiData.selector = apiConfig.DEVELOPERPORTALCITYDATAAPI.selector;
            return new Promise(function (resolve, reject) {
                getDeveloperPortalcall(apiData, {}).then(function (response) {
                    var cityData=JSON.parse(response);
                    resolve(cityData.data.developerportalList.items);
                }).catch(function (error) {
                    reject(error);
                })
            });
        }
        apiUtilityObj.getDeveloperPortalCityMasterFn = getDeveloperPortalCityMasterFn;


      /***********Target Lead Form API**********/

        var leadApiTarget = function (data) {
            var reqData = {
                "requestJson": {
                    "apiName": "lmspushlead",
                    "formName": "Campaign Mobile",
                    "formUrl": location.origin + location.pathname,
                    "source": "INTERNET",
                    "subSource": "HDFC_SITE",
                    "termSource": "MOBILE LANDING PAGE",
                    "name": data.name,
                    "emailId": data.emailId,
                    "mobileNo": data.mobileNo,
                    "pincode": data.pincode,
                    "leadType": data.leadType,
                    "consentContent": "I declare that the information I have provided is accurate and complete to the best of my knowledge. I hereby authorize HDFC Bank. and its affiliates to call, email, send a text through the Short messaging Service (SMS) and/or Whatsapp me in relation to any of their products. The consent herein shall override any registration for DNC/NDNC."
                }
            }
            return new Promise(function (resolve, reject) {
                callTarget(apiConfig.LEAD, reqData, null, true).then(function (response) {
                    if (jsHelper.isStr(response)) {
                        response = jsHelper.parseJson(response);
                        resolve(response);
                    }
                }).catch(function (error) {
                    reject(error);
                })
            })
        }
        window['leadApiTarget'] = leadApiTarget;

      return jsHelper.freezeObj(apiUtilityObj);
  })(_global.jsHelper, _global.appConfig, _global.apiConfig, _global.ajaxUtility);
  _global.jsHelper.defineReadOnlyObjProp(_global, 'apiUtility', _apiUtility);
})(window || this || {});
/*******************************************API Utility Module - End******************************************************/