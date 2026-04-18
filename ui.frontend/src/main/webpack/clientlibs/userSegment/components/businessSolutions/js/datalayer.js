import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";
document.addEventListener("DOMContentLoaded",function()
{
    let businessSolutionbtn = document.querySelectorAll(".msme-businessSolutions .msme-solutions-right .cmp-button-cta");
    businessSolutionbtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.msme-solutions-right').querySelector('.cmp-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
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