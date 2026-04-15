import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";


try {
    // Fraud Patrol Start
    
    let fraudWrappCta = document.querySelectorAll(".fraudWrapp .cmp-teaser__action-link");
    fraudWrappCta.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.cmp-teaser').querySelector('.cmp-teaser__image img').getAttribute('alt').trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkSubPosition = carousalPosition ? "carousel-" + carousalPosition : "carousel";
            let icidValue = "website_organic_promobanner_" + linkPosition + ":" + linkSubPosition + ":" + linkName;
            let newLinkPosition = "website_organic_promobanner_" + linkPosition;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": newLinkPosition ? newLinkPosition : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition: '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    
    })
    
    // Fraud Patrol End
    
} catch (error) {
    
}
