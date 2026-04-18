import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener("DOMContentLoaded",function()
{
    let kamyabiBtn = document.querySelectorAll(".grid-left-kamiyabi .grid-wrap .cmp-button-cta, .grid-right .show-mobile .cmp-button-cta");
    kamyabiBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.grid-left-kamiyabi').querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
})