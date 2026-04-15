
import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {
    
    try {
        var achieveYouGoalButton = document.querySelectorAll(".cta-wrapper .buttonwithcolors .cmp-button-cta.btn-secondary");
        achieveYouGoalButton.forEach(function (link) {
            link.addEventListener('click', function () {
                var linkPosition = link.closest('.cta-wrapper').querySelector('.cta-content p').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let linkType = "link";
                var linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let linkPositionName = "website_organic_bottomsticky3_" + linkPosition;
                let icidValue = linkPositionName + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPositionName ? linkPositionName : '',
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