import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener("DOMContentLoaded",function()
{
    let bannerCards = document.querySelectorAll(".infiniti .services-teaserWrapp .cmp-teaser__action-container .cmp-teaser__action-link");
    bannerCards.forEach(function (link,index) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.cmp-teaser').querySelector('.cmp_teaser__image_desc img').getAttribute("alt").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let carousalPosition = index+1;
            let linkSubPosition = carousalPosition ? "banner-" + carousalPosition : "card";
            let icidValue = "website_organic_" + linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
 
    })

    //supporthome
    
    let infinitiBtn = document.querySelectorAll(".infiniti .services-teaserWrapp .cmp-teaser__action-container .cmp-teaser__action-link");
    infinitiBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.services-teaserWrapp').querySelector('h3').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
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
})