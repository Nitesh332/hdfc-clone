import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    let bcBtn = document.querySelectorAll(".howTo-video-slider .buttonwrap .cmp-button-cta");
    bcBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.howTo-video-slider').querySelector('.how-to-swiper-title').querySelector(".swiper-slide.swiper-slide__active").querySelector(".section-title").innerHTML.trim().replace(regex, '').toLowerCase()
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let icidValue = "website_organic_" + "video" + ":" + linkType + ":" + linkName;
            let newLinkPosition = "website_organic_video";
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": newLinkPosition ? newLinkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    });
} catch (error) {
    console.error(error);
}
