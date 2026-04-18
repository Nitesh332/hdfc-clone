import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {

    // Parivartan Start

    let parivartanCta = document.querySelectorAll(".hdfc-parivahan-wrap .cmp-teaser__action-link");
    parivartanCta.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.cmp-teaser').querySelector('img').getAttribute('alt').trim().replace(regex, '').toLowerCase();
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

    // Parivartan End
});