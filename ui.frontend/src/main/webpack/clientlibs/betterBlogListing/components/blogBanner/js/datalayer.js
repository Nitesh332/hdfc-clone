import { passDatalayerValue } from "../../../../adobeDatalayer/js/pageParams";
import { regex } from "../../../../global/js/global";


document.addEventListener('DOMContentLoaded', function () {

  // Banner Start //
  let bannerClicks = document.querySelectorAll(".banner #bmcCarousel .swiper-slide .cmp-teaser__action-link");
  bannerClicks?.forEach(function (link) {
    link?.addEventListener("click", function () {
      let linkPosition = link.closest('.cmp-teaser__content').
        querySelector('.cmp-teaser__title').innerText.trim().replace(/\s+/g, '').replace(regex, '').toLowerCase();
      let carousalPosition = link.closest('.swiper-slide');
      carousalPosition = carousalPosition?.getAttribute('aria-label').split(' / ')[0];
      let linkSubPosition = carousalPosition ? "carousal-" + carousalPosition : "banner";
      let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
      let icidValue = "website_organic_" + linkPosition + ":" + linkSubPosition + ":" + linkName;
      let datalayerParams = {
        "link": link ? link : '',
        "linkPosition": linkPosition ? ("website_organic_" + linkPosition) : '',
        "linkName": linkName ? linkName : '',
        "linkSubPosition": linkSubPosition ? linkSubPosition : ''
      };
      passDatalayerValue(datalayerParams, icidValue);
    });
  });
  //  Banner Ends //

  // // Banner Sub Buttons Starts //
  // let bannerBtnClicks = document.querySelectorAll(".banner #bmcCarouselThumbs .button .cmp-button-cta");
  // bannerBtnClicks.forEach(function (link) {
  //   link.addEventListener('click', function () {
  //     let linkPosition = link.closest('.content-wrap')
  //       .querySelector('.cmp-teaser__title').trim().replace(regex, '').toLowerCase();
  //     let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
  //     let linkType = link.getAttribute('href') ? 'link' : 'button';
  //     let icidValue = "website_organic_" + linkPosition + ":" + linkType + ":" + linkName;
  //     let datalayerParams = {
  //       "link": link ? link : '',
  //       "linkPosition": linkPosition ? linkPosition : '',
  //       "linkName": linkName ? linkName : '',
  //       "linkType": linkType ? linkType : '',
  //     };
  //     passDatalayerValue(datalayerParams, icidValue);
  //   });

  // });
  // // Banner Sub Buttons Ends //

});
