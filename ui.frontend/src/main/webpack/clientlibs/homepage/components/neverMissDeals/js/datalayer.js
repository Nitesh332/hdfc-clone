import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {

    // Never Miss Deals - Offers component

    let neverMissTabCtas = document.querySelectorAll(".cmp-tabs__tabpanel .cta-button .cmp-button-cta");
    neverMissTabCtas?.forEach(function (link) {
        link?.addEventListener("click", function () {
            let linkPosition = link.closest('.never-miss-container').querySelector('.text .cmp-extended-text').innerText.trim().replace(regex, '').toLowerCase();
            let linkSubPosition = link.closest('.neverMiss-tab').querySelector('.cmp-tabs__tab--active').getAttribute('data-tabs').split('.')[1].replace(regex, '').toLowerCase();
            let linkType = "link";
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = linkPosition + "-" + linkSubPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

    // Never Miss Deals - Offers component
})