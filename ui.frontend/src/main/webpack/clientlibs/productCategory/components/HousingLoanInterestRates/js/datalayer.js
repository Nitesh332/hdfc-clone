import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";


document.addEventListener('DOMContentLoaded', function () {

    // Loan Start

    var loanInterestCta = document.querySelectorAll(".loan-interest .uniq-tabsWrap .loan-interest-wrapp .cmp-teaser__action-link");
    loanInterestCta.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.loan-interest').querySelector('.section-title .cmp-title__text').innerText.trim().replace(regex, '').toLowerCase();
            let linkTabName = link.closest('.uniq-tabsWrap').querySelector('.cmp-tabs__tab--active').innerText.trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = linkPosition + "-" + linkTabName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    });

});