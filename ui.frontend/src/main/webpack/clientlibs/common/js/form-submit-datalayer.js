import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

export function formData(formEl, requestData, leadId) {

    var formName = JSON.parse(localStorage.formname);
    var formId = $(formEl).find('#datalayer-form-id').val();
    var linkName = $(formEl).find('[type=submit]').text().trim().replace(/ /g, '_').toLowerCase();
    var linkType = "button";
    var linkPosition = "form:" + formName;
    var linkHref = '';

    if ($(formEl).parents('.second-form-otp').length > 0) {
        linkPosition = "otp:" + pageSubCategory
    }

    if (formName == 'dsa_form') {
        var location = $(formEl).find('[name=to] option:selected').text().trim().replace(/ /g, '_').toLowerCase();
    }

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
        "formInfo": {
            "formName": formName,
            "formId": formId
        },
        "userInfo": {
            "name": requestData.name == undefined ? '' : requestData.name,
            "emailId": requestData.email == undefined ? '' : requestData.email,
            "mobileNumber": requestData.mobileNo == undefined ? '' : requestData.mobileNo,
            "pincode": requestData.cust_pincode == undefined ? '' : requestData.cust_pincode,
            "countryName": requestData.countryName == undefined ? '' : requestData.countryName,
            "location": requestData.cityName == undefined ? '' : requestData.cityName,
            "existingCustomer": requestData["existing-customer"] == undefined ? '' : requestData["existing-customer"],
            "propertySelected": requestData.prop_selected == undefined ? '' : requestData.prop_selected,
            "employmentType": requestData.occupation == undefined ? '' : requestData.occupation,
            "propertyLocation": requestData.propertyName == undefined ? '' : requestData.propertyName,
            "residentialStatus": requestData.residentialStatus == undefined ? '' : requestData.residentialStatus,
            "productName": requestData.CUST_PRODUCT_TYPE == undefined ? requestData.loan_type == undefined ? '' : requestData.loan_type.trim().replaceAll('-', '_').toLowerCase() : requestData.CUST_PRODUCT_TYPE.trim().replaceAll('-', '_').toLowerCase(),
            "serviceType": requestData.hdfc_dash_case_type_c == undefined ? '' : requestData.hdfc_dash_case_type_c,
            "inquiryType": requestData.hdfc_dash_category_c == undefined ? '' : requestData.hdfc_dash_category_c,
            "inquirySubCategory": requestData.hdfc_dash_sub_category__c == undefined ? '' : requestData.hdfc_dash_sub_category__c,
            "monthlyIncome": requestData["monthly-income"] == undefined ? '' : requestData["monthly-income"],
            "leadId": leadId
        }
    };

    if (formName == 'dsa_form') {
        eventObjData.userInfo.location = location;
    }

    // callForNewLoanThankYou(eventObjData)
    localStorage.setItem('thankyouload', JSON.stringify(eventObjData))
    localStorage.setItem('pagesubcategory', JSON.stringify(pageSubCategory))
    localStorage.setItem('language', JSON.stringify(languageSelect))

    if ($(formEl).parents('.second-form-otp').length > 0) {
        pushData("leadsubmitted", pageName + ":otp_verification", pageCategory, pageSubCategory, languageSelect, eventObjData);
    } else if (eventObjData.userInfo.existingCustomer == "yes") {
        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    }
    else {
        pushData("leadsubmitted", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    }
}

// Form field error datalayer

export function invalidFormData(formEl) {

    if ($(formEl).parents('.form-one-insta-call').length > 0 || $(formEl).parents('.form-two-get-quote').length > 0) {
        var formName = JSON.parse(localStorage.formInfo).formName;
        var formId = JSON.parse(localStorage.formInfo).formId;
    } else {
        var formName = JSON.parse(localStorage.formname);
        var formId = $(formEl).find('#datalayer-form-id').val();
    }
    var linkName = $(formEl).find('[type=submit]').text().trim().replace(/ /g, '_').toLowerCase();
    var linkType = "button";
    var linkPosition = "form:" + formId + ":" + formName;
    var linkHref = '';

    var textLabel;

    if ($(formEl).closest('.service-tabs').length > 0) {
        textLabel = ($('#hl-existing-yes .form-text-extended:visible .cmp-form-text__label ,#hl-existing-yes .form-options-extended:visible .cmp-form-options__label, .form-options-extended.partnership-checkbox:visible .cmp-form-options__legend')).toArray();
    }
    else if ($(formEl).find('.form-text-extended:visible .cmp-form-text__label').length <= 0) {
        textLabel = ($(formEl).find('.form-text-extended:visible .cmp-form-text__text , .form-options-extended:visible .cmp-form-options__field--drop-down, .form-options-extended:visible .cmp-form-options__legend')).toArray();
    }
    else {
        textLabel = ($(formEl).find('.form-text-extended:visible .cmp-form-text__label , .form-options-extended:visible .cmp-form-options__label, .form-options-extended:visible .cmp-form-options__legend')).toArray();
    }

    var messageArray = []

    if ($(formEl).find('.form-text-extended:visible .cmp-form-text__label').length <= 0) {
        textLabel.forEach(function (labelMessage) {
            if (!labelMessage.parentElement.classList.contains('valid')) {
                if (labelMessage.classList.contains('cmp-form-options__field--drop-down')) {
                    var message = labelMessage.querySelector('option').innerText.trim().replace(/ /g, '_').toLowerCase();
                }
                else {
                    if (labelMessage.classList.contains('cmp-form-text__text')) {
                        var message = labelMessage.getAttribute('placeholder').trim().replace(/ /g, '_').toLowerCase();
                    }
                }
                if (labelMessage.parentElement.querySelector('.error-txt').innerText.includes('valid') || labelMessage.parentElement.querySelector('.error-txt').innerText.includes('invalid')) {
                    messageArray.push(message + ":not_valid");
                } else if (labelMessage.parentElement.classList.contains('cmp-form-options--drop-down') || labelMessage.parentElement.classList.contains('cmp-form-options--radio')) {
                    if (labelMessage.parentElement.querySelector('.cmp-form-options__field--radio[name=consent_content]')) {
                        message = labelMessage.innerText.trim().replace(/ /g, '_').toLowerCase();
                        messageArray.push(message + ":not_checked");
                    } else {
                        messageArray.push(message + ":not_selected");
                    }
                }
                else {
                    messageArray.push(message + ":not_entered");
                }
            }
        })
    } else {
        textLabel.forEach(function (labelMessage) {
            if (!labelMessage.parentElement.classList.contains('valid') && labelMessage.innerText != ' ') {
                var message = labelMessage.innerText.replace('*', '')
                message = message.trim().replace(/ /g, '_').toLowerCase();
                message = message.replaceAll('.', '');
                if (labelMessage.parentElement.querySelector('.error-txt').innerText.includes('valid') || labelMessage.parentElement.querySelector('.error-txt').innerText.includes('invalid')) {
                    messageArray.push(message + ":not_valid");
                } else if (labelMessage.parentElement.classList.contains('cmp-form-options--drop-down') || labelMessage.parentElement.classList.contains('cmp-form-options--radio') && !labelMessage.parentElement.querySelector('.cmp-form-options__field--radio[name=consent_content]')) {
                    messageArray.push(message + ":not_selected");
                } else if (labelMessage.parentElement.querySelector('.cmp-form-options__field--checkbox') || labelMessage.parentElement.querySelector('.cmp-form-options__field--radio[name=consent_content]')) {
                    messageArray.push(message + ":not_checked");
                }
                else {
                    messageArray.push(message + ":not_entered");
                }
            }
        })
    }
    messageArray = messageArray.join('|');

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
        "formInfo": {
            "formName": formName,
            "formId": formId,
            "formErrorName": messageArray,
            "formErrorType": "form_field_error",
        },
    };

    if ($(formEl).parents('.form-one-insta-call').length > 0 || $(formEl).parents('.form-two-get-quote').length > 0){
        pushData("formfailure", pageName + ":" + formName, formName, pageName + ":" + formName, languageSelect, eventObjData)
    }
    else{
        pushData("formfailure", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData)
    }
}

// Form field error datalayer ends

export function onSubmitOtp(formEl, requestData) {

    var formName = JSON.parse(localStorage.formname);
    // var formId = $(formEl).find('#datalayer-form-id').val();
    var linkName = $(formEl).find('[type=submit]').text().trim().replace(/ /g, '_').toLowerCase();
    var linkType = "button";
    var linkPosition = "form:" + formName;
    var linkHref = '';

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
        "userInfo": {
            "name": requestData.name == undefined ? '' : requestData.name,
            "emailId": requestData.email == undefined ? '' : requestData.email,
            "mobileNumber": requestData.mobileNo == undefined ? '' : requestData.mobileNo,
            "pincode": requestData.cust_pincode == undefined ? '' : requestData.cust_pincode,
            "countryName": requestData.countryName == undefined ? '' : requestData.countryName,
            "location": requestData.cityName == undefined ? '' : requestData.cityName,
            "existingCustomer": requestData["existing-customer"] == undefined ? '' : requestData["existing-customer"],
            "propertySelected": requestData.prop_selected == undefined ? '' : requestData.prop_selected,
            "employmentType": requestData.occupation == undefined ? '' : requestData.occupation,
            "propertyLocation": requestData.propertyName == undefined ? '' : requestData.propertyName,
            "residentialStatus": requestData.residentialStatus == undefined ? '' : requestData.residentialStatus,
            "productName": requestData.CUST_PRODUCT_TYPE == undefined ? requestData.loan_type == undefined ? '' : requestData.loan_type.trim().replaceAll('-', '_').toLowerCase() : requestData.CUST_PRODUCT_TYPE.trim().replaceAll('-', '_').toLowerCase(),
            "serviceType": requestData.hdfc_dash_case_type_c == undefined ? '' : requestData.hdfc_dash_case_type_c,
            "inquiryType": requestData.hdfc_dash_category_c == undefined ? '' : requestData.hdfc_dash_category_c,
            "inquirySubCategory": requestData.hdfc_dash_sub_category__c == undefined ? '' : requestData.hdfc_dash_sub_category__c,
            "monthlyIncome": requestData["monthly-income"] == undefined ? '' : requestData["monthly-income"],
        }
    };

    // callForNewLoanThankYou(eventObjData)
    localStorage.setItem('thankyouload', JSON.stringify(eventObjData))
    localStorage.setItem('pagesubcategory', JSON.stringify(pageSubCategory))
    localStorage.setItem('language', JSON.stringify(languageSelect))

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    onOtpLanding(eventObjData)
}

function onOtpLanding(eventObjData) {
    var eventObjData = {
        "userInfo": eventObjData.userInfo
    }
    setTimeout(() => {
        pushData("landed", pageName + ":otp_verification", pageCategory, JSON.parse(localStorage.formname), languageSelect, eventObjData);
    }, 1000)
}

export function resendOtp(resendClicked) {
    var linkName = resendClicked.textContent.trim().replace(/ /g, '_').toLowerCase();
    var linkType = "link";
    var linkPosition = "otp";
    var linkHref = '';

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
    }
    pushData("click", pageName + ":otp_verification", pageCategory, JSON.parse(localStorage.formname), languageSelect, eventObjData);
}

export function prevOtpScreen(isClicked) {
    var linkName = isClicked.textContent.trim().replace(/ /g, '_').toLowerCase();
    var linkType = "link";
    var linkPosition = "otp";
    var linkHref = '';

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
    }
    pushData("click", pageName + ":otp_verification", pageCategory, JSON.parse(localStorage.formname), languageSelect, eventObjData);
}

export function onSubmitDatalayer(form, mobileNumber, emailId, location, leadId, propertyLocation, residentialStatus, pincode) {
    if (form.attr('id') == 'buyersGuideFormSubmit') {
        var formName = $('[name=buyers_guide_form]').val();
        var formId = $('[name=buyers_guide_form]').attr('id');
        var linkName = form.find('#apply-online-btn').text();
    } else {
        var formName = JSON.parse(localStorage.formInfo).formName;
        var linkName = form.find(".cmp-form-button")[0].textContent;
        var formId = JSON.parse(localStorage.formInfo).formId;
    }

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": "button",
            "linkPosition": "form:" + formId + ":" + formName,
            "linkhref": ""
        },
        "formInfo": {
            "formName": formName,
            "formId": formId
        },
        "userInfo": {
            "mobileNumber": shaFunc.encr(mobileNumber),
            "emailId": shaFunc.encr(emailId),
            "location": location == undefined ? '' : location,
            "leadId": leadId  == undefined ? '' : leadId,
            "propertyLocation": propertyLocation  == undefined ? '' : propertyLocation,
            "pincode": pincode  == undefined ? '' : pincode,
            "residentialStatus": residentialStatus  == undefined ? '' : residentialStatus,
            "leadId": leadId == undefined ? '' : leadId
        }
    };

    if (form.attr('id') == 'buyersGuideFormSubmit') {
        eventObjData.userInfo.loanAmount = $('#apply-online-inp').val()
    }

    pushData("leadsubmitted", pageName + ":" + formName, formName, pageName + ":" + formName, languageSelect, eventObjData);

    if (form.parents('.form-two-get-quote').length > 0 && sessionStorage.thankyouPopup == undefined || sessionStorage.thankyouPopup == 'false') {
        setTimeout(() => {
            onSubmitLoadDatalayer(formName)
        }, 1000);
    } else {
        setTimeout(() => {
            onSubmitThankYouLoadDatalayer(eventObjData, formName)
        }, 1000)
    }
}

function onSubmitLoadDatalayer(formName) {
    pushData("landed", pageName + ":select_quote:" + formName, formName + ":loan_options", pageName + ":" + formName, languageSelect);
}

function onSubmitThankYouLoadDatalayer(eventObjData, formName) {
    var eventObjData = {
        "formInfo": eventObjData.formInfo,
        "userInfo": eventObjData.userInfo
    }
    pushData("thankyouload", pageName + ":thankyou:" + formName, formName + ":thankyou", pageName + ":" + formName, languageSelect, eventObjData);
}