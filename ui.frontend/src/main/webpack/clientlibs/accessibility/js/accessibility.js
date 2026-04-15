import { passDatalayerValue, regex } from "../../../clientlibs/adobeDatalayer/js/pageParams";
// import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";


(function () {
    try {
        let accesibilityLoad = false;
        const accessibilityEvents = ['mousemove', 'scroll', 'touchstart', 'keydown'];
        function initializePlugin() {

            if (event && event.type === "keydown" && event.key !== "Tab") {
                return;
            }

            accesibilityLoad = true;
            const script = document.createElement('script');
            script.src = '/etc.clientlibs/hdfcbankpws/clientlibs/clientlib-accessibilityPlugin.js';
            let bodyEle = document.querySelector('body');
            bodyEle.appendChild(script);

            const interval = setInterval(() => {
                if (typeof accesibilityPlugin !== 'undefined') {
                    accesibilityPlugin.init();
                    clearInterval(interval);
                }
            }, 100);

            accessibilityEvents.forEach(function (event) {
                window.removeEventListener(event, initializePlugin);
            });
        };
        setTimeout(() => {
            if (!accesibilityLoad) {
                accessibilityEvents.forEach(function (event) {
                    window.addEventListener(event, initializePlugin);
                });
            }
        }, 1000);

        function observeAccessibilityPopup() {
            const observer = new MutationObserver(() => {
                const popup = document.querySelector('.accessiblity-popup');
                if (!popup) return;

                observer.disconnect();

                popup.querySelectorAll(".tpaw-accordion-panel .tpaw-features, .tpaw-accordion-panel .tpaw-widget, .tpaw-accordion-panel .tpaw-profile-main-wrap")
                    .forEach(function (link) {
                        link.addEventListener("click", function () {
                            let linkPosition = link.closest('.tpaw-accordion').querySelector('.tpaw-accordion-label').textContent.trim().replace(regex, '').toLowerCase();
                            let linkType = link.getAttribute('href') ? 'link' : 'button';
                            let linkName = link.querySelector(".tpaw-features-item, .tpaw-widget__text, .heading").textContent.trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                            let icidValue = "website_organic_accessibilitymenu_" + linkPosition + ":" + linkType + ":" + linkName;
                            let datalayerParams = {
                                "link": link ? link : '',
                                "linkPosition": linkPosition ? ("website_organic_accessibilitymenu_" + linkPosition) : '',
                                "linkName": linkName ? linkName : '',
                                "linkType": linkType ? linkType : ''
                            };
                            passDatalayerValue(datalayerParams, icidValue);

                        });
                    });
            });

            observer.observe(document.body, { childList: true, subtree: true });
        }

        observeAccessibilityPopup();

    } catch (error) {
        void error;
    }


})();



// icon click datalayer
document.addEventListener('DOMContentLoaded', function () {
    try{
        let accesibilityIcon = document.querySelectorAll(".accessiblityToggleButton");
        accesibilityIcon.forEach(function (link) {
        link.addEventListener('click',function(){
          var linkPosition = "website_organic_nav";   
          let linkType = "link";
          var linkName = "accessibility";
          let icidValue = "website_organic_nav" + ":" + linkType + ":" + linkName;
          let datalayerParams = {
              "link": link ? link : '',
              "linkPosition": linkPosition ? linkPosition : '',
              "linkType": linkType ? linkType : '',
              "linkName": linkName ? linkName : '', 
          };
          passDatalayerValue(datalayerParams, icidValue);
        })
    })
    }catch(error){
        console.log(error)
    }
})
    

// Color Adjustment click datalayer

document.body.addEventListener('click', function (e) {
try{
  const link = e.target.closest(".tpaw-accordion-panel .tpaw-color-adjust-btn");
  if (!link) return;

  let linkColor = link.getAttribute("aria-label").trim().split(" ").pop().toLowerCase();

  const accordion = link.closest('.tpaw-accordion');
  if (!accordion) return;

  const label = accordion.querySelector('.tpaw-accordion-label');
  if (!label) return;

  let linkPosition = label.textContent.trim().replace(regex, '').toLowerCase();
  let linkType = link.getAttribute('href') ? 'link' : 'button';
  let baseLinkName = link.closest(".tpaw-color")?.querySelector("p").textContent.trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
  let linkName = linkColor ? baseLinkName + "_" + linkColor : baseLinkName;
  let icidValue ="website_organic_accessibilitymenu_" + linkPosition + ":" + linkType + ":" + linkName;
  let datalayerParams = {
            "link": link ? link : '',
            "linkPosition": linkPosition ? ("website_organic_accessibilitymenu_" + linkPosition) : '',
            "linkName": linkName ? linkName : '',
            "linkType": linkType ? linkType : ''};

  passDatalayerValue(datalayerParams, icidValue);
}catch(error){
    console.log(error)
}
});

