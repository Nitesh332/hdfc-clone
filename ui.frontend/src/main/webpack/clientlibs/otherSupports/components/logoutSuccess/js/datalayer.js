import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {
    try {
        var logoutBtns = document.querySelectorAll(".logout-success-item .left-box .cmp-teaser__action-link");
        logoutBtns.forEach(function (link) {
            link.addEventListener('click', function () {
                var linkPosition = link.closest('.logout-success-item').querySelector('.teaser-title').parentElement.getAttribute("aria-label").trim().replace(regex, '').toLowerCase();
                let linkType = link.getAttribute('href') ? 'link' : 'button';
                var linkName = link.getAttribute("aria-label").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                    "linkType": linkType ? linkType : '',
                    "linkName": linkName ? linkName : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            });

            // For Rate Experience Section

        });
        var rateExpBtns = document.querySelectorAll(".box .cmp-teaser__action-link");
        rateExpBtns.forEach(function (link) {
            link.addEventListener('click', function () {
                var linkPosition = link.closest('.box').querySelector('.info-text').parentElement.getAttribute("aria-label").trim().replace(regex, '').toLowerCase();
                let linkType = link.getAttribute('href') ? 'link' : 'button';
                var linkName = link.getAttribute("aria-label").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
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
        var rateBtns = document.querySelectorAll(".box .cmp-button-cta");
        rateBtns.forEach(function (link) {
            link.addEventListener('click', function () {
                var linkPosition = link.closest('.box').querySelector('.heading').parentElement.getAttribute("aria-label").trim().replace(regex, '').toLowerCase();
                let linkType = link.getAttribute('href') ? 'link' : 'button';
                var linkName = link.innerText.trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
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