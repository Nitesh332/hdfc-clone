import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded",function()
{
    let corporateBtn = document.querySelectorAll(".csr-corporate-government-wrapp .csr-teaser-card .cmp-teaser .cmp-teaser__action-link");
    corporateBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.csr-ourvalues-item').querySelector('.teaser-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_listiconcards_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_listiconcards_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
})