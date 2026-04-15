import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded",function()
{
    let bannerCards = document.querySelectorAll(".card-perks .cmp-teaser__action-container .cmp-teaser__action-link");
    bannerCards.forEach(function (link,index) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.card-perks').querySelector('.cp-content_title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let carousalPosition = index+1;
            let linkSubPosition = carousalPosition ? "banner-" + carousalPosition : "card";
            let icidValue = "website_organic_swiper_" + linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_swiper_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })


})