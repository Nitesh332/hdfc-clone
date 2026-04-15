import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

let pdfBtn = document.querySelectorAll(".terms-of-appointment .all-btn");
pdfBtn.forEach(function (link) {
    link.addEventListener("click", function () {
        let linkPosition = link.closest('.pdf-box').querySelector('.news-text p').getAttribute('data-labeltext').trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
        let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
        let linkType = link.getAttribute('href') ? 'link' : 'button'
        let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
        let datalayerParams = {
            "link": link ? link : '',
            "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
            "linkName": linkName ? linkName : '',
            "linkType": linkType ? linkType : '',
        };
        passDatalayerValue(datalayerParams, icidValue);
    })
})