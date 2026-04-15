import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {
})
// Whats New Start

let whatsNewExplore = document.querySelectorAll(".whatsnew-item .button .cmp-button-cta");
whatsNewExplore.forEach(function (link) {
    link.addEventListener('click', function () {
        let linkPosition = link.closest('.whatsnew-item').querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
        let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
        let linkType = link.getAttribute('href') ? 'link' : 'button';
        if (link.closest('.swiper-slide')) {
            let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
            let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "banner";
            let icidValue = "website_organic_whatsnew_" + linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_whatsnew_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);

        }
        else {
            let icidValue = "website_organic_whatsnew_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_whatsnew_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);

        }
    });

})

let allWhatsNewCta = document.querySelectorAll(".whatsnew-right .whatsnew-card--block .what-link-wrap a");
allWhatsNewCta.forEach(function (link) {
    link.addEventListener('click', function () {
        let linkPosition = link.closest('.whatsnew-item').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
        let subPosition = link.closest(".whatsnew-card--block").querySelector('.whatsnew-h4title') ? link.closest(".whatsnew-card--block").querySelector('.whatsnew-h4title').getAttribute("data-labeltext").replace(regex,"") : link.querySelector('.loan--links').innerText.replace(regex, '');
        subPosition = subPosition.trim().replace(regex, '').toLowerCase();
        let linkName = link.getAttribute("data-labeltext").replace(regex,"").trim().replace(regex, '').toLowerCase();
        let linkType = link.getAttribute('href') ? 'link' : 'button';
        if (link.closest('.swiper-slide')) {
            let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
            let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "banner";
            let icidValue = "website_organic_" + linkPosition + "_" + linkSubPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition + "_" + linkSubPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        }
        else {
            let icidValue = "website_organic_" + linkPosition + "_" + subPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition + "_" + subPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        }
        
    });

})

// Whats New End