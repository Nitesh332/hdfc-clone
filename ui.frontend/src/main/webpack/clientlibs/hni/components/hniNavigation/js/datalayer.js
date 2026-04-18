import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener("DOMContentLoaded",function()
{
    let bannerCards = document.querySelectorAll(".infiniti .services-teaserWrapp .cmp-teaser__action-container .cmp-teaser__action-link");
    bannerCards.forEach(function (link,index) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.cmp-teaser').querySelector('.cmp_teaser__image_desc img').getAttribute('alt').trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let carousalPosition = index+1;
            let linkSubPosition = carousalPosition ? "banner-" + carousalPosition : "card";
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
})