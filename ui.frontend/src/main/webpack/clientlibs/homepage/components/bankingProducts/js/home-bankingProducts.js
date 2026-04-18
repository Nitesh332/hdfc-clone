var mySwiper,
  swiperdesktop,
  activeid = 1,
  swiperPrevEl,
  swiperNextEl
  ;

import {initializeSwiper} from "../../../../common/components/swiper/js/swiper-init";



// document.addEventListener("DOMContentLoaded", productSlider);

// function initSwiper(container, options) {
 
//   return new Swiper(container, options);
// }

function destroyAndReinitSwiper(index) {
  var swiperContainers = document.querySelectorAll(".js-banking-slider .swiper-container");
  swiperContainers.forEach(function (container, i) {
    if (container.swiper) {
      container.swiper.destroy(true, true);
    }
    if (i === index) {
      initializeSwiper(container);
    }
  });
}

// function productSlider() {
//   if (window.innerWidth <= 768) {
//     mySwiper = initSwiper(".js-banking-slider", optionsMobile);
//   } else {
//     swiperdesktop = initSwiper(".js-banking-slider", optionsDesktop);
//   }
// }

document.addEventListener("DOMContentLoaded", function () {
  var tabItems = document.querySelectorAll(".product-tab-item .cmp-tabs__tablist .cmp-tabs__tab");
  tabItems.forEach(function (tabItem, index) {
    tabItem.addEventListener("click", function (event) {
      activeid = Array.prototype.indexOf.call(this.parentNode.children, this);
      destroyAndReinitSwiper(activeid);
      event.target.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
      // if (swiperdesktop) {
      // }
    });
  });
});

  

// var optionsMobile = {
//   loop: true,
//   speed: 1000,
//   pagination: {
//     el: '.productSlidepagination',
//     clickable: true,
//   },
//   effect: "cards",
//   grabCursor: true,
//   slidesPerView: "auto",
//   centeredSlides: true,
//   cardsEffect: {
//     perSlideOffset: 5,
//     rotate: true,
//     perSlideRotate: 3,
//     slideShadows: false,
//   },
// };

// var optionsDesktop = {
//   centeredSlides: true,
//   grabCursor: true,
//   freeMode: false,
//   loop: true,
//   mousewheel: false,
//   speed: 1000,
//   navigation: {
//     nextEl: ".swiper-button-next",
//     prevEl: ".swiper-button-prev",
//   },
//   breakpoints: {
//     640: {
//       slidesPerView: 1.5,
//     },
//     1024: {
//       slidesPerView: 2,
//     },
//   },
// };
