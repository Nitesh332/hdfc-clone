
import { pushData } from '../../adobeDatalayer/js/pushData';
import { pageName, pageCategory, pageSubCategory, languageSelect } from "../../adobeDatalayer/js/pageParams";

//Product Banner 
$("#pdp-quote-btn").on("click", function () {

    var linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    var bannerName = $(".product-banner .cmp-teaser__description h5").text().trim().replace(/ /g, "_").toLowerCase();
    var linkType = "button";
    var linkPosition = "top_banner:" + bannerName;
    var linkHref = "";
    var quoteAmt = $("#pdp-quote-inp").val();

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
        "userInfo": {
            "loanAmount": quoteAmt
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);

    var eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        },
        "userInfo": {
            "loanAmount": quoteAmt
        },
        "formInfo": {
            "formName": $('[name=pdp-getquote-datalayer]').val().trim(),
            "formId": $('[name=pdp-getquote-datalayer]').attr('id').trim()
        }
    };

    localStorage.setItem('formInfo', JSON.stringify(eventObjData['formInfo']))
    setTimeout(() => {
        pushData("formload", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    }, 1000)
});

//Product Tab Scroller 
$(".slider-tabs-list .slider-tab-link").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": "menu_link",
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

//Apply Now Btn
$(".tab-btn-flex .red-arrow-btn").off("click");
$(".tab-btn-flex .red-arrow-btn").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": "menu_link",
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

//Plan your home
$(".commercial-btn").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": "loan_details",
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

export function calculatorTabs() {
    //Calculator Tabs
    $(".calculator-tabs .cmp-tabs__tab").on("click", function () {

        let linkName = $(this).find(".tab-title").text().trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        let linkHref = "";

        let eventObjData = {
            "linkInfo": {
                "linkName": linkName,
                "linkType": linkType,
                "linkPosition": "calculators",
                "linkhref": linkHref ? linkHref : ''
            }
        };

        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    });
}

export function videoDataLayer() {
    $(".related-videos").on("click", function () {

        let linkName = $(this).find('.cmp-teaser__description').text().trim().replace(/ /g, "_").toLowerCase();
        let linkType = "link";
        let linkHref = "#";

        let eventObjData = {
            "linkInfo": {
                "linkName": linkName,
                "linkType": linkType,
                "linkPosition": "videos",
                "linkhref": linkHref ? linkHref : ''
            }
        };

        pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
    });
}


// plan your home
$(".primary-applicant-card .cmp-teaser .cmp-teaser__content .cmp-teaser__action-link").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": "loan_details",
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

$(".calc-page-tabs-list .calc-page-tab .calc-page-tab-link").on("click", function (e) {
    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr("href");

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": "menu_link",
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});