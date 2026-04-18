import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

$(".campaign-tab >.cmp-tabs >.cmp-tabs__tablist >.cmp-tabs__tab").on("click", function (e) {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "menu_link";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});


$(".anchor-btn >.anchor-btn-wrap >.red-static-anchor-btn").on("click", function (e) {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "button";
    var linkPosition = "interest_rates";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});



$(".campaign-faq-accordion >.cmp-accordion >.cmp-accordion__item").on("click", function (e) {
    var linkName = $(this).children('.cmp-accordion__header').children('.cmp-accordion__button').find('.cmp-accordion__title').text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "button";
    var linkPosition = "faqs";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

$('.tab-red-contact-me-btn').on('click', function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "interest_rates";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }, 
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

$('.webform-confirmation .links a').on('click', function(){
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "thank_you";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }, 
    };

    pushData("click", pageName, JSON.parse(localStorage.pagesubcategory), pageSubCategory, languageSelect, eventObjData);
    localStorage.removeItem('pagesubcategory')

})


$('.calc-apply-online.s2').on('click', function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = JSON.parse(localStorage.calculatorType);
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
        "userInfo": JSON.parse(localStorage.userobjcalculator)
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    localStorage.removeItem('userobjcalculator')
    localStorage.removeItem('calculatorType')
})

$('.campaign-qna-text-container p a').on('click', function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "footer";
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

$('.campaign-footer a').off('click')
$('.campaign-footer a').on('click', function(){
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "footer";
    var linkHref = $(this).attr("href");
    
    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})