// import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

// // Calculator Start

// var allCalc = document.querySelectorAll(".calc_wrap .btn_wrap a");
// allCalc.forEach(function (link) {
//     try {
//         link.addEventListener('click', function () {
//             var linkPosition = link.closest('.calc_container').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
//             if (link.closest('.calculator-tablist')) {
//                 var tabName = link.closest('.calculator-tablist').querySelector('.cmp-tabs__tab--active .tab-text').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
//                 var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
//                 var linkType = link.getAttribute('href') ? 'link' : 'button'
//                 let icidValue = "website_organic_" + "calculator_" + linkPosition + "_" + tabName + ":" + linkType + ":" + linkName;
//                 let datalayerParams = {
//                     "link": link ? link : '',
//                     "linkPosition": linkPosition ? ("website_organic_calculator_" + linkPosition) : '',
//                     "linkName": linkName ? linkName : '',
//                     "linkType": linkType ? linkType : '',
//                 };
//                 passDatalayerValue(datalayerParams, icidValue);

//             }
//             else {
//                 var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
//                 var linkType = link.getAttribute('href') ? 'link' : 'button'
//                 let icidValue = "website_organic_" + "calculator_" + linkPosition + ":" + linkType + ":" + linkName;
//                 let datalayerParams = {
//                     "link": link ? link : '',
//                     "linkPosition": linkPosition ? ("website_organic_calculator_" + linkPosition) : '',
//                     "linkName": linkName ? linkName : '',
//                     "linkType": linkType ? linkType : '',
//                 };
//                 passDatalayerValue(datalayerParams, icidValue);
//             }
//         });
//     } catch (error) {
//         console.log("Error in data layer: ", error);
//     }


// })

// // Calculator End
