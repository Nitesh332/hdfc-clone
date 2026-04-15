import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {
    var kisanDhanVikasKendra = document.querySelectorAll(".agri-kisanDhan .cmp-container .agri-tabs-wrap .cmp-tabs .cmp-tabs__tabpanel .section-wrap .section-cont .cmp-teaser__content .cmp-teaser__action-container .cmp-teaser__action-link");
    kisanDhanVikasKendra.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.section-cont').querySelector('.cmp-teaser__content .cmp-teaser__title').innerText.trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = "website_organic_" + linkPosition + "-" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    });

})