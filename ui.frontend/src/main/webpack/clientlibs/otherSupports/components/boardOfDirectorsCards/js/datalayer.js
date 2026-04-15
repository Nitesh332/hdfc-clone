import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {
    var managementCards = document.querySelectorAll(".board-of-directors-cards .bod-cardwarpp .cmp-teaser__action-link");
    managementCards.forEach(function (link) {
        link.addEventListener('click', function () {
           try {
            var linkPosition = document.querySelector('.support-banner .banner-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            linkPosition = linkPosition ? linkPosition : "banner"
            let linkType = "link";
            var linkName = link.closest(".board-of-directors-cards .bod-cardwarpp").querySelector(".cmp-teaser__title").getAttribute("data-labeltext").trim().replace(regex, '').replace(/\u200B/g, '').toLowerCase();
            let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
           } catch (error) {
            
           }
        });

    });

})