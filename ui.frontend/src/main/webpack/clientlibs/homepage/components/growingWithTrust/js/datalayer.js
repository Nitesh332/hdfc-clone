import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";


try {
    let growingTrustBtn = document.querySelectorAll(".growing-with-trust .growing-with-trust-box .growkey-item a");
    growingTrustBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.growing-with-trust-box').querySelector(".teaserwithcards").querySelector('h3 .section-title').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            // console.log(linkPosition)
            let linkName = link.querySelector(".read-more").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            // console.log(linkName)
            let carousalPosition = link.closest('.swiper-slide').getAttribute('aria-label').split(' ')[1];
            let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "banner";
            let icidValue = "website_organic_" + linkPosition + ":" + linkSubPosition + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkSubPosition": linkSubPosition ? linkSubPosition : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    
    })
    
} catch (error) {
    
}