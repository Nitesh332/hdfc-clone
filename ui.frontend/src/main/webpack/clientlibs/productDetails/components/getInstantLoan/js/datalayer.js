import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded",function()
{
    let getInstantbtn = document.querySelectorAll(".getInstantLoan-sec .teaser-Wrap .cmp-teaser__action-container .cmp-teaser__action-link");
    getInstantbtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.teaser-Wrap').querySelector('.teaser-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let newLinkPosition = "website_organic_nudgebanner_" + linkPosition;
            let icidValue = newLinkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": newLinkPosition ? newLinkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
})