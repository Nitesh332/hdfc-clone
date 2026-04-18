
import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

// Banner

$('.banner-new .detail-text a').on('click', function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "banner";
    var linkPosition = $(this).parents('.detail-text').find('.title').text().trim().replace(/ /g, "_").toLowerCase();
    var linkHref = $(this).attr('href');

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": "top_banner:" + linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

    var isInstantCall = $(this).parents('.form-one-insta-call-click')

    if (isInstantCall.length > 0) {
        var formName = isInstantCall.siblings().find('[name=for-datalayer-formname]').val().trim().replace(/ /g, "_").toLowerCase();
      
        var formId = isInstantCall.siblings().find('[name=for-datalayer-formid]').val().trim().replace(/ /g, "-").toLowerCase();
        eventObjData = {
            "formInfo": {
                "formName": formName,
                "formId": formId,
            },
        };

        localStorage.setItem('formInfo', JSON.stringify(eventObjData['formInfo']))
        setTimeout(() => {
            pushData("formload", pageName + ":" + formName, formName, pageName + ":" + formName, languageSelect, eventObjData);
        }, 1000)
    }
})

$(".banner-new-section .image-text a img").on('click', function () {
    var linkName = $(this).attr('alt').trim().replace(/ /g, "_").toLowerCase();
    var linkType = "banner";
    var linkPosition = $(this).parents('a').attr('title').trim().replace(' - ', '_').toLowerCase().replace(/ /g, "_");
    var linkHref = $(this).parents('a').attr('href');

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": "top_banner:" + linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    var isInstantCallWrap = $(this).parents('.homepage-instant-call-back')
    if (isInstantCallWrap.length > 0) {
        var formName = isInstantCallWrap.siblings().find('[name=for-datalayer-formname]').val().trim().replace(/ /g, "_").toLowerCase();
        var formId = isInstantCallWrap.siblings().find('[name=for-datalayer-formid]').val().trim().replace(/ /g, "-").toLowerCase();
        eventObjData = {
            "formInfo": {
                "formName": formName,
                "formId": formId,
            },
        };

        localStorage.setItem('formInfo', JSON.stringify(eventObjData['formInfo']))
        setTimeout(() => {
            pushData("formload", pageName + ":" + formName, formName, pageName + ":" + formName, languageSelect, eventObjData);
        }, 1000)
    }
})

// Explore more products
$('#explore-more-btn').on('click', function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = 'top_menu_link';
    var linkHref = $(this).attr('href');
    var productType = $('.product-category-active').text().trim().replace(/ /g, "_").toLowerCase();
    var productName = $('.product-name-active').text().trim().replace(/ /g, "_").toLowerCase();

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
        "userInfo": {
            "productType": productType,
            "productName": productName
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

// Explore more products
$('.instant-home-loan .instant-apply').on('click', function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = 'top_menu_link';
    var linkHref = $(this).attr('href');

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})