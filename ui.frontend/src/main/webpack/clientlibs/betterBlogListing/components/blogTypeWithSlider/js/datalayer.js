import { passDatalayerValue } from "../../../../adobeDatalayer/js/pageParams";
import { regex } from "../../../../adobeDatalayer/js/pageParams";


// For Buttons 
document.addEventListener('DOMContentLoaded', function () {
  try {
      let blogButton = document.querySelectorAll(".bmc-video .cmp-button-cta");
      blogButton.forEach(function (link) {
      link.addEventListener('click', function () {
          var linkPosition = link.closest('.bmc-video').querySelector('.cmp-extended-text .section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
          let linkType = "link";
          var linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
          let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
          let datalayerParams = {
              "link": link ? link : '',
              "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
              "linkType": linkType ? linkType : '',
              "linkName": linkName ? linkName : '', 
          };
          passDatalayerValue(datalayerParams, icidValue);
      });

  });
  } catch (error) {
          console.log(error)
  }
})


// For Anchor Tag
document.addEventListener('DOMContentLoaded', function () {
    try {
        let blogButton = document.querySelectorAll(".bmc-video .cmp-teaser__action-link.cmp-button-cta");
        blogButton.forEach(function (link) {
        link.addEventListener('click', function () {
            var linkPosition = link.closest('.bmc-video').querySelector('.cmp-extended-text .section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
            let linkType = "link";
            var linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
            let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
            let datalayerParams = {
                "link": link ? link : '',
                "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
                "linkType": linkType ? linkType : '',   
                "linkName": linkName ? linkName : '',
            };
            passDatalayerValue(datalayerParams, icidValue);
        });
  
    });
    } catch (error) {
            console.log(error)
    }
  })
