import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener('DOMContentLoaded', function () {
    let aboutUsBtn = document.querySelectorAll(".media-roomCardsWrap .report-box .about-usBtn");
    aboutUsBtn.forEach(function (link) {
        link.removeEventListener("click",handleCommonClick);
        link.addEventListener('click', function () {
            try {
                var linkPosition = link.closest('.media-roomCardsWrap .report-box').querySelector('.teaser-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let linkType = "link";
                var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
                let datalayerParams = {
                    "link": link ? link : '',
                    "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                    "linkType": linkType ? linkType : '',
                    "linkName": linkName ? linkName : '',
                };
                passDatalayerValue(datalayerParams, icidValue);
            } catch (error) {
            }
        });
    });
    try {

        // RISE DISPUTE
        let corporateBtn = document.querySelectorAll(".report-row .cmp-teaser__action-link");
        corporateBtn.forEach(function (link) {
            link.addEventListener('click',  handleCommonClick);
        })
        function handleCommonClick(event)
        {
            let link=event.currentTarget;
            let linkPosition = link.closest('.report-box').querySelector('.teaser-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
            let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        }

    } catch (error) {
        console.log(error)
    }
})