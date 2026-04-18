import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded",function()
{
    let applyBtn = document.querySelectorAll(".pd-beneftis_contentwrap  .cmp-teaser__action-container .cmp-teaser__action-link");
    applyBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.pd-beneftis_contentwrap').querySelector('.card-subtitle').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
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
            let linkPosition = link.closest('.pd-benefits_container').querySelector('.card-subtitle').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
})