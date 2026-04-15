import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

function addClickListeners(){
    let suggestCards = document.querySelectorAll(".cc-wrap .cmp-teaser .cc-btn-wrap a,.cc-wrap .add-card-block a");
    suggestCards.forEach(function (link) {
        link.addEventListener('click', function () {
            let linkPosition = link.closest('.compare-card').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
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
}

try{
     // Use MutationObserver to monitor changes in the DOM
 const observer = new MutationObserver(function (mutationsList, observer) {
    for (let mutation of mutationsList) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
            addClickListeners();
        }
    }
});

// Observe changes to the entire body or a specific parent element of the cards
observer.observe(document.querySelector(".cc-wrap"), { childList: true, subtree: true });
}catch(e){
    console.log(e);}

 //for download and print Btn
export function compareDataLayer(link)
{
    
        let linkPosition = link.closest('.comparemaincard').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
        let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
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
 // Initial attachment
 addClickListeners();

