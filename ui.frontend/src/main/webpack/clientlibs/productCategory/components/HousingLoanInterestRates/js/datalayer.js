import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";


document.addEventListener('DOMContentLoaded', function () {

    // Loan Start

    try {

        var loanInterestCta = document.querySelectorAll(".loan-interest .uniq-tabsWrap .loan-interest-wrapp .cmp-teaser__action-link");
        loanInterestCta.forEach(function (link) {
            link.addEventListener('click', function () {
                var linkPosition = link.closest('.loan-interest').querySelector('.section-title .cmp-title__text').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let linkTabName = link.closest('.uniq-tabsWrap').querySelector('.cmp-tabs__tab--active .cmp-tabs__tab-tile').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let linkType = "link";
                var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let icidValue = "website_organic_" + linkPosition + "-" + linkTabName + ":" + linkType + ":" + linkName;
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

});



// Housing Loan Interest Rates

// document.addEventListener('DOMContentLoaded', function () {
//     try {
//         var panelWrapperActionButton = document.querySelectorAll(".loan-interest.hlc-interest.loan-interest_Rate .loan-interest-wrapp .teaser .cmp-teaser__action-link");
//         panelWrapperActionButton.forEach(function (link) {
//         link.addEventListener('click', function () {
//             var linkPosition = link.closest('.loan-interest').querySelector('.section-title .cmp-title__text').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
//             let linkTabName = link.closest('.uniq-tabsWrap').querySelector('.cmp-tabs__tab--active .cmp-tabs__tab-tile').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
//             let linkType = "link";
//             var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
//             let icidValue = linkPosition + "-" + linkTabName + ":" + linkType + ":" + linkName;
//             let datalayerParams = {
//                 "link": link ? link : '',
//                 "linkPosition": linkPosition ? linkPosition : '',
//                 "linkType": linkType ? linkType : '',
//                 "linkName": linkName ? linkName : '',
//             };
//             passDatalayerValue(datalayerParams, icidValue);
//         });

//     });
//     } catch (error) {
//             console.log(error)
//     }
// })