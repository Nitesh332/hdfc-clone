import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener("DOMContentLoaded",function()
{
    let msmeXpresswayBtn = document.querySelectorAll(".argi-new-teaser .cmp-teaser__action-container .cmp-teaser__action-link");
    msmeXpresswayBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.argi-new-teaser').querySelector('.cmp-teaser__description .section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_whatsnew_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_whatsnew_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
})