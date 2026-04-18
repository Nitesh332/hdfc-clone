import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {
    // Whats New Start

    let whatsNewExplore = document.querySelectorAll(".whatsnew-item .button .cmp-button-cta");
    whatsNewExplore.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.whatsnew-item').querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
            let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "banner";
            let icidValue = linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })

    let allWhatsNewCta = document.querySelectorAll(".whatsnew-right .whatsnew-card--block");
    allWhatsNewCta.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.whatsnew-item').querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.querySelector('.whatsnew-h4title') ? link.querySelector('.whatsnew-h4title').innerText.replace(regex,"") : link.querySelector('.loan--links').innerText.replace(regex, '');
            linkName = linkName.trim().replace(regex, '').toLowerCase();
            let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
            let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "banner";
            let icidValue = linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })

    // Whats New End
})