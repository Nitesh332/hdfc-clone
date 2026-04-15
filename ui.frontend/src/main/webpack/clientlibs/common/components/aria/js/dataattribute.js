try {
    addDataAttr(".cmp-teaser__description , .cmp-extended-text,.right-block,.news-text, .electric-vehicle-calc #text-hciincome");
} catch (error) {
    
}

export function addDataAttr(selectors) {
    try {
        var elements = document.querySelectorAll(selectors)
        elements.forEach(function (element) {
            const dataLabelText = element.getAttribute('data-label');
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = dataLabelText;
            let getTextOf = [".section-title", ".sub-title", ".banner-title", ".teaser-title", ".xpressway_listitem", ".slide-card-title", ".card-subtitle", ".cp-content_title", "p", "h3", "h2", ".read-more", ".selectAboutus", ".whatsnew-title", ".pd-loveoffer-title" ,"a", ".msme-li-title"];
            getTextOf.forEach(function (elem, index) {
                var ogElementSelector = element.querySelectorAll(elem);
                var tempElementSelector = tempDiv.querySelectorAll(elem);
                tempElementSelector.forEach((tempElement, index) => {
                    const textContent = tempElement.textContent.trim(); 
                    ogElementSelector[index].setAttribute('data-labeltext', textContent); 
                });
            });
        });
    } catch (error) {
        // console.error("Error : ", error);
    }
}
// function getText(currentElement, selectors) {
//     let textContents = [];
//     selectors.forEach(function (selector) {
//         const matchedElement = currentElement.querySelector(selector);
//         if (matchedElement) {
//             textContents.push(matchedElement.textContent.trim());
//         } else {
//             textContents.push("");
//         }
//     });
//     return textContents;
// }
