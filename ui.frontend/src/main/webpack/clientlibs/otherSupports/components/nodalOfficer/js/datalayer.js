import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded",function()
{
    let getInstantbtn = document.querySelectorAll(".nodal-officer-container .nodal-officer-teaser .cmp-teaser__action-container .cmp-teaser__action-link");
    getInstantbtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.nodal-officer-teaser').querySelector('.cp-content_title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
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