import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {
    var managementCards = document.querySelectorAll(".management-section .teaser-box");
    managementCards.forEach(function (link) {
        link.addEventListener('click', function () {
           try {
            var linkPosition = link.closest('.management-section').querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = link.closest(".management-section .teaser-box").querySelector(".cmp-teaser__title").innerText.trim().replace(regex, '').toLowerCase();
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