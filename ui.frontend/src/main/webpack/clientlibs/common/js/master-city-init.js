document.addEventListener("DOMContentLoaded", function () {

  $('[name=reference_our_offices_in_middle_east]').closest('.form-options-extended').addClass('dsp-none')
  $('[name=referenceAreaCode]').closest('.form-text-extended').css('display','none');
  $('[name=referenceAreaCode]').closest('.cmp-form-text__label').removeClass('field-required');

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
        path: "/content/dam/housingdevelopmentfinancecorp/content-fragments/master-data/country/countries",
        api: false,
    };

    document.addEventListener('mousemove', function() {
      execApi()  
    })

    document.addEventListener('touchstart', function() {
      execApi()
    })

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
        var enableCode=data.value.split("~")[2]?data.value.split("~")[2]:"NA"
        var regex=data.value.split("~")[3]?data.value.split("~")[3]:"";
        return '<option data-country="'+ data.value.split("~")[1] +'" data-enableCode="'+ enableCode +'"data-regex="'+regex+'"value="' + data.value.split("~")[0] + '" ' + data.selected + styleVal + '> ' + toTitleCase(text) + '</option>'
    }

    function execApi() {
      document.querySelectorAll('[data-dropdown-apitype]').forEach(function (eachEl) {
        var apitype = eachEl.dataset.dropdownApitype;
        var excludeOptionVal = eachEl.dataset.excludeOptionVal;

        if (!masterCityApiSelect[apitype].api) {
          masterCityApiSelect[apitype].api = true;
          var request = {
            path: masterCityApiSelect[apitype].path,
          };
          var formEl = eachEl.closest("form");

          switch (apitype) {
            case "nriinterimcountries":
              break;
            case "middleEastOffice":
            case "getemilocations":
            case "auctionproperties":
            case "city":
            case "country":
              apiUtility
                .cityDataApiFn(request, apitype)
                .then(function (resp) {
                  resp = JSON.parse(resp);
                  var htm = '';
                  resp.responseJson.forEach(function (eachData) {
                    eachData.cityName = eachData.cityName.replace(/"/g, "");

                    if (apitype == "country") {
                      htm += getOptionTag({
                        text: eachData.cityName.split("~")[0],
                        value: eachData.cityName,
                        excludeOptionVal: excludeOptionVal
                      })
                    } else {
                      htm += getOptionTag({
                        value: eachData.cityName,
                        text: eachData.cityName,
                        excludeOptionVal: excludeOptionVal
                      })
                    }
                  })
                  document.querySelectorAll('[data-dropdown-apitype="' + apitype + '"]').forEach(function (eachElem) {
                    eachElem.querySelector("select").innerHTML += htm;
                    var formEl = eachElem.closest("form");
                    var formId = formEl.getAttribute("id");
                   
                    if (apitype == "country") {
                      var countryCodeInput = formEl.querySelector('[name=countryCode]').id;
                      var mobileNumberInput = formEl.querySelector('[name=mobileNo]').id;
                     
                      var countryCodeInputValue = $('#' + countryCodeInput).value;
                      
                      eachElem.children[1].addEventListener("change", function (e) {
                      var checkMobileNo = $('#' + formId + ' [name=mobileNo]').length>0?$('#' + formId + ' [name=mobileNo]').val():"";
                      var selectedOption = $('#' + e.currentTarget.id).find(":selected")[0];
                      var regexPattern = selectedOption && selectedOption.attributes[2] ? selectedOption.attributes[2].value : "";

                       if(regexPattern)
                       {
                          if(checkMobileNo!==""){
                            $('#' + mobileNumberInput).trigger('input');
                          }
                       }
                        if (e.target.value == 'middle-east') {
                          $('#' + countryCodeInput)[0].value = '';
                          $('#' + formId + ' [name=reference_our_offices_in_middle_east]').closest('.form-options-extended').removeClass('dsp-none');
                          $('#' + formId + ' [name=referenceAreaCode]').closest('.form-text-extended').show();
                          $('#' + formId + ' [name=referenceAreaCode]').closest('.form-text-extended').addClass('field-required');
                          if (document.querySelector('#' + formId + ' [name=reference_our_offices_in_middle_east]')) {
                            document.querySelector('#' + formId + ' [name=reference_our_offices_in_middle_east]').addEventListener('change', function (e) {
                              $('#' + countryCodeInput)[0].value = e.target.value;
                              $('#' + countryCodeInput).trigger('input')
                            })
                          }
                        } else {
                          $('#' + formId + ' [name=reference_our_offices_in_middle_east]').closest('.form-options-extended').addClass('dsp-none')
                          var id = e.currentTarget.id;
                          var fieldset = $('#' + id).parent()[0].attributes[2];
                          var selectedOption = $('#' + id).find(":selected");
                          var selectedOptionAttribute = selectedOption[0].attributes[0].value;
                         
                          $('#' + countryCodeInput)[0].value = selectedOptionAttribute;
                          $('#' + countryCodeInput).trigger('input')
                         
                        }
                        var enableCode =selectedOption[0].attributes[1].value;
                        var form_pincode = e.target.closest("form");
                        if (e.target.value.toLowerCase() == 'india') {
                          $(form_pincode).find('[name="referenceAreaCode"]').val('')
                          $(form_pincode).find('[name="cust_pincode"]').parents(".form-text-extended").show()
                          $(form_pincode).find('[name="referenceAreaCode"]').parents(".form-text-extended").hide()
                        } else {
                          $(form_pincode).find('[name="cust_pincode"]').val('')
                          $(form_pincode).find('[name="cust_pincode"]').parents(".form-text-extended").hide()
                          $(form_pincode).find('[name="referenceAreaCode"]').parents(".form-text-extended").show()
                        }
                        if(enableCode=="true")
                        {
                          $('#' + formId + ' [name=referenceAreaCode]').closest('.form-text-extended').show();
                          $('#' + formId + ' [name=referenceAreaCode]').closest('.form-text-extended').addClass('field-required');
                        }else if(enableCode=="NA"){
                          $('#' + formId + ' [name=referenceAreaCode]').closest('.form-text-extended').hide();
                          $('#' + formId + ' [name=referenceAreaCode]').closest('.form-text-extended').removeClass('field-required');
                        }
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
      });
    }
});