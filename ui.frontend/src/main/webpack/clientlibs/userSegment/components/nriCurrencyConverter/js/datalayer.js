import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded", function () {
    let currencyBtn = document.querySelectorAll(".content_banner .cmp-container .currency-bannerbox-wrapper .currency-bannerbox-innerbox_interest .btn .action-btn");
    currencyBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            console.log(link ,"Link");
            let linkPosition = link.closest('.content_banner').querySelector('.teaser .cmp-teaser .cmp-teaser__content  .cmp-teaser__description .banner-title').innerText.trim().replace(regex, '').toLowerCase();
            console.log(linkPosition, "linkposition");
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            let icidValue = linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
})