var mySwiper,
  swiperdesktop,
  activeid = 1,
  swiperPrevEl,
  swiperNextEl
  ;

import { initializeSwiper } from "../../../../common/components/swiper/js/swiper-init";


export function destroyAndReinitSwiper(index) {
  var branchBankingProduct
  var swiperContainers = document.querySelectorAll(".js-banking-slider .swiper-container");
  swiperContainers.forEach(function (container, i) {
    if (container.swiper) {
      container.swiper.destroy(true, true);
    }
    if (i === index) {
      setTimeout(function () { initializeSwiper(container); }, 100)
    }
  });
}

try {
  var tabItems = document.querySelectorAll(".product-tab-item .cmp-tabs__tablist .cmp-tabs__tab");
  tabItems.forEach(function (tabItem, index) {

    tabItem.addEventListener("click", function (event) {
      activeid = Array.prototype.indexOf.call(this.parentNode.children, this);
      destroyAndReinitSwiper(activeid);
      if (!tabItem.closest(".product-tab-item").classList.contains("no-scroll")) {
        event.target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });
  });

} catch (error) {
  void error;
}
// document.addEventListener("DOMContentLoaded", function () {
// });