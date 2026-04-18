import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded",function()
{
    let getInstantbtn = document.querySelectorAll(".getInstantLoan-sec .teaser-Wrap .cmp-teaser__action-container .cmp-teaser__action-link");
    getInstantbtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.teaser-Wrap').querySelector('.teaser-title').innerText.trim().replace(regex, '').toLowerCase();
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