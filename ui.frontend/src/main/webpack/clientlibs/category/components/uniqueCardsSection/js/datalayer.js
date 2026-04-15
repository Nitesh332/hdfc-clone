import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {

    //suggested cards 

    let suggestedCards = document.querySelectorAll(".ourcardSuits-sec .btn_wrap a");
    suggestedCards?.forEach(function (link) {
        link.addEventListener("click", function () {
            let linkPosition = link.closest('.uniqueCardsSection').querySelector('.section-head').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            if(link.closest('.uniquecards-wrapper').querySelector('li.active')) {
                let tabPosition = link.closest('.uniquecards-wrapper').querySelector('li.active').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                // let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
                // let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "card";
                let icidValue = "website_organic_comparecards_" + linkPosition + "-" + tabPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_comparecards_" + linkPosition + "-" + tabPosition) : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            }
            else {
                let icidValue = "website_organic_comparecards_" + linkPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_comparecards_" + linkPosition) : '',
                    "linkName": linkName ? linkName : '',
                    "linkType": linkType ? linkType : '',
                };
                passDatalayerValue(datalayerParams, icidValue);

            }
        })
    });

    //for by default card
    let byDefaultBtn = document.querySelectorAll(".ourcardSuits-sec .btn-wrap a");
    byDefaultBtn?.forEach(function (link) {
        link?.addEventListener("click", function () {
            let linkPosition = link.closest('.uniqueCardsSection').querySelector('.section-head').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkSubPosition = link.closest('.uniquecards-wrapper').querySelector('li.active').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let icidValue = "website_organic_comparecards_" + linkPosition + "-" + linkSubPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_comparecards_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

})
//for filter button   
export function filterDatalayer(link) {
    let linkPosition = link.closest('.uniqueCardsSection').querySelector('.section-head').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
    let primaryOption = link.closest('.uniqueCardsSection').querySelector('.unique-filterlist .primaryOption').textContent.trim().replace(regex, '').toLowerCase();
    let linkType = link.getAttribute('href') ? 'link' : 'button';
    let linkName;
    // let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
    let icidValue = "website_organic_comparecards_filter_" + linkPosition + "_" + primaryOption +  ":" + linkType + ":" + linkName;
    let datalayerParams = {
        "link": link ? link : '',
        "linkPosition": linkPosition ? ("website_organic_comparecards_filter_" + linkPosition + "_" + primaryOption ) : '',
        "linkName": linkName ? linkName : 'filter',
        "linkType": linkType ? linkType : ''
    };
    passDatalayerValue(datalayerParams, icidValue);
}

// 
export function compareCards(link) {
    let linkPosition = link.closest('.uniqueCardsSection').querySelector('.section-head').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
    let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
    let linkType = link.getAttribute('href') ? 'link' : 'button';
    if (link.closest('.uniquecards-wrapper').querySelector('li.active')) {
        let tabPosition = link.closest('.uniquecards-wrapper').querySelector('li.active').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
        let icidValue = "website_organic_comparecards_" + linkPosition + "-" + tabPosition + ":" + linkType + ":" + linkName;
        let datalayerParams = {
            "link": link ? link : '',
            "linkPosition": linkPosition ? ("website_organic_comparecards_" + linkPosition + "-" + tabPosition) : '',
            "linkName": linkName ? linkName : '',
            "linkType": linkType ? linkType : '',
        };
        passDatalayerValue(datalayerParams, icidValue);
    }
    else {
        let icidValue = "website_organic_comparecards_" + linkPosition + ":" + linkType + ":" + linkName;
        let datalayerParams = {
            "link": link ? link : '',
            "linkPosition": linkPosition ? ("website_organic_comparecards_" + linkPosition) : '',
            "linkName": linkName ? linkName : '',
            "linkType": linkType ? linkType : '',
        };
        passDatalayerValue(datalayerParams, icidValue);

    }
}


    let comparwClearBtn = document.querySelectorAll(".comparePopUp .compare-btns .compare-clear");
    comparwClearBtn?.forEach(function (link) {
        link.addEventListener("click", function () {
            let linkPosition = link.closest('.comparePopUp').parentElement.querySelector(".uniqueCardsSection").querySelector('.section-head').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let singleCardArray = link.closest('.comparison-wrap').querySelectorAll('.card-desc .card-title');
            let cardsTitles = Array.from(singleCardArray).map(el => el.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase()).join('|');
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_comparecards_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_comparecards_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
                "products": cardsTitles ? cardsTitles : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });


    
    let compareCard = document.querySelectorAll(".comparePopUp .compare-btns .compare-redirection");
    compareCard?.forEach(function (link) {
        link.addEventListener("click", function () {
            let linkPosition = link.closest('.comparePopUp').parentElement.querySelector(".uniqueCardsSection").querySelector('.section-head').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let singleCardArray = link.closest('.comparison-wrap').querySelectorAll('.card-desc .card-title');
            let cardsTitles = Array.from(singleCardArray).map(el => el.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase()).join('|');
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_comparecards_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
                "products": cardsTitles ? cardsTitles : '',
            };
            passDatalayerValue(datalayerParams);
        })
    });
