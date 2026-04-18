document.addEventListener("DOMContentLoaded", function () {

  $('[name=reference_our_offices_in_middle_east]').closest('.form-options-extended').hide()

  function toTitleCase(str) {
    return str.replace(
      /\w\S*/g,
      function(txt) {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
      }
    );
  }

    var masterCityApiSelect = {};
    masterCityApiSelect["ourbranchs"] = {
        path: "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/our-branch",
        api: false,
    };
    masterCityApiSelect["middleEastOffice"] = {
        path: "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/offices-middle-east",
        api: false,
    };
    masterCityApiSelect["nriinterimcountries"] = {
        path: "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/nri-interim-countries",
        api: false,
    };
    masterCityApiSelect["getemilocations"] = {
        path: "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/get-emi-locations/get-emi-locations",
        api: false,
    };
    masterCityApiSelect["auctionproperties"] = {
        path: "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/auction/autcion-properties-cf",
        api: false,
    };
    masterCityApiSelect["city"] = {
        path: "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/city/city",
        api: false,
    };
    masterCityApiSelect["country"] = {
        // path: "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/country/country",
        path: "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/country/countries",
        api: false,
    };
    var ourBranchRespData = {};
    document.querySelectorAll('[data-dropdown-apitype]').forEach(function (eachEl) {
        // eachEl.addEventListener("mouseover",function (e) {
            var apitype = eachEl.dataset.dropdownApitype;
            var excludeOptionVal = eachEl.dataset.excludeOptionVal;
    
            if (!masterCityApiSelect[apitype].api) {
                masterCityApiSelect[apitype].api = true;
                var request = {
                    path: masterCityApiSelect[apitype].path,
                };
                var formEl = eachEl.closest("form");
    
                switch (apitype) {
                    // case "ourbranchs":
                    //     apiUtility
                    //         .countriesDataApiFn(request, apitype)
                    //         .then(function (resp) {
                    //           console.dir(resp);
                    //           resp = JSON.parse(resp);
                    //           ourBranchRespData = resp.responseJson;

                    //           document.querySelectorAll('[data-dropdown-apitype="' + apitype + '"]').forEach(function (eachElem) {
                    //               var dataCityNameVal = eachElem.getAttribute('data-city-name');
                    //               var stateEl = eachElem.querySelector('select')
                    //               var cityEl = formEl.querySelector('select[name="' + dataCityNameVal + '"]');
  
                    //               var countryVal = "INDIA"
                    //               var stateVal = "ANDHRA PRADESH"
                    //               var cityVal = "ANANTAPUR"
                    //               renderSelectData(countryVal, stateVal, cityVal, stateEl, cityEl);
                    //               stateEl.value = 'NA'
                    //               cityEl.value = 'NA'
  
                    //               stateEl.addEventListener("change", function (e) {
                    //                   stateVal = e.target.value;
                    //                   renderSelectData(countryVal, stateVal, cityVal, stateEl, cityEl);
  
                    //               })
                    //               cityEl.addEventListener("change", function (e) {
                    //                   cityVal = e.target.value;
                    //                   renderSelectData(countryVal, stateVal, cityVal, stateEl, cityEl);
                    //               })
  
                    //               function renderSelectData(countryVal, stateVal, cityVal, stateEl, cityEl) {
                    //                   var stateHtml = '<option value="NA">Select State</option>'
                    //                   var cityHtml = '<option value="NA">Select City</option>'

                    //                   if (stateVal == 'NA' || cityVal == 'NA' || stateVal == 'na' || cityVal == 'na') return

                    //                   Object.keys(ourBranchRespData[countryVal]).forEach(function (eachState) {
                    //                       var data = {
                    //                           value: eachState,
                    //                           text: eachState,
                    //                       }
                    //                       if (eachState == stateVal) {
                    //                           data.selected = "selected"
                    //                       }
                    //                       if (data.value == 'master' || data.value == 'MASTER') {
                    //                         return
                    //                       } else {
                    //                         stateHtml += getOptionTag(data)
                    //                       }
                    //                   })
                    //                   stateEl.innerHTML = stateHtml;

                    //                   (ourBranchRespData[countryVal][stateVal]).forEach(function (eachCity) {
                    //                       var data = {
                    //                           value: eachCity.city,
                    //                           text: eachCity.city,
                    //                       }
                    //                       if (cityVal == eachCity.city) {
                    //                           data.selected = "selected"
                    //                       }
                    //                       if (data.value == 'master' || data.value == 'MASTER') {
                    //                         return
                    //                       } else {
                    //                         cityHtml += getOptionTag(data)
                    //                       }
                    //                   })
                    //                   cityEl.innerHTML = cityHtml;
                                  
                    //               }
                    //           })
                    //       })
                    //         .catch(function (err) {
                    //             console.warn(err);
                    //         });
                    //     break;
                    case "nriinterimcountries":
                        break;
                    case "middleEastOffice":
                    case "getemilocations":
                    case "auctionproperties":
                    case "city":
                    case "country":
                        // .cityDataApiFn(request , masterCityApiSelect[apitype].path)
                        apiUtility
                            .cityDataApiFn(request , apitype)
                            .then(function (resp) {
                                resp = JSON.parse(resp);
                                var htm = '';
                                resp.responseJson.forEach(function (eachData) {
                                    eachData.cityName = eachData.cityName.replace(/"/g, "");
                                  
                                    if (apitype == "country") {
                                        htm += getOptionTag({
                                            text: eachData.cityName.split("~")[0],
                                            value: eachData.cityName,
                                            excludeOptionVal : excludeOptionVal
                                        })
                                    } else {
                                        htm += getOptionTag({
                                            value: eachData.cityName,
                                            text: eachData.cityName,
                                            excludeOptionVal : excludeOptionVal
                                        })
                                    }
                                })
                                document.querySelectorAll('[data-dropdown-apitype="' + apitype + '"]').forEach(function (eachElem) {
                                    eachElem.querySelector("select").innerHTML += htm;
                                    var formEl = eachElem.closest("form");
                                    var formId = formEl.getAttribute("id");
                                    // var countryCheck = Array.from(formEl[5].classList).includes('api-city');
                                    // if(!countryCheck){
                                    //     var countryCodeInput = formEl[5].id;
                                    //     var countryCodeInputValue = $('#'+countryCodeInput).value;
                                    // }
                                    // if(apitype != "city"){
                                    // }
                                    if (apitype == "country") {
                                      var countryCodeInput = formEl.querySelector('[name=countryCode]').id;
                                      var countryCodeInputValue = $('#'+countryCodeInput).value;
                                        eachElem.children[1].addEventListener("change", function (e) {

                                          if (e.target.value == 'middle-east') {
                                            $('#'+countryCodeInput)[0].value = '';
                                            $('#' + formId + ' [name=reference_our_offices_in_middle_east]').closest('.form-options-extended').show()
                                            if (document.querySelector('#' + formId + ' [name=reference_our_offices_in_middle_east]')) {
                                              document.querySelector('#' + formId + ' [name=reference_our_offices_in_middle_east]').addEventListener('change', function(e) {
                                                $('#'+countryCodeInput)[0].value = e.target.value;
                                              })
                                            }
                                          } else {
                                            $('#' + formId + ' [name=reference_our_offices_in_middle_east]').closest('.form-options-extended').hide()
                                            var id = e.currentTarget.id;
                                            var fieldset = $('#'+id).parent()[0].attributes[2];
                                            // $('#'+id);
                                            var selectedOption = $('#'+id).find(":selected"); 
                                            var selectedOptionAttribute = selectedOption[0].attributes[0].value; 
                                            $('#'+countryCodeInput)[0].value = selectedOptionAttribute;
                                            
                                          }
                                            var form_pincode = e.target.closest("form");
                                            //   if(location.href.includes("/campaign/livechat") && e.target.value.toLowerCase() == 'india'){
                                              if(e.target.value.toLowerCase() == 'india'){
                                                //  $(form_pincode).find('[name="cust_pincode"]').closest('.form-options-extended').show();
                                                 $(form_pincode).find('[name="cust_pincode"]').parents(".form-text-extended").show()
                                                 $(form_pincode).find('[name="referenceAreaCode"]').parents(".form-text-extended").hide()
                                                }else{
                                                    $(form_pincode).find('[name="cust_pincode"]').parents(".form-text-extended").hide()
                                                    $(form_pincode).find('[name="referenceAreaCode"]').parents(".form-text-extended").show()
                                                    //   $('#' + formId + ' [name="cust_pincode"]').closest('.form-options-extended').hide();
                                              }
                                        //   var cust_pincode = document.querySelector('#' + formId + ' [name="cust_pincode"]')
                                        //   if (cust_pincode) {
                                        //     var form_pincode = cust_pincode.closest("form");
                                        //     //   if(location.href.includes("/campaign/livechat") && e.target.value.toLowerCase() == 'india'){
                                        //       if(e.target.value.toLowerCase() == 'india'){
                                        //         //  $(form_pincode).find('[name="cust_pincode"]').closest('.form-options-extended').show();
                                        //          $(form_pincode).find('[name="cust_pincode"]').parents(".form-text-extended").show()
                                        //          $(form_pincode).find('[name="referenceAreaCode"]').parents(".form-text-extended").hide()
                                        //         }else{
                                        //             $(form_pincode).find('[name="cust_pincode"]').parents(".form-text-extended").hide()
                                        //             $(form_pincode).find('[name="referenceAreaCode"]').parents(".form-text-extended").show()
                                        //             //   $('#' + formId + ' [name="cust_pincode"]').closest('.form-options-extended').hide();
                                        //       }
                                        //   }
                                            // var dataCountryCodeNameEl = e.currentTarget.querySelector('[data-country-code-name]')
                                            // var dataCountryCodeNameVal = e.currentTarget.getAttribute('data-country-code-name');
                                            // var dataCountryCodeEl = formEl.querySelector('input[name="' + dataCountryCodeNameVal + '"]');
                                            // countryCodeInputValue = $(this).currentTarget.querySelector('select').getAttribute('data-country');
                                            // dataCountryCodeEl.value = e.currentTarget.querySelector('select').getAttribute('data-country');
                                            // dataCountryCodeEl.value = e.currentTarget.querySelector('select').value.split("~")[1];
                                            // dataCountryCodeEl.value = dataCountryCodeEl.value.replace("+","");
                                        })
                                    }
                                })
                            })
                            .catch(function (err) {
                                console.warn(err);
                            });
                        break;
                    default:
                        break;
                }
            }
        // })
    });
    // var masterCityEL = document.querySelector('[data-dropdown-apitype="city"]');
    // var masterCountryEL = document.querySelector('[data-dropdown-apitype="country"]');
    // var masterAuctionpropertiesEL = document.querySelector('[data-dropdown-apitype="auctionproperties"]');
    // var masterGetemilocationsEL = document.querySelector('[data-dropdown-apitype="getemilocations"]');
    // var masterOurbranchsEL = document.querySelector('[data-dropdown-apitype="ourbranchs"]');
    // var masterNriinterimcountriesEL = document.querySelector('[data-dropdown-apitype="nriinterimcountries"]');

    // var masterCityApiArr = [masterCityEL, masterCountryEL,
    //     masterAuctionpropertiesEL,
    //     masterGetemilocationsEL,
    //     masterOurbranchsEL,
    //     masterNriinterimcountriesEL];

    // masterCityApiArr.forEach(function (eachEl) {
    //     if (eachEl) {
    //         ;
    //         var apitype = eachEl.dataset.dropdownApitype;
    //         var request = {
    //             path: masterCityApiSelect[apitype].path,
    //         };
    //         apiUtility
    //             .cityDataApiFn(request)
    //             .then(function (resp) {
    //                 console.dir(resp);
    //             })
    //             .catch(function (err) {
    //                 console.warn(err);
    //             });
    //     }
    // })

    function getOptionTag(data) {
        var styleVal = "";
        var excludeOptionValArr = [];
        if(data.excludeOptionVal){
            excludeOptionValArr = data.excludeOptionVal.split(",")
            excludeOptionValArr.forEach(function (eachname) {
                if(data.text.toLowerCase() == eachname.toLowerCase() || data.value.toLowerCase() == eachname.toLowerCase()){
                    styleVal = 'style="display:none"'
                }
            })
        }
        if(styleVal){
            return '';
        }
        data.selected = data.selected ? data.selected : "";
        var text = data.text.toUpperCase().replace(/-/g, " ");
        return '<option data-country="'+ data.value.split("~")[1] +'" value="' + data.value.split("~")[0] + '" ' + data.selected + styleVal + '> ' + toTitleCase(text) + '</option>'
        // return '<option value="' + data.value + '" ' + data.selected + '> ' + text + '</option>'

    }
});
