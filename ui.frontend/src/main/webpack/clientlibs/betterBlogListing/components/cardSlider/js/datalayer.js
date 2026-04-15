import { passDatalayerValue } from "../../../../adobeDatalayer/js/pageParams";
import { regex } from "../../../../adobeDatalayer/js/pageParams";

document.addEventListener('DOMContentLoaded', function () {
  try {
      let relatedContentBlogButton = document.querySelectorAll(".money-choices .btn-wrapper .cmp-button-cta");
      relatedContentBlogButton.forEach(function (link) {
      link.addEventListener('click', function () {
          var linkPosition = link.closest('.money-choices').querySelector('.section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
          let linkType = "link";
          var linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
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

// Blog Components

document.addEventListener('DOMContentLoaded', function () {
  try {
      let blogButton = document.querySelectorAll(".money-choice-main-container .money-container .cmp-button-cta");
      blogButton.forEach(function (link) {
      link.addEventListener('click', function () {
          var linkPosition = link.closest('.money-choice-main-container').querySelector('.cmp-extended-text .section-title').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
          let linkType = "link";
          var linkName = link.querySelector(".cmp-button-cta__text").getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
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


