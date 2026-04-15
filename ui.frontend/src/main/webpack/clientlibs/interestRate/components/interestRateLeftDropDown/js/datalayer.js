
import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {
    
    try {
        var loanInterestWrappButton = document.querySelectorAll(".loan-interest-wrapp .buttonwithcolors .cmp-button-cta");
        loanInterestWrappButton.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.loan-interest-wrapp').querySelector('.cmp-extended-text h3').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let newLinkPosition = "website_organic_nudgebanner_" + linkPosition;
            let icidValue = newLinkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": newLinkPosition ? newLinkPosition : '',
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


document.addEventListener('DOMContentLoaded', function () {
    try {
        var seniorCitizenButton = document.querySelectorAll(".il-senior-citizens .cmp-teaser__content .cmp-teaser__action-container .cmp-teaser__action-link");
        seniorCitizenButton.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.il-senior-citizens').querySelector('.cmp-teaser__content .teaser-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let newLinkPosition = "website_organic_nudgebanner_" + linkPosition;
            let icidValue = newLinkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": newLinkPosition ? newLinkPosition : '',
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