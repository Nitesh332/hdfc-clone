import isFormValid from '../validation/js/validation';
import getEmiQuoteTerm from '../common/js/getEmiQuoteTerm'
import getEmptyRequestJson from '../common/js/get-empty-request-json';
import { formData, onSubmitOtp, prevOtpScreen, resendOtp, onSubmitDatalayer } from '../common/js/form-submit-datalayer';
import { openAccords } from '../contact/js/export-accordion';
import { convertToBase64 } from '../contact/js/base64';
import { showModal } from '../common/js/get-web-to-call';
import { invalidFormData } from '../common/js/form-submit-datalayer';
import { parseRequest } from '../common/js/object-parser';
import { currentRespHandler } from '../common/js/current-resp-handler';
import { newRespHandler } from '../common/js/new-resp-handler';

var salesforceMsg = {
  default: 'We will promptly respond to you on your registered email id.',
  request: 'Thank You, your Request has been threaded with ID ',
  query: 'Thank You, your Query has been threaded with ID ',
  customer: 'Thank You, your Customer_Instruction has been threaded with ID '
}
var currentMsg = sessionStorage.getItem('salesforceMsg') || salesforceMsg.default
var formSubmitEvent = {};
var loanAmtQuote = document.getElementById('loan-amt-quote');
var resumeBase64 = "";
var resume = null;
var contentText;

function replicationArray(containerId, idSuffix, el) {
  var multiArr = el.closest(containerId).querySelectorAll('.replication-items')
  var requestArray = []
  multiArr.forEach(function (rep, index) {
    var repFields = rep.querySelectorAll('[name]')
    var repObj = {
      repId: idSuffix + '-' + index
    }
    repFields.forEach(function (field) {
      var fieldName = field.getAttribute('name')
      var fieldType = field.getAttribute('type')
      var fieldValue = field.value

      if (fieldName.includes('-item-')) fieldName = fieldName.split('-item-')[0]

      if (fieldType == 'radio') {
        if (field.checked) {
          repObj[fieldName] = fieldValue;
        }
      } else if (fieldType == 'checkbox') {
        if (field.checked) {
          if (!repObj[fieldName]) {
            repObj[fieldName] = fieldValue;
          } else {
            repObj[fieldName] += (',' + fieldValue);
          }
        }
      } else {
        repObj[fieldName] = fieldValue
      }
    })
    requestArray.push(repObj)
  })
  return requestArray
}

try {
  var somethingwentwrongwrapper = document.querySelector('.something-went-wrong-popup');
  var contentTag = somethingwentwrongwrapper.querySelector('h3')
  if (contentTag) contentText = contentTag.textContent
  var backdrop = document.querySelector('.loan-modal-backdrop')

  function showModal(modal, backdrop) {
    modal.style.display = 'block'
    backdrop && backdrop.classList.remove('backdrop-hidden')
    document.body.style.overflow = 'hidden'
    setTimeout(function () {
      modal.classList.add('modal-open')
    }, 1)
  }
  function hideModal(modal, backdrop) {
    modal.classList.remove('modal-open')
    document.body.style.overflow = 'unset'
    setTimeout(() => {
      modal.style.display = 'none'
      backdrop && backdrop.classList.add('backdrop-hidden')
    }, 300);
  }

  somethingwentwrongwrapper.addEventListener('click', function (event) {
    var backdrop = document.querySelector('.loan-modal-backdrop')
    if (event.target.closest('.loan-modal')) return
    hideModal(somethingwentwrongwrapper, backdrop)
  })
} catch (error) {
  console.warn(error);
}
document.addEventListener('DOMContentLoaded', function () {
  var otpprevbtn = document.getElementById("otp-prev-btn");
  resume = document.querySelectorAll('[name="resume"]');
  backdrop = document.querySelector('.loan-modal-backdrop');
  loanAmtQuote = document.getElementById('loan-amt-quote');

  resume.forEach(function (eachresume) {
    eachresume.addEventListener("input", async function (e) {
      var file = this.files;
      this.nextElementSibling.innerText = "";
      try {
        resumeBase64 = await convertToBase64(file, true)
      } catch (error) {
        console.warn(error);
      }
    })
    eachresume.addEventListener('invalid', function () {
      this.nextElementSibling.innerText = "Upload Resume file is Required";
    })
    eachresume.addEventListener('valid', function () {
      this.nextElementSibling.innerText = "";
    })
  })
  if (otpprevbtn) {
    otpprevbtn.addEventListener("click", function (e) {
      $(".second-form-otp").hide();
      $(".first-form-regular").show();
      prevOtpScreen(otpprevbtn)
    })

  }
  var thankYou = sessionStorage.getItem("thank-you");
  if (thankYou) {
    try {
      var req = getEmiQuoteTerm.getReq();
      // if (req.formType = "campaign") {
      $(".webform-confirmation a").attr("href", thankYou);
      // }
      if (req.apiName == "salesforce") {
        $(".text.confirmation-msg").find("p").eq(0).html(currentMsg)
      }
      $(".text.confirmation-msg").find("p").eq(0).show()
    } catch (error) {
      console.warn(error);
    }
    ;
    try {
      var req = getEmiQuoteTerm.getReq();
      var htm = '' +
        '<p><b>Name:</b>&nbsp;' + req.name + '</p>' +
        '<p><b>Email Id:</b>&nbsp;' + req.email + '</p>' +
        '<p><b>Mobile Number:</b>&nbsp;' + req.mobileNo + '</p>' +
        '<p><b>Membership Number:</b>&nbsp;' + req['description'] + '</p>';
      document.querySelector('.parekh-user-data .rte-wrap').innerHTML = htm;
    } catch (error) {
      console.warn(error);
    }
  }
  var pdfredirection = sessionStorage.getItem("pdfredirection");
  if (pdfredirection && (pdfredirection == 'relation-manager')) {
    $(".text.confirmation-msg").eq(0).hide();
    $(".text.confirmation-msg").eq(1).show();
    $(".view-application").hide();
  } else if (pdfredirection && (pdfredirection != 'undefined')) {

    $(".thank-you-expert").hide();
    $(".thank-you-pdf").show();
    $(".thank-you-pdf").find(".view-application a").attr("href", pdfredirection);
  } else {
    $(".thank-you-expert").show();
    $(".thank-you-pdf").hide();
  }
  if ($('input[name="otpType"]').length) {
    $(".second-form-otp").hide();
    $(".first-form-regular").show()
  }
  $('input[name="otpValue"]').on("input", function (e) {
    this.value = this.value.substr(0, 6);
    this.value = this.value.replace(/\D/g, '');
    if (isNaN(parseInt(this.value))) {
      this.value = "";
    }
  })
})
formSubmitEvent.lms = function formSubmitEventLms(form, callBack, type) {
  $(form).on("submit", function (e) {
  
    e.preventDefault();
    var form = $(this);
    var isValid;

    if (location.href.includes('/apply-now')) {
      try {
        openAccords()
      } catch (error) {
        console.warn('Cannot open accordions', error);
      }
      isValid = isFormValid(form, '');
    } else {
      isValid = isFormValid(form, ':visible');
    }

    if (isValid) {

      if (location.href.includes('/corporate-qr-activity-campaign-page')) {
        try {
          document.querySelector('.corporate-banner-height').style.height = '700px'
        } catch (error) {
          console.warn(error)
        }
      }

      var submit = e.currentTarget.querySelector('[type=SUBMIT]');
      var submitText = submit.innerHTML;
      submit.style.opacity = 0.3;
      submit.disabled = true;
      submit.innerHTML = '<div class="loader"></div>';
      submit.classList.add("remove-content");
      
      setTimeout(function () {
        submit.classList.remove("remove-content");
        submit.innerHTML = submitText;
      }, 3000);
      var request = {};

      var _this = $(this);
      if (this.otpType && this.otpType.value == "verify") {
        request = getEmiQuoteTerm.getReq();
        request.reference_id = sessionStorage.getItem('reference_id') || ''
      }else if($(form).find('[name="jouneryType"]').val()=="true" && itemOneFlag=="true")
      { 
          request=getEmiQuoteTerm.getReq();
      } 
      else if ($(form).find('[name="apiName"]').val() != "query" && itemOneFlag != "true") {
        request = getEmptyRequestJson.lms();
      }
      if ($(form).find('[name="existing-customer"]').val() == "yes") {
        if ($(form).attr("id") == "home-loan-form") {
          request.apiName = "salesforce";
          request.hdfc_dash_mode_c = "Website";
        } else if ($(form).attr("id") == "deposit-form") {
          request.apiName = "query";
        }
      }
      // else {
      //   if ($(form).attr("id") == "home-loan-form") {
      //     request.apiName = "lmspushlead";
      //   } else if ($(form).attr("id") == "deposit-form") {
      //     request.apiName = "query";
      //   }
      // }
      if ($(_this).find('[name="apiName"]').val() == "query" || request.apiName == "query") {

        request.apiName = "query";

        var params = new URLSearchParams(location.search)
        if (params.has('position')) {
          request.jobId = params.get('position')
        }
      }

      $(_this).find('[name]').each(function (i, el) {
        try {
          el.name = el.name.trim();
        } catch (error) {
          console.warn(error);
        }
        var inputType = el.getAttribute('type')
        if (inputType === 'tel') {
          var inpId = window[el.getAttribute('id')]
          var inputVal = inpId.getNumber()

          request[el.name] = inputVal;

        } else if (el && el.closest('.replication-container')) {
          if (el.closest('#academic-container')) {
            request['academics'] = replicationArray('#academic-container', 'academics', el)
          } else if (el.closest('#work-container')) {
            request['work_exp'] = replicationArray('#work-container', 'work', el)
          }
        } else if (el.name == 'reference_our_offices_in_middle_east') {
          request[el.name] = $('[name=reference_our_offices_in_middle_east] :selected:not(:disabled)').text().trim();
        } else if (el.name == "resume") {
          request.file_type = el.files[0].type;
          request.file_name = el.files[0].name;
          request.file_base64 = resumeBase64[0]
        } else if (inputType == 'radio') {
          if (el.checked) {
            request[el.name] = el.value;
          }
        } else if (inputType == 'checkbox') {

          if (el.checked) {

            if (!request[el.name]) {
              request[el.name] = el.value;
            } else {
              if (request[el.name] != el.value)
                request[el.name] += (',' + el.value);
            }
          }
        } else if (el.id == "auction-properties") {
          request[el.name] = $(el).val().join(',')
        } else {
          request[el.name] = el.value;
        }
      })

      if (request.countryName) {
        if (request.countryName.toLowerCase() != "india") {
          request.cityName = request.countryName;
          request.residentType = "NRI";
        } else {
          request.cityName = request.cityName || 'NA';
          request.residentType = "RES";
        }
      }
      var locationHref = new URL(location.href);
      try {
        var params = locationHref.search.replace("?", "")
        params.split("&").forEach(function (eachParams) {
          try {
            eachParams = decodeURIComponent(eachParams)
            var paramskey = eachParams.split("=")[0];
            var paramsval = eachParams.split("=")[1];
            if (paramskey == "cust_source") {
              request.leadSourceName = paramsval;
            } else if (paramskey == "cust_sub_source") {
              request.cust_sub_source = paramsval;
            } else if (paramskey == "cust_term_source") {
              request.cust_term_source = paramsval;
            }
          } catch (error) {
            console.warn(error);
          }
        })
      } catch (error) {
        console.warn(error);
      }
      if (!location.pathname.includes("/auction-properties") && !location.pathname.includes("/corporate-qr-activity-campaign-page") && !location.pathname.includes("/hdfc-campaign-page") && itemOneFlag != "true") {
        if ($(form).parents('.form-one-insta-call').length) {
          request.loan_amount = "";
        } else {
          try {
            request.loan_amount = request.loan_amount || ((loanAmtQuote && loanAmtQuote.value) || $("#pdp-quote-inp").val() || $("#loan-amt-quote").val() || $("#loan-amt-inp").val());
            request.loan_tenure = parseInt(request.loan_tenure) || parseInt($("#tenure-inp").val()) || '';
            if (request.loan_amount) {
              request.loan_amount = request.loan_amount.replace(/,/g, "");
            }
          } catch (error) {
            console.warn(error);
          }
        }
      }
      sessionStorage.setItem("pdfredirection", request.pdfredirection)
      if (request.otpType == "send" && request.otpCase == '1') {
        if (request.countryName.toLowerCase() == "india") {

        } else {
          request.otpType = "";
        }
      }

      request['form_url'] = location.origin + location.pathname;

      $(form).find('[data-duplicate-val]').each(function (i, el) {
        var duplicateVal = $(el).attr("data-duplicate-val");
        var name = $(el).attr("name");
        duplicateVal.split(",").forEach(function (eachKey) {
          request[eachKey] = request[name];
        })
      })

      var filteredRequest = JSON.parse(JSON.stringify(request))
      delete filteredRequest["redirection"]
      delete filteredRequest["datalayer-form-hidden"]
      delete filteredRequest[":formstart"]
      delete filteredRequest["_charset_"]
      delete filteredRequest["type"]
      delete filteredRequest["pdfredirection"]
      if (!filteredRequest['otpType']) delete filteredRequest['otpType']
      if (filteredRequest['otpType'] == 'send') {
        filteredRequest['apiName'] = ''
        filteredRequest['apiRef'] = 'send'
      }

      if (request['apiName'] == 'query') {
        Object.keys(filteredRequest).forEach(function (key) {
          if (!filteredRequest[key]) delete filteredRequest[key]
        })
      }
      if((filteredRequest.hasOwnProperty("otpValue") && filteredRequest.hasOwnProperty("reference_id") && filteredRequest.hasOwnProperty("enable")) && filteredRequest.enable=="false")
      {
            delete filteredRequest["otpValue"];
            delete filteredRequest["enable"];
            delete filteredRequest["otpType"];
            delete filteredRequest["reference_id"];
      }
      var parsedRequest;

      if (itemOneFlag == "true") {
        parsedRequest = parseRequest(filteredRequest)
        // Object.keys(parsedRequest).forEach(function(key) {
        //   if (typeof parsedRequest[key] == 'string') parsedRequest[key] = parsedRequest[key].trim()
        //   parsedRequest[key] || delete parsedRequest[key]
        // })
      }

      var requestData = {
        "requestJson": itemOneFlag == "true" ? parsedRequest : filteredRequest,
      }

      var encrFlag = itemTwoFlag == "true" ? true : false

      getEmiQuoteTerm.setReq(request);

      function responseHandler(resp) {

        resp = JSON.parse(resp)

        if (itemOneFlag == "true") {
          newRespHandler(resp, request, salesforceMsg, currentMsg, contentText, submit, callBack, somethingwentwrongwrapper, showModal, onSubmitOtp, resendOtp, formData, onSubmitDatalayer, type, form, requestData)
        } else {
          currentRespHandler(resp, request, salesforceMsg, currentMsg, contentText, submit, callBack, somethingwentwrongwrapper, showModal, onSubmitOtp, resendOtp, formData, onSubmitDatalayer, type, form, requestData)
        }
      }

      function errorHandler(err) {
        submit.style.opacity = 1.0;
        submit.disabled = false;
        callBack(false, err)
        console.dir(err)
        if (somethingwentwrongwrapper) {
          showModal(somethingwentwrongwrapper, backdrop)
          if(form.attr('name')=="new-campaign-form")
          {
            $(".disable-button").show();
            $("#new-campaign-form").find(":input").each(function() {
              $(this).prop("disabled", false);
            });
            $(".second-form-otp").hide();
            $(".second-main-form").hide();
            $(".main-form").show();
          }
        } else {
          alert("Please try again");
        }
      }

      if (itemOneFlag == "true") {
        apiUtility.leadApiFn(requestData, null, encrFlag).then(responseHandler).catch(errorHandler)
      } else {
        apiUtility.lmsApiFn(requestData, null, encrFlag).then(responseHandler).catch(errorHandler)
      }

    } else {
      if (location.href.includes('/apply-now')) {
        var errorText = form[0].querySelector('.error-txt.d-block')
        openAccords()
        try {
          $('html, body').animate({
            scrollTop: $(errorText).offset().top - 300
          }, 450, "linear");
        } catch (error) {
          console.warn(error)
        }
      } else if (location.href.includes('/corporate-qr-activity-campaign-page')) {
        try {
          document.querySelector('.corporate-banner-height').style.height = '780px'
        } catch (error) {
          console.warn(error)
        }
      }
      try {
        invalidFormData(form)
      } catch (error) {
        console.warn(error);
      }
    }
  })
}
export default formSubmitEvent;