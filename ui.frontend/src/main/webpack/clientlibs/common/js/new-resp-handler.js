export function newRespHandler(resp, request, salesforceMsg, currentMsg, contentText, submit, callBack, somethingwentwrongwrapper, showModal, onSubmitOtp, resendOtp, formData, onSubmitDatalayer, type, form, parsedRequest) {

  try {
    if (resp.status != "SUCCESS" && request.apiName != "salesforce" && request.otpType != "verify" && request.otpType != "send") {
      showErrorPopup();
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
      return;
    } else if (request.apiName == "salesforce") {
      try {
        if (resp.responseJson.success == true) {
          currentMsg = salesforceMsg.default
          sessionStorage.setItem('salesforceMsg', currentMsg)
        } else if (resp.statusCode == 400 && resp.errorMessage && resp.errorMessage.includes("threaded")) {
          var message = JSON.parse(resp.errorMessage)[0].message
          if (/request/i.test(message) && message.includes('id')) {
            currentMsg = salesforceMsg.request + message.split('id')[1]
            sessionStorage.setItem('salesforceMsg', currentMsg)
          } else if (/query/i.test(message) && message.includes('id')) {
            currentMsg = salesforceMsg.query + message.split('id')[1]
            sessionStorage.setItem('salesforceMsg', currentMsg)
          } else if (/Customer_Instruction/i.test(message) && message.includes('id')) {
            currentMsg = salesforceMsg.customer + message.split('id')[1]
            sessionStorage.setItem('salesforceMsg', currentMsg)
          } else {
            currentMsg = salesforceMsg.default
            sessionStorage.setItem('salesforceMsg', currentMsg)
          }
        } else {
          showErrorPopup();
          return
        }
      } catch (error) {
        showErrorPopup();
        return
      }
    } else if (request.apiName == "query") {
      if (resp.responseJson.emailAttachment != true) {
        showErrorPopup();
        return
      }
    } else if (request.apiName == "auctionProperty") {
      if (resp.responseJson.StatusDescription != "SUCCESS") {
        showErrorPopup();
        return
      }
    }
     else {
      if (request.otpType != "send") {
        if (request.otpType == "verify" && resp.status == "FAILURE") {

        } else if (resp.responseJson.success && request.apiName == "allSalesForceApi") {
        } else if (resp.responseJson.return_code >= 0) {

        }else if(resp.status==="SUCCESS" && resp.responseJson.otpVerify == "true")
        {
              var otpSuccessModal = document.querySelector('.campaign-new-form-sucess');
              var backdrop=document.querySelector(".loan-modal-backdrop");
              showModal(otpSuccessModal,backdrop);
              $(".second-main-form").show();
              $(".main-form").hide();
              return;
        } 
        else {
          showErrorPopup();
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
          return
        }
      }
    }
  } catch (error) {
    showErrorPopup();
    return
  }
  function showErrorPopup(msg) {
    submit.style.opacity = 1.0;
    submit.disabled = false;
    callBack(false, resp)
    if (somethingwentwrongwrapper) {
      var backdrop = document.querySelector('.loan-modal-backdrop')
      var contentTag = somethingwentwrongwrapper.querySelector('h3')
      if (msg) {
        if (contentTag) contentTag.textContent = msg
      } else {
        if (contentTag) contentTag.textContent = contentText
      }
      showModal(somethingwentwrongwrapper, backdrop)
    } else {
      alert("Please try again");
    }
  }
  callBack(true, resp)
  if (request.otpType == "send") {

    if (resp.status == "FAILURE" || resp.responseJson.sendOtpStatus == "FAIL") {
      if (/attempts/i.test(resp.errorMessage)) {
        showErrorPopup('Too Many Attempts')
      } else {
        showErrorPopup()
      }
    } else {
      window.scrollTo(0, 0)
      $(".second-form-otp form").trigger('reset');
      $(".second-form-otp .error-txt").text('')
      $(".second-form-otp").show();
      $(".first-form-regular").hide();
      $(".text.details-text a").unbind();
      if(form.attr('name')=="new-campaign-form")
      {
        var otpVerificationModal = document.querySelector('.campaign-new-form');
        var backdrop=document.querySelector(".loan-modal-backdrop");
        $(".disable-button").hide();
        $("#new-campaign-form").find(":input").each(function() {
          $(this).prop("disabled", true);
        });
        showModal(otpVerificationModal,backdrop);
      }
    
      try {
        sessionStorage.setItem('reference_id', resp.responseJson.referenceId)
      } catch (error) {
        console.warn(error);
      }

      var reqArr = Object.keys(request);

      var newRequest = {};

      reqArr.forEach(function (req) {
        if (req == 'mobileNo') {
          newRequest[req] = shaFunc.encr(request[req]);
        } else if (req == 'email') {
          newRequest[req] = shaFunc.encr(request[req]);
        } else if (req == 'name') {
          newRequest[req] = shaFunc.encr(request[req]);
        } else if (req == 'countryName') {

          if (request[req].toLowerCase() == 'india') {
            newRequest['residentialStatus'] = "indian"
          } else {
            newRequest['residentialStatus'] = "nri"
          }
          newRequest[req] = request[req]
        } else {
          newRequest[req] = request[req];
        }

      })
      try {
        onSubmitOtp(form, newRequest)
      } catch (error) {
        console.warn(error);
      }
      $(".text.details-text a").on("click", function (e) {
        var _this = this;
        $(_this).addClass("otp-spin");
        e.preventDefault();
        var _this = this;
        _this.style.opacity = 0.3;
        _this.disabled = true;
        try {
          resendOtp(_this);
        } catch (error) {
          console.log('Datalayer error - resend otp', error);
        }
        let requestNumber = Number(parsedRequest.requestJson.requestNumber || 1);
        parsedRequest.requestJson.requestNumber = ++requestNumber;
        var encrFlag = itemTwoFlag == "true" ? true : false
        apiUtility.leadApiFn(parsedRequest, null, encrFlag).then(function (resp) {
          setTimeout(function () {
            $(_this).removeClass("otp-spin");
            _this.style.opacity = 1.0;
            _this.disabled = false;
          }, 10000);

          if (typeof resp == 'string') resp = JSON.parse(resp);
          if (resp.status == "FAILURE" || resp.responseJson.sendOtpStatus == "FAIL") showErrorPopup(resp.errorMessage)

        }).catch(function () {
          setTimeout(function () {
            $(this).removeClass("otp-spin");
            _this.style.opacity = 1.0;
            _this.disabled = false;
          }, 10000);
        });
      })

    }
  } else if (type == "thank-you") {
    // sessionStorage.setItem("thank-you", (document.title.toLowerCase()));
    // if (request.formType == "campaign") {
    sessionStorage.setItem("thank-you", window.location.href);
    // }
    try {
      if ($('#buyersGuideFormSubmit').length <= 0) {

        var reqArr = Object.keys(request);

        var newRequest = {};

        reqArr.forEach(function (req) {
          if (request[req] == '') return
          if (req == 'consent_content') return
          if (req == 'autofill') return
          if (req == ':cq_csrf_token') return
          if (req == ':formstart') return
          if (req == 'apiName') return
          if (req == 'type') return
          if (req == '_charset_') return
          if (req == 'html') return
          if (req == 'consent_taken_mod') return
          if (req == 'greeting') return
          if (req == 'subject') return
          if (req == 'cust_loan_purpose') return
          if (req == 'cust_ref_type') return
          if (req == 'redirection') return

          if (!request[req]) return

          if (req == 'mobileNo') {
            newRequest[req] = shaFunc.encr(request[req]);
          } else if (req == 'email') {
            newRequest[req] = shaFunc.encr(request[req]);
          } else if (req == 'name') {
            newRequest[req] = shaFunc.encr(request[req]);
          } else if (req == 'countryName') {

            if (request[req].toLowerCase() == 'india') {
              newRequest['residentialStatus'] = "indian"
            } else {
              newRequest['residentialStatus'] = "nri"
            }
            newRequest[req] = request[req]
          } else {
            newRequest[req] = request[req];
          }

        })
        try {
          if (request.apiName == "salesforce" && (resp.responseJson.success == true || (resp.errorMessage && resp.errorMessage[0] && (resp.errorMessage[0].message.includes("Thank you, your Request has been threaded") || resp.errorMessage[0].message.includes("Thank you, your Query has been threaded"))))) {
            // Sale force success
            formData($(form), newRequest, resp.responseJson.refNo);
          } else if (request.apiName == "query" && (resp.responseJson.emailSent == true || resp.responseJson.email_attachment == true)) {
            // Email success
            formData($(form), newRequest, resp.responseJson.refNo);
          } else if (request.apiName == "auctionProperty" && resp.responseJson.StatusDescription == "SUCCESS") {
            // Auction Propperty success
            formData($(form), newRequest, resp.responseJson.refNo);

          } else if (request.otpType == "verify" && resp.status == "SUCCESS") {
            // otp success
            form = $('.second-form-otp').children('form')
            formData($(form), newRequest, resp.responseJson.refNo);
          } else if (request.otpType != "verify" && resp.responseJson.return_code == 0) {
            // without otp form
            formData($(form), newRequest, resp.responseJson.refNo);
          }
        } catch (error) {
          console.error(error);
        }
      }
      else {
        onSubmitDatalayer($(form), request.mobileNo, request.email, request.cityName, resp.responseJson.refNo);
      }
    }
    catch (error) {
      console.dir(error)
    }
    switch (request.redirection) {
      case 'thank-you-comp':
        if ($("#main-form-comp").length) {
          $("#thank-you-comp").parent().removeClass("d-none");
          $("#main-form-comp").parent().addClass("d-none");
        } else {
          $("#thanks-you-comp").show();
          $("#home-buyer-form-wrapper").hide();
        }
        break;
      default:
        if (request.otpType == "verify") {
          if (resp.status == "SUCCESS") {
            $(form).trigger("reset");
            window.location.href = request.redirection;
          } else if (request.otpType == "verify" && resp.status == "FAILURE") {
            try {
              invalidFormData(form)
            } catch (err) {
              console.warn(err);
            }

            $(form).find('[name="otpValue"]').next().text(resp.errorMessage);
            if(form.attr('name')=="new-campaign-form")
            {
              $('.error-section .error-txt').text(resp.errorMessage);
            }
          }
        } else {
          $(form).trigger("reset");
          window.location.href = request.redirection;
        }
        break;
    }
  }
  try {
    if ($(form).parents('.form-one-insta-call').length > 0 || $(form).parents('.form-two-get-quote').length > 0) {
      if (request.residentType.toLowerCase() == "nri") {
        var residentialStatus = 'nri';
        onSubmitDatalayer($(form), request.mobileNo, request.email, request.cityName, resp.responseJson.refNo, request.propertyName, residentialStatus, "");
      }
      else {
        var residentialStatus = 'indian';
        onSubmitDatalayer($(form), request.mobileNo, request.email, request.cityName, resp.responseJson.refNo, request.propertyName, residentialStatus, request.cust_pincode);
      }
    }
  } catch (error) {
    console.warn(error)
  }
  submit.style.opacity = 1.0;
  submit.disabled = false;
}