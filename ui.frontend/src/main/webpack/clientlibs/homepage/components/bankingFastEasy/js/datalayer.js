import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";


document.addEventListener('DOMContentLoaded', function () {

    // Banking fast & easy Start

    let agriFastEasyCta = document.querySelectorAll(".banking-fast-easy .badge-wrap .badgeBtn");
    agriFastEasyCta?.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.right-block').querySelector('.heading').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',
                "linkType": linkType ? linkType : '',
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })

    // Banking fast & easy End

});