import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    let preApprovedBtn = document.querySelectorAll(".corporate-looking-section .corporatelookingfor__swiper .card-title");
    preApprovedBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.corporate-looking-section').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_listiconcards_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_listiconcards_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
    
} catch (error) {
    
}
