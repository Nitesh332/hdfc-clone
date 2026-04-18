import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

$('.loan-for-home-teaser .cmp-teaser__action-link').on('click', function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var bannerName = $(this).parents('.cmp-teaser__action-container').siblings('.cmp-teaser__title').children('.cmp-teaser__title-link').text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "banner:" + bannerName;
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
})

$('.types-of-loans .cmp-teaser__action-link').on('click', function(){
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var bannerName = $(this).parents('.cmp-teaser__action-container').siblings('.cmp-teaser__pretitle').text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = "banner:" + bannerName;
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
})

$('.form-one-insta-call-click .cmp-teaser__action-link').on('click', function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "banner";
    var linkPosition = $(this).parents('.cmp-teaser__content').find('.cmp-teaser__description h1').text().trim().replace(/ /g, "_").toLowerCase();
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
    if(isInstantCall.length > 0){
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
        },1000)
    }
})