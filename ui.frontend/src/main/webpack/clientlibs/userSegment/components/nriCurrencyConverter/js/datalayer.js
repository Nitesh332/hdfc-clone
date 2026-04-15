import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded", function () {
    let currencyBtn = document.querySelectorAll(".content_banner .cmp-container .currency-bannerbox-wrapper .currency-bannerbox-innerbox_interest .btn");
    currencyBtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.content_banner').querySelector('.teaser .cmp-teaser .cmp-teaser__content  .cmp-teaser__description .banner-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let linkType = "link";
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