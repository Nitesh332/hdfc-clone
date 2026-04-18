import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded",function()
{
    let everyUseCard = document.querySelectorAll(".cardcategoryWrapp .cmp-teaser__action-container .cmp-teaser__action-link");
    everyUseCard?.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.cardcategoryWrapp').querySelector('.slide-card-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' / ')[0];
            let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "card";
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