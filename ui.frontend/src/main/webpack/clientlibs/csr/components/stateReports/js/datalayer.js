import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {
    var stateReportBtn = document.querySelectorAll(".state-reports .cmp-container  .state-row  .state-box .all-btn");
    stateReportBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.state-reports .state-box').querySelector('.state-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = "";
            var checkBtn = link.querySelector("span");
            if (checkBtn.classList.contains("icon-download2")) {
                linkName = "download"
            }
            else if (checkBtn.classList.contains("icon-share")) {
                linkName = "share"
            }
            else if (checkBtn.classList.contains("icon-share-external")) {
                linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase()
            }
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



    var stateReportBtn = document.querySelectorAll(".state-reports .cmp-container  .state-row  .cmp-button-cta");
    stateReportBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.state-reports').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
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