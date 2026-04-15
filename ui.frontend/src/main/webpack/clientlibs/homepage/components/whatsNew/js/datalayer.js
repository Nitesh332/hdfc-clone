import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    // Whats New Start
    let whatsNewExplore = document.querySelectorAll(".whatsnew-item .button .cmp-button-cta");
    whatsNewExplore.forEach(function (link) {
        link.addEventListener('click', function () {
            let title =link.closest('.whatsnew-item').querySelector('.section-title').getAttribute("data-labeltext");
            let subTitle =link.closest('.whatsnew-item').querySelector('.badge').querySelector('p').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkPosition = title.trim().replace(regex, '').toLowerCase();
            let linkName = link.querySelector(".cmp-button-cta__text").getAttribute('data-labeltext').trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
            let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "banner";
            let icidValue = "website_organic_" + subTitle + "_" + linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + subTitle + "_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    })
    
} catch (error) {
    
}

try {
    let allWhatsNewCta = document.querySelectorAll(".whatsnew-right .whatsnew-card--block");
    allWhatsNewCta.forEach(function (link) {
        if (!link.hasAttribute('href')) return;
        link.addEventListener('click', function () {
            let title = link.closest('.whatsnew-item').querySelector('.section-title').getAttribute("data-labeltext");
            let subTitle =link.closest('.whatsnew-item').querySelector('.badge').querySelector('p').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkPosition = title.trim().replace(regex, '').toLowerCase();
            let linkName = link.querySelector('.whatsnew-h4title') ? link.querySelector('.whatsnew-h4title').getAttribute("data-labeltext").replace(regex,"") : link.querySelector('.whatsnew-h4title_loan').getAttribute("data-labeltext").replace(regex, '');
            linkName = linkName.trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
            let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "banner";
            let icidValue = "website_organic_" + subTitle + "_" + linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + subTitle + "_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    })
    // Whats New End
    
} catch (error) {
    
}
