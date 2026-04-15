import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {
    try {
        let panelWrapperActionButton = document.querySelectorAll(".leaders-helm .leaders-helm-cont .teaser .cmp-teaser__action-link");
        panelWrapperActionButton.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.leaders-helm').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    }); 
    } catch (error) {
            console.log(error)
    }
})






