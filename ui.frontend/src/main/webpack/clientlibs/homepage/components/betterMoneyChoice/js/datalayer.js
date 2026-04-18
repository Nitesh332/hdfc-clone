// import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

// document.addEventListener('DOMContentLoaded', function () {

//     // Better Money Choices Start

//     var bankingCta = document.querySelectorAll(".banking-product .button .cmp-button-cta");
//     bankingCta.forEach(function (link) {
//         link.addEventListener('click', function () {
//             var linkPosition = link.closest('.banking-product').querySelector('.section-title').innerText.trim().replace(/ /g, '').toLowerCase();
//             let linkTabName = link.closest('.product-tab-item').querySelector('.cmp-tabs__tab--active').innerText.trim().replace(/ /g, '').toLowerCase();
//             var linkName = link.innerText.trim().replace(/ /g, '').toLowerCase();
//             var linkType = link.getAttribute('href') ? 'link' : 'button';
//             let icidValue = linkPosition + "-" + linkTabName + ":" + linkType + ":" + linkName;
//             let datalayerParams = {
//                 "link": link ? link : '',
//                 "linkPosition": linkPosition ? linkPosition : '',
//                 "linkName": linkName ? linkName : '',
//                 "linkType": linkType ? linkType : ''
//             };
//             passDatalayerValue(datalayerParams, icidValue);
//         });

//     })

//     // Better Money Choices End
// });