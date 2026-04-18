import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener("DOMContentLoaded",function()
{
    let msmeXpresswayBtn = document.querySelectorAll(".what-are-you-looking-1 .msme-whatslooking-wrap .cmp-button-cta");
    msmeXpresswayBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.msme-whatslooking-wrap').querySelector('.cmp-title__text').innerText.trim().replace(regex, '').toLowerCase();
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