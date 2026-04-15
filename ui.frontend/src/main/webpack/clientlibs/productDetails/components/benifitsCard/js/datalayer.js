import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded",function()
{
    let applyBtn = document.querySelectorAll(".pd-beneftis_contentwrap  .cmp-teaser__action-container .cmp-teaser__action-link");
    applyBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.pd-beneftis_contentwrap').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_infocards_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_infocards_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })

    // quick eligibility component
    let eligibilityBtn = document.querySelectorAll(".pd-quick_eligibility  .buttonwithcolors .cmp-button-cta");
    eligibilityBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.pd-benefits_container').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_infocards_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_infocards_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })

    // 

    // let quickBtn = document.querySelectorAll(".quick-benefit_list .cmp-teaser__action-container .cmp-teaser__action-link");
    // quickBtn.forEach(function (link) {
    //     link.addEventListener('click', function () {
    //         let linkPosition = link.closest('.quick-benefit_list').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
    //         let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
    //         let linkType = link.getAttribute('href') ? 'link' : 'button'
    //         let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
    //         let datalayerParams = {
    //             "link": link ? link : '',
    //             "linkPosition": linkPosition ? linkPosition : '',
    //             "linkName": linkName ? linkName : '',
    //             "linkType": linkType ? linkType : '',
    //         };
    //         passDatalayerValue(datalayerParams, icidValue);
    //     });

    // })
})