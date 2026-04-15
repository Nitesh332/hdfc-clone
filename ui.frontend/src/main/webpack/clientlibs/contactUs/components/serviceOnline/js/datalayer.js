import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded",function()
{
    let corporateBtn = document.querySelectorAll(".service-online .service-online-row .service-online-item .cmp-teaser .cmp-teaser__link");
    corporateBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.service-online').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.querySelector(".pd-loveoffer-title").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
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