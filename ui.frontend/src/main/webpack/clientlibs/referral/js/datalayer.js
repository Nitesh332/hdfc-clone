 import { pushData } from '../../adobeDatalayer/js/pushData';
 import { pageName, pageCategory, pageSubCategory, languageSelect, pgloadtime } from "../../adobeDatalayer/js/pageParams";

//banner button
 $("#reffer-btn").on("click", function(){

    var linkName = $(this).text().trim().replace(/ /g,"_").toLowerCase(); 
    var linkType = "link";
    var linkPosition = "top_banner:"+linkName;
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

//basic form button
$("#referal-basic-details-btn").on("click", function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "button";
    var linkPosition = "form:home_loan_referral_programme";
    var linkHref = $(this).attr("href");
    var location = $(this).parents('.cmp-form').children('.form-text-extended').find('input[name="country"]').val();
    var email = $(this).parents('.cmp-form').children('.form-text-extended').find('input[name="email"]').val();
    var mobileNo = $(this).parents('.cmp-form').children('.form-text-extended').find('input[name="mobilenumber"]').val();
    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref   },
        "userInfo": {
            "location":location,
            "emailId": shaFunc.encr(email),
            "mobileNumber": shaFunc.encr(mobileNo), 
        }          
    };
    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

//resend otp

$(".otp-text a").on("click", function(){
    var linkName = $(this).text().trim().replace(/ /g,"_").toLowerCase(); 
    var linkType = "link";
    var linkPosition = "otp";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

//otp-button

$("#refer-more-options .cmp-form-options__field--radio").on("click", function(){
    var linkName = this.value; 
    var linkType = "button";
    var linkPosition = "refer";
    var linkHref = "";

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref
        }
    };
    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    if(linkName=='no'){
        
       var pageName="home_loan_referral_programme:thank_you";
       var pageCategory="home_loan";
       var pageSubCategory="thank_you";   
        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    }
});

$("#more-faq-referral").on("click", function(){

    var linkName = $(this).text().trim().replace(/ /g,"_").toLowerCase(); 
    var linkType = "link";
    var linkPosition = "faqs";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref,
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});