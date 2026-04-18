import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

$(".home-loan .cmp-teaser__action-link").off("click");
$(".home-loan .cmp-teaser__action-link").on("click", function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = $(this).parents('.home-loan').siblings('.home-loan-title').find('.cmp-title__text').text().split('?')[0].trim().replace(/ /g, "_").toLowerCase();
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    if (localStorage.pagesubcategory) {
        pageCategory = JSON.parse(localStorage.pagesubcategory)
    }
    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

    if ($(this).parents(".teaser.home-loan").hasClass('form-one-insta-call-click')) {
        setTimeout(() => {
            formLoad()
        }, 1000)
    }

})

export function formLoad() {
    var formName = $('#hdfc-click-to-call').val();
    var formId = $('#hdfc-click-to-call').attr('id') && $('#hdfc-click-to-call').attr('id').trim().replaceAll('-', '_').toLowerCase();

    var eventObjData = {
        "formInfo": {
            "formName": formName,
            "formId": formId
        }
    };

    localStorage.setItem('formInfo', JSON.stringify(eventObjData['formInfo']))
    setTimeout(() => {
        pushData("formload", pageName + ":" + formName, formName, pageSubCategory + ":" + formName, languageSelect, eventObjData);
    }, 1000)
}

if ($(".accord-title")) {
    $(".accord-title").off('click');
    $(".accord-title").on("click", function () {
        var linkName = $(this).children().text().trim().replace(/ /g, "_").toLowerCase();
        var bannerName = $(this).parents('.accordion-container').siblings('.one-line-statement').text().trim().replace(/ /g, "_").toLowerCase();
        var linkType = "link";
        var linkPosition;
        var linkHref;
        if ($('.product-page-nri').length > 0) {
            linkPosition = "loans_for_nri:" + bannerName;
        }
        else {
            linkPosition = "banner:" + bannerName
        }

        if ($(this).children('.accord-toggle').hasClass('active')) {
            linkHref = $(this).attr("href");
        } else {
            linkHref = $(this).children('a').attr("href");
        }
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
}

if ($('#nri-quote-btn')) {
    $('#nri-quote-btn').off('click');
    $('#nri-quote-btn').on("click", function (e) {
        var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        var bannerText = $(this).parents('.nri-loan-quote-wrapper').children('.nri-loan-text').text().trim().replace(/ /g, "_").toLowerCase();
        var linkType = "Button";
        var linkPosition = "instant_quote_modal:" + bannerText;
        var linkHref = '';

        var eventObjData = {
            "linkInfo": {
                "linkName": linkName,
                "linkType": linkType,
                "linkPosition": linkPosition,
                "linkhref": linkHref ? linkHref : ''
            }
        };

        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

        var formName = $('[name=get-emi-quote]').val().trim().replace(/ /g, "_").toLowerCase();
        var formId = $('[name=get-emi-quote]').attr('id').trim().replaceAll('-', "_").toLowerCase()

        var eventObjData = {
            "userInfo": eventObjData.userInfo,
            "formInfo": {
                "formName": formName,
                "formId": formId,
            },
        }

        localStorage.setItem('formInfo', JSON.stringify(eventObjData['formInfo']))
        setTimeout(() => {
            pushData("formload", pageName + ":" + formName, formName, pageSubCategory + ":" + formName, languageSelect, eventObjData);
        }, 1000)

    });
}

if ($(".box-link")) {
    $(".box-link").off('click');
    $(".box-link").on("click", function () {
        var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
        var boxText = $(this).parents('.box-data').find('.calculator-description').children().text().trim().replace(/ /g, "_").toLowerCase();
        var linkType = "link";
        var linkPosition = "calculator:" + boxText;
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
}

// Side Ribbon
// $('#request-call-bacl').off('click');
// $('#request-call-bacl').on('click', function () {


// Loan Modal Form Tabs
$('.loan-modal-form-tabs .cmp-tabs__tab').off('click');
$('.loan-modal-form-tabs .cmp-tabs__tab').on('click', function () {
    var formName = JSON.parse(localStorage.formInfo).formName;
    var formId = JSON.parse(localStorage.formInfo).formId;
    var linkType = "button";
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkHref = $(this).attr('href')

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": "form:" + formId + ":" + formName,
            "linkhref": linkHref ? linkHref : ''
        },
    };

    pushData("click", pageName + ":" + formName, formName, pageName + ":" + formName, languageSelect, eventObjData);

})

//Apply Now Btn
$("#thankyou-btn").off("click");
$("#thankyou-btn").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");

    var formName = JSON.parse(localStorage.formInfo).formName
    var formId = JSON.parse(localStorage.formInfo).formId
    var linkPosition = "form:" + formId + ":" + formName

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName + ":thankyou:" + formName, formName + ":thankyou", pageName + ":" + formName, languageSelect, eventObjData);

});

// Recommended Articles
$(".articles-teaser .articles a").off("click")
$(".articles-teaser .articles a").on("click", function () {
    var linkName = $(this).parents('.cmp-teaser__content').find('.cmp-teaser__description p').text().trim().replace(/ /g, "_").toLowerCase() + ":" + $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = $(this).parents('.articles-teaser').siblings('.product-title-common').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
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

// Two cards
$("#get-quote .teaser .cmp-teaser__action-link").on("click", function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    var linkPosition = $(this).parents('.cmp-teaser__content').find('.cmp-teaser__description h3').text().trim().replace(/ /g, "_").toLowerCase();
    var linkHref = $(this).attr("href");

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition.replaceAll('-', '_'),
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

$('.form-two-get-quote-wrap-click, .form-one-insta-call-wrap-click').on('click', function () {
    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "button";
    let linkHref = $(this).attr('href');
    let linkPosition;
    if ($(this).parents('.experiencefragment').length > 0) {
        linkPosition = $(this).parents('.experiencefragment').siblings('.product-title-common').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
    } else if ($(this).parents('.instant-home-loan').length > 0) {
        linkPosition = 'top_menu_link';
    }
    else {
        linkPosition = $(this).parents('.two-columns-table').siblings('.product-title-common').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
    }

    var formName;
    var formId;

    if ($(this).parents('.instant-home-loan').length > 0) {
        formName = $(this).parents('.instant-home-loan').siblings().find('[name=for-datalayer-formname]').val().trim().replace(/ /g, "_").toLowerCase();
        formId = $(this).parents('.instant-home-loan').siblings().find('[name=for-datalayer-formid]').val().trim().replace(/ /g, "_").toLowerCase();
    } else {
        formName = $(this).parents('.experiencefragment').siblings().find('[name=for-datalayer-formname]').val().trim().replace(/ /g, "_").toLowerCase();
        formId = $(this).parents('.experiencefragment').siblings().find('[name=for-datalayer-formid]').val().trim().replace(/ /g, "-").toLowerCase();
    }


    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

    eventObjData = {
        "formInfo": {
            "formName": formName,
            "formId": formId,
        },
    };

    localStorage.setItem('formInfo', JSON.stringify(eventObjData['formInfo']))
    setTimeout(() => {
        pushData("formload", pageName + ":" + formName, formName, pageName + ":" + formName, languageSelect, eventObjData);
    }, 1000);
})

//Home Loan Products
$(".home-loan-product .cmp-teaser__action-link").on("click", function () {
    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var linkSection = $(this).parent().parent().find(".cmp-teaser__pretitle").text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "link";
    // var sectionName = $(this).parent('.home-loan-product').siblings('.homepage-block-title').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
    var linkPosition = linkSection + "_banner";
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

// Calculator tabs wrap
$('.calculator-tabs-wrap .cmp-tabs__tab').on('click', function () {
    var linkName = $(this).children('div').find('.tab-title').text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "button";
    var linkPosition = $(this).parents('.calc-background').siblings('.homepage-common-title').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
    var linkHref = '';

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

$('.eligibility-details-text .cmp-text a').off('click');
$('.eligibility-details-text .cmp-text a').on('click', function () {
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
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})