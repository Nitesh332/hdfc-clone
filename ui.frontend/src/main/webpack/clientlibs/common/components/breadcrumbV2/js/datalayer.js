import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener("DOMContentLoaded", function () {
    let breadcrumbItem = document.querySelectorAll(".cmp-breadcrumb .cmp-breadcrumb__list .cmp-breadcrumb__item a");
    breadcrumbItem.forEach(function (link) {
        link.addEventListener('click', function () {
            let spanElement = link.querySelector("span");
            let linkName = "";
            if (spanElement.classList.contains("icon-home-fill")) {
                linkName = "home";
            }
            else {
                linkName = spanElement ? spanElement.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase() : '';
            }
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_" + "breadcrumb" + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })
})