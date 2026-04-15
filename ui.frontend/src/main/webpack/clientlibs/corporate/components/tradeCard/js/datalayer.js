
import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    var corporateBankService = document.querySelectorAll(".corporate-bank-service .cmp-container .grid-right .cmp-container .msme-gloabltrade-slider .swiper-container .swiper-wrapper .swiper-slide .beneFeat-cards .cmp-teaser .cmp-teaser__content  .cmp-teaser__action-container .cmp-teaser__action-link");
    
    corporateBankService.forEach(function (link) {
        link.addEventListener('click', function () {
    
            var linkPosition = link.closest('.corporate-bank-service').querySelector('.grid-left .cmp-container .text .cmp-extended-text .section-title').innerText.trim().replace(regex, '').toLowerCase();
            // Find either cmp-teaser__title or section-title
            var teaserTitleElement = link.closest('.beneFeat-cards').querySelector('.cmp-teaser__content .cmp-teaser__description .cmp-teaser__title');
            var sectionTitleElement = link.closest('.beneFeat-cards').querySelector('.cmp-teaser__content .cmp-teaser__description .section-title');
    
    
            var linkSubPosition = '';
            if (teaserTitleElement) {
                linkSubPosition = teaserTitleElement.innerText.trim();
            } else if (sectionTitleElement) {
                linkSubPosition = sectionTitleElement.innerText.trim();
            }
    
            linkSubPosition = linkSubPosition.replace(regex, '').toLowerCase();
    
            var linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            var linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_infolistcarousel_" + linkPosition + "-" + linkSubPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_infolistcarousel_" + linkPosition) : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : ''
            };
    
            passDatalayerValue(datalayerParams, icidValue);
        });
    });
    
} catch (error) {
    
}

