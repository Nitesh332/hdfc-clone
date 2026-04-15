import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded",function()
{
    let bannerCards = document.querySelectorAll(".detailed-accordion .btn-viewmore .cmp-button-cta");
    bannerCards.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.detailed-accordion').querySelector('.cmp-title__text').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
})