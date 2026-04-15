import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {
    var ruralDevelopmentBtn = document.querySelectorAll(".ruraldevelopment-Container .cmp-container .case-study-card-wrap .case-study-card-list .cmp-container .cmp-teaser__action-container .cmp-teaser__action-link");
    ruralDevelopmentBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.ruraldevelopment-Container').querySelector('.cmp-teaser__content .cmp-teaser__title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = "link";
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
})
