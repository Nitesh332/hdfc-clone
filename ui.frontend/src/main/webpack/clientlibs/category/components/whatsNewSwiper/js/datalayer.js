import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded",function()
{
    let madeEasyCard = document.querySelectorAll(".madeeasy-container .teaser  .cmp-teaser__action-container .cmp-teaser__action-link");
    madeEasyCard.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.teaser').querySelector('.whatsnew-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
            let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "card";
            let icidValue = "website_organic_" + linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
})