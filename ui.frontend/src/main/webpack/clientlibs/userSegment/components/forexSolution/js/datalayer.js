import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

try {
    let bestThingCard = document.querySelectorAll(".nri-forex-solution .forex-solutions-row .column .button .cmp-button-cta");
    bestThingCard.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest(".forex-solutions-row").querySelector('.section-title').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let linkName = link.querySelector('.cmp-button-cta__text').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
            let linkType = link.getAttribute('href') ? 'link' : 'button';
            let icidValue = "website_organic_autoscrollcard_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_autoscrollcard_" + linkPosition) : '',
                "linkName": linkName ? linkName : '',
                "linkType": linkType ? linkType : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
    })
    
} catch (error) {
    
}

try {

    delegateEvent('.nri-forex-solution .forex-solutions-row .forexSolutionSlider a' , (link) => {
        let linkPosition = link.closest(".forex-solutions-row").querySelector('.section-title').getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
        let linkName = link.querySelector(".viewmorebtn").getAttribute('data-labeltext').trim().replace(regex, '').toLowerCase();
        let linkType = link.getAttribute('href') ? 'link' : 'button';
        let icidValue = "website_organic_autoscrollcard_" + linkPosition + ":" + linkType + ":" + linkName;
        let datalayerParams = {
            "link": link ? link : '',
            "linkPosition": linkPosition ? ("website_organic_autoscrollcard_" + linkPosition) : '',
            "linkName": linkName ? linkName : '',
            "linkType": linkType ? linkType : '',
        };
        passDatalayerValue(datalayerParams, icidValue);
    } , 'click');

} catch (error) {
    
}

function delegateEvent(element, callFunction, event) {
  document.addEventListener(event, function (e) {
    if (e.target.closest(element)) {
      callFunction(e.target.closest(element));
    }
  });
}
