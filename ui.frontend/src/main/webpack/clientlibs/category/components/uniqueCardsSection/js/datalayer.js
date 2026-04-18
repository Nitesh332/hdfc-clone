import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {

    //suggested cards 

    let suggestedCards = document.querySelectorAll(".ourcardSuits-sec .btn_wrap a");
    suggestedCards?.forEach(function (link) {
        link.addEventListener("click", function () {
            let linkPosition = link.closest('.uniqueCardsSection').querySelector('.section-head').innerText.trim().replace(regex, '').toLowerCase();
            let tabPosition = link.closest('.uniquecards-wrapper').querySelector('li.active').innerText.trim().replace(regex, '').toLowerCase();
            let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
            let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "card";
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = linkPosition + "-" + tabPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
                "tabPosition": tabPosition ? tabPosition : ""
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

    //for by default card
    let byDefaultBtn = document.querySelectorAll(".ourcardSuits-sec .btn-wrap a");
    byDefaultBtn?.forEach(function (link) {
        link?.addEventListener("click", function () {
            let linkPosition = link.closest('.uniqueCardsSection').querySelector('.section-head').innerText.trim().replace(regex, '').toLowerCase();
            let linkSubPosition = link.closest('.uniquecards-wrapper').querySelector('li.active').innerText.trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = linkPosition + "-" + linkSubPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

})
//for filter button   
export function filterDatalayer(link) {
    let linkPosition = link.closest('.uniqueCardsSection').querySelector('.section-head').innerText.trim().replace(regex, '').toLowerCase();
    let linkSubPosition = link.closest('.uniqueCardsSection').querySelector('li.active').innerText.trim().replace(regex, '').toLowerCase();
    let linkType = "link";
    let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
    let icidValue = linkPosition + "-" + linkSubPosition + ":" + linkType + ":" + linkName;
    let datalayerParams = {
        "link": link ? link : '',
        "linkPosition": linkPosition ? linkPosition : '',
        "tabPosition": linkSubPosition ? linkSubPosition : "",
        "linkName": linkName ? linkName : 'filter',
        "linkType": linkType ? linkType : ''
    };
    passDatalayerValue(datalayerParams, icidValue);
}