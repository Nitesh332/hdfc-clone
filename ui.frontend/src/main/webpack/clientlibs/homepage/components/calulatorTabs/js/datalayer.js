import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {

    // Calculator Start

    var allCalc = document.querySelectorAll(".calc_wrap .btn_wrap a");
    allCalc.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.calc_container').querySelector('.section-title').innerText.trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
            var tabName = link.closest('.calculator-tablist').querySelector('.cmp-tabs__tab--active').innerText.trim().replace(regex, '').toLowerCase();
            var linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            var linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = linkPosition + "-" + tabName + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? linkPosition : '',                   
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });

    })

    // Calculator End
});