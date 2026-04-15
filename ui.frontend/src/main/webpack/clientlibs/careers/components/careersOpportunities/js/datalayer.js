
import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {
    
    try {
        var jobAlertButton = document.querySelectorAll(".personal-loan-category.pd-benefits_cardouter.pd-cc_application.plc-pd-cc-application .cmp-teaser__action-link");
        jobAlertButton.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.personal-loan-category').querySelector('.pl-benefits-wrap.pl-benefits-wrapp .section-title').parentElement.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = link.querySelector(".cmp-teaser__action-link").getAttribute("aria-label").trim().replace(regex, '').toLowerCase();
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
