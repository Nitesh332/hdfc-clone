import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {
    // Banner

    let bannerClicks = document.querySelectorAll(".home-banner .cmp-teaser__action-link");
    bannerClicks?.forEach(function (link) {
        link.addEventListener("click", function () {
            let linkPosition = link.closest('.cmp-teaser__content').querySelector('.banner-title').innerText.trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
            let carousalPosition = link.closest('.swiper-slide');
            carousalPosition = carousalPosition?.getAttribute('aria-label').split(' / ')[0];
            let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "banner";
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkSubPosition" : linkSubPosition ? linkSubPosition : ''
            };
            passDatalayerValue(datalayerParams, icidValue);
        })
    });

    // Banner Ends

    // Banner Widget (ROI) - to be moved to mobileWidget folder after optimization is merged to DEV - 

    let widgetRoiCtas = document.querySelectorAll(".bannerbox-innerbox_interest .know-more-parent a");
    widgetRoiCtas?.forEach(function (link) {
        link.addEventListener("click", function () {
            let linkPosition = link.closest('.bannerbox-innerbox-inner').querySelector('.rateinterest').innerText.trim().replace(regex, '').toLowerCase();
            let bannerTitle = link.closest('.cmp-container').querySelector('.banner_wrapper .banner-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkSubPosition = "banner"
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = bannerTitle + "-" + linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue)
        })
    });

    // Banner Widget (Products/Services) - to be moved to mobileWidget folder after optimization is merged to DEV - 

    let widgetProductServicesCtas = document.querySelectorAll(".bannerbox-innerbox .cmp-teaser__action-link");
    widgetProductServicesCtas?.forEach(function (link) {
        link.addEventListener("click", function () {
            let linkPosition = link.closest('.bannerbox-innerbox').querySelector('.bannerbox-radiogroup input[type="radio"]:checked').nextElementSibling.innerText.trim().replace(regex, '').toLowerCase();
            let bannerTitle = link.closest('.cmp-container').querySelector('.banner_wrapper .banner-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkSubPosition = "banner"
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let icidValue = bannerTitle + "-" + linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue)
        })
    });
})