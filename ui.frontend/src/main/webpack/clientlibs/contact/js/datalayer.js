import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect, pgloadtime } from "../../adobeDatalayer/js/pageParams";

$(".track-status-btn").on("click", function () {

    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "form:service_request_form";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Grievance
$(".grievance-btn").on("click", function () {

    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "grievance_redressal";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Locate Us
$("#locate-us-datalayer p a").on("click", function () {

    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "hdfc_home_loan_offices";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

$(".branch-phone p b a").on("click", function () {

    var linkName = $(this).text().trim().replaceAll('-', '');
    var linkName = linkName.replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "hdfc_registered_&_corporate_office";
    var linkHref = $(this).attr("href");
    var location = $(this).parents('.direction').siblings('.branch-name').text().trim().replace(/ /g, "_").toLowerCase();

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

$(".direction-office").on("click", function () {

    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "hdfc_home_loan_offices";
    var linkHref = $(this).attr("href");
    var location = $(this).parents('.locate-us-cards').find('.branch-name').clone().children().remove().end().text().trim().replace(/ /g, "_").toLowerCase();

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
        "userInfo": {
            "location": location
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

$('.deposit-links-wrap .image-text a').on('click', function(){
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "menu_link"
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    }

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

$('.interest-tabs .cmp-tabs__tab').on('click', function(){
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "tab";
    var linkPosition = $(this).parents('.interest-tabs').closest('.responsivegrid').siblings().find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    }

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

$('.download-forms-wrapper .pdfs-list li').on('click', function(){
    var linkName = $(this).children('.pdf-item').text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = $(this).parents('.deposits-form-page').siblings('.subtext-form-centre').find('.cmp-text p').text().trim().replace(/ /g, "_").toLowerCase();
    var linkHref = $(this).children('.pdf-item').attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName.replaceAll('-','_'),
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    }

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

$('.pdf-list .pdf-file a').on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");
  
    let eventObjData = {
      "linkInfo": {
        "linkName": linkName,
        "linkType": linkType,
        "linkPosition": "customer_communication",
        "linkhref": linkHref
      }
    };
  
    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
  });