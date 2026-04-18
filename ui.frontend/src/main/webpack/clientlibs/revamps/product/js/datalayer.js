import { pushData } from "../../../adobeDatalayer/js/pushData";
import { pageName, pageCategory, pageSubCategory, languageSelect, pgloadtime } from "../../../adobeDatalayer/js/pageParams";

//Product Info card banner button
$('.product-info .anchor-btn-link').on('click', function () {
    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr('href');
    let bannerName = $('.product-info').find('.cmp-text h1').text().trim().replace(/ /g, "_").toLowerCase();

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": "top_banner:" + bannerName,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

//Product Tab slider
export function productSliderTab(link) {
    var linkName;
    if (link.classList.contains('more-items')) {
        linkName = link.children[0].innerText.trim().replace(/ /g, "_").toLowerCase();
    } else {
        linkName = link.text.trim().replace(/ /g, "_").toLowerCase();
    }
    let linkType = "link";
    let linkHref = '#';

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": "menu_link",
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
}

// Key Features slider dots datalayer
$('.key-features-slider').on('afterChange', function (event, slick, currentSlide) {
    document.querySelector('.key-features-slider .cmp-container .slick-dots li button').addEventListener('click', slickDots(this));
});

function slickDots(dots) {
    var dotButtons = Object.values(dots.children[0].children[1].children)
    dotButtons.forEach(function (dotButton) {
        dotButton = dotButton.children[0];
        if (dotButton.parentElement.classList.contains('slick-active')) {
            let linkName = dotButton.innerText.trim().replace(/ /g, "_").toLowerCase();
            let linkType = "button";
            let linkHref = '';
            let linkPosition = dotButton.closest('.key-features-slider').previousElementSibling.children[0].children[0].innerText.trim().replace(/ /g, "_").toLowerCase();


            let eventObjData = {
                "linkInfo": {
                    "linkName": linkName,
                    "linkType": linkType,
                    "linkPosition": linkPosition,
                    "linkhref": linkHref ? linkHref : ''
                }
            };

            pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
        }
    })
}

// Interest Rates - Click Here
$('.arrow-anchor').on('click', function () {
    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr('href');
    let linkPosition;
    if ($(this).parents('.experiencefragment').length > 0) {
        linkPosition = $(this).parents('.experiencefragment').siblings('.product-title-common').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
    } else {
        linkPosition = $(this).parents('.two-columns-table').siblings('.product-title-common').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();
    }


    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
})

// Get a custom quote
export function customQuote(quote) {
    let linkName = quote.text.trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = '#';
    let linkPosition = quote.closest(".inner-box-container").children[0].children[0].children[0].children[0].innerText.trim().replace(/ /g, "_").toLowerCase();

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
}

// Red Tabs
$(".dropdown-tabs .cmp-tabs__tab").off('click');
$(".dropdown-tabs .cmp-tabs__tab").on("click", function () {

    let linkName = $(this).find(".tab-title").text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "tab";
    let linkHref = "";
    let linkPosition = $(this).parents('.dropdown-tabs').siblings('.product-title-common').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Red Panel anchor tags
$(".dropdown-tabs:not(.no-calculator-tabs-anchor) .cmp-tab__panel a").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr('href');
    let linkPosition = $(this).parents('.dropdown-tab-panels').siblings().find('.tab-active').text().trim().replace(/ /g, "_").toLowerCase();

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Red Panel anchor tags
$(".red-check-two-column a").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr('href');
    let linkPosition = $(this).parents('.red-check-two-column').siblings('.product-title-common ').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();


    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});


// View more button
export function viewMoreProductPage(viewbutton) {
    let linkName = viewbutton.text.trim().replace(/ /g, "_").toLowerCase();
    let linkType = "button";
    let linkHref = '';
    let linkPosition = 'menu_link';

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
}

// Accordion
export function accordionNewDataLayer(linkName, sectionName) {

    let linkType = "link";
    let linkHref = "";

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": sectionName,
            "linkhref": linkHref
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
}

// Stepper
$(".stepper-tab").on("click", function () {

    let linkName = $(this).children('.stepper-tab-link').text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr('href');
    let linkPosition = $(this).parents('.stepper-slider').siblings('.product-title-common ').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Stepper Description
$(".stepper-description a").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr('href');
    let linkPosition = $(this).parents('.cmp-text').children('h3').text().trim().replace(/ /g, "_").toLowerCase();

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Why Apply for a home loan anchor tags
$(".why-apply-home-loan a").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr('href');
    let linkPosition = $(this).parents('.cmp-text').children('h3').text().trim().replace(/ /g, "_").toLowerCase();

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Why Apply for a home loan button tags
$(".why-apply-home-loan + .btn-align-center a").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr('href');
    let linkPosition = $(this).parents('.btn-align-center').siblings('.why-apply-home-loan').find('h3').text().trim().replace(/ /g, "_").toLowerCase();

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Red Shadow card anchor tags
$(".red-shadow-card a").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr('href');
    let linkPosition = $(this).parents('.cmp-teaser__content').children('.cmp-teaser__pretitle').text().split('.')[1].trim().replace(/ /g, "_").toLowerCase();

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Related Videos
$(".related-videos").on("click", function () {

    let linkName = $(this).find('.cmp-teaser__description a').text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = "#";
    let linkPosition = $(this).parents('.articles-videos').siblings('.product-title-common').find('.cmp-title__text').text().trim().replace(/ /g, "_").toLowerCase();


    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});

// Terms and Condition anchor tags
$(".terms-and-condition .rte-wrap a").on("click", function () {

    let linkName = $(this).text().trim().replace(/ /g, "_").toLowerCase();
    let linkType = "link";
    let linkHref = $(this).attr('href');
    let linkPosition = $(this).parents('.terms-and-condition').siblings().find('.tab-active').text().trim().replace(/ /g, "_").toLowerCase();

    let eventObjData = {
        "linkInfo": {
            "linkName": linkName,
            "linkType": linkType,
            "linkPosition": linkPosition,
            "linkhref": linkHref ? linkHref : ''
        }
    };

    pushData("click", pageName, pageCategory, pageSubCategory, languageSelect, eventObjData);
});