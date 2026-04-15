
import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    var corporateBankService = document.querySelectorAll(".corporate-bank-service .cmp-container .grid-right .cmp-container .msme-gloabltrade-slider .swiper-container .swiper-wrapper .swiper-slide .beneFeat-cards .cmp-teaser .cmp-teaser__content  .cmp-teaser__action-container .cmp-teaser__action-link");

    corporateBankService.forEach(function (link) {
        link.addEventListener('click', function () {

            var linkPosition = link.closest('.corporate-bank-service').querySelector('.grid-left .cmp-container .text .cmp-extended-text p').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            // Find either cmp-teaser__title or section-title
            var teaserTitleElement = link.closest('.beneFeat-cards').querySelector('.cmp-teaser__content .cmp-teaser__description .cmp-teaser__title');
            var sectionTitleElement =  link.closest('.beneFeat-cards').querySelector('.cmp-teaser__content .cmp-teaser__description h3');


            var linkSubPosition = '';
            if (teaserTitleElement) {
                linkSubPosition = teaserTitleElement.getAttribute("data-labeltext").trim();
            } else if (sectionTitleElement) {
                linkSubPosition = sectionTitleElement.getAttribute('data-labeltext').trim();
            }

            linkSubPosition = linkSubPosition.replace(regex, '').toLowerCase();

            var linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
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


try {
    let corporateBankServiceBtn = document.querySelectorAll(".corporate-bank-service .cbs--box-container .cmp-button-cbsDeskBtnCta .cmp-button-cta");
    corporateBankServiceBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.corporate-bank-service').querySelector('.grid-left .cmp-container .text .cmp-extended-text p').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let linkName = link.querySelector('.cmp-button-cta__text').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
    
} catch (error) {
    
}
