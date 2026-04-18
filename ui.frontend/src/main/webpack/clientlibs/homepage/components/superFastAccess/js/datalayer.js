import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {

    // Expressway Start

    let superfastCta = document.querySelectorAll(".xpressway-panel a");
    superfastCta?.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.cmp-teaser__content').querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })

    // Expressway End

});