import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    let businessSolutionbtn = document.querySelectorAll(".msme-businessSolutions .msme-solutions-right .cmp-button-cta");
    businessSolutionbtn.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.msme-solutions-right').querySelector('.cmp-title').innerText.trim().replace(regex, '').toLowerCase();
            let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button'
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
    
} catch (error) {
    
}