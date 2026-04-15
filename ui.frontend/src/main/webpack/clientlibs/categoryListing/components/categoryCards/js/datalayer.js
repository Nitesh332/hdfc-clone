import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded",function()
{
    let everyUseCard = document.querySelectorAll(".cardcategoryWrapp .cmp-teaser__action-container .cmp-teaser__action-link");
    everyUseCard?.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.cardcategoryWrapp').querySelector('.slide-card-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            if (link.closest('.swiper-slide')){
                let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
                let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "card";
                let newLinkPosition = "website_organic_rsbanner_" + linkPosition;
                let icidValue = newLinkPosition + ":" + linkSubPosition + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": newLinkPosition ? newLinkPosition : '',
                    "linkName": linkName ? linkName : '',
                    "linkSubPosition": linkSubPosition ? linkSubPosition : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            }
            else {
                let newLinkPosition = "website_organic_rsbanner_" + linkPosition;
                let icidValue =newLinkPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": newLinkPosition ? newLinkPosition : '',
                    "linkType": linkType ? linkType : '',
                    "linkName": linkName ? linkName : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            }
        });

    })
})