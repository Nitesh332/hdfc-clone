import { initializeSwiper } from "../../../../common/components/swiper/js/swiper-init";

export function howToSwiperSlide() {
  try {

    let prevArrow = document.querySelector('.how-to-swiper .swiper-button-prev');
    let nextArrow = document.querySelector('.how-to-swiper .swiper-button-next');
    let inputDiv = document.querySelector('.how-to-swiper .input_get_div');
    if (inputDiv?.dataset.disablebtn != 'true'
      && prevArrow && nextArrow) {
      prevArrow.style.display = 'flex';
      nextArrow.style.display = 'flex';
    }
    if (inputDiv?.dataset.pauseonmouseenter === 'true') {
      let swiperContainer = document.querySelector('.how-to-swiper .swiper-container');

      try {
        swiperContainer.addEventListener('mouseover', () => {
          swiperContainer.swiper?.autoplay.stop();
        });

        swiperContainer.addEventListener('mouseout', (event) => {
          let bcComp = Array.from(swiperContainer.querySelectorAll(".brightcove-container video"));

          let everyCompPaused = bcComp.every(elem => elem.paused);

          if (everyCompPaused && swiperContainer.contains(event.relatedTarget) &&
            !event.target.closest(".video-js ")) {
            setTimeout(() => {
              swiperContainer.swiper?.autoplay.start();


            }, 100);

            setTimeout(() => {
              videojs.getAllPlayers().forEach(function (player) {
                if (player.el().closest(".how-to-swiper") && player.played().length > 0) {
                  player.load();
                }
              });
            }, 200);

          }
        });
      } catch (error) {
        console.error("Error setting swiper pause on hover:", error);
      }
    }
    const navigationMapping = {
      mousewheelControl: {
        mousewheel: {
          enabled: inputDiv?.dataset.mousewheelenable !== 'true',
          forceToAxis: true,
          releaseOnEdges: true
        }
      }
    };
    

    

    

    let autoplayEnabled = inputDiv?.dataset.autoplay === 'true' ? true : false;
    let autoplayDelay = parseInt(inputDiv?.dataset.delay) || 4000;
    let disableOnInteractionEnabled = inputDiv?.dataset.disableoninteraction == 'true' ? true : false;


const navigationKey = inputDiv?.dataset.indicatorshapes !== "defaultOption"
  ? inputDiv.dataset.indicatorshapes
  : 'mousewheelControl';

const navigationOptions = navigationMapping[navigationKey] || {};

// Step 2: Build full Swiper config object
const swiperOptions = {
  lazy: true,
  autoplay: autoplayEnabled
    ? {
        delay: autoplayDelay,
        disableOnInteraction: disableOnInteractionEnabled,
      }
    : false,
  navigation: {
    prevEl: prevArrow,
    nextEl: nextArrow,
  },
  on: {
    touchStart: function (swiper, event) {
      if (event.target.closest('.vjs-control-bar')) {
        swiper.allowTouchMove = false;
      }
    },
    slideNextTransitionStart: function () {
      document.querySelector(".how-to-swiper-title .swiper-container")?.swiper.slideNext();
    },
    slidePrevTransitionStart: function () {
      document.querySelector(".how-to-swiper-title .swiper-container")?.swiper.slidePrev();
    },
  },
  effect: "coverflow",
  loop: true,
  loopAdditionalSlides: 1,
  centeredSlides: true,
  slidesPerView: 1.4,
  coverflowEffect: {
    rotate: 1,
    stretch: 400,
    depth: 488,
    modifier: 1,
    slideShadows: false,
  },
  breakpoints: {
    320: {
      effect: "slide",
      slidesPerView: 1,
      pagination: {
        el: '.how-to-swiper .swiper-pagination',
        clickable: true,
      },
      spaceBetween: 10
    },
    767: {
      slidesPerView: 1,
      stretch: 0,
      depth: 0,
      reverseDirection: false,
      spaceBetween: 10
    },
    992: {
      slidesPerView: 1.3,
      stretch: 100,
      depth: 200,
    },
    1200: {
      slidesPerView: 1.45,
      stretch: 480,
      depth: 400,
    },
  },
};

Object.assign(swiperOptions, navigationOptions);
let centerSlider = new Swiper(".how-to-swiper .swiper-container", swiperOptions);


    document.querySelector(".how-to-swiper")?.
      insertAdjacentElement("afterend", document.querySelector(".how-to-swiper .swiper-btn-wrap"));

    let howtoSwiperCon = document.querySelector(".how-to-swiper .swiper-container");
    if (howtoSwiperCon && howtoSwiperCon.swiper && window.innerWidth < 768) {
      howtoSwiperCon.swiper.pagination.init();
      howtoSwiperCon.swiper.pagination.enable();
    }

    let brightcoveElem = document.querySelectorAll(".howTo-video-slider");
    brightcoveElem?.forEach(function (elem) {
      let data = elem.querySelector(".how-to-swiper-title-container .swiper-container");
      let slides = data.querySelectorAll(".swiper-slide");

      for (const element of slides) {
        if (element.textContent.trim().length > 35) {
          element.closest(".swiper ").classList.add("add-more-height");
          break;
        }
      }

      let brightCoveInterval = setInterval(() => {
        let vPlayers = elem.querySelector(".video-js");

        if (vPlayers) {
          clearInterval(brightCoveInterval);

          let videos = elem.querySelectorAll(".brightcoveplayer video");

          videos?.forEach((e) => {
            e.addEventListener("pause", () => {
              if (data.swiper) {
                data.swiper.destroy();
              }

              initializeSwiper(data);

              let activeSlide = Array.from(elem.querySelectorAll(".how-to-swiper .swiper-container .swiper-slide"))
                ?.filter(slide => slide.classList.contains("swiper-slide-active"));

              const activeSlideIndex = activeSlide[0].dataset.swiperSlideIndex;
              data.swiper.setTransition(0);

              data.swiper.slideTo(activeSlideIndex, 0);

              setTimeout(() => {
                data.swiper.setTransition(300);
              }, 0);

              centerSlider?.on("slideNextTransitionStart", () => {
                data.swiper.slideNext();
              });
              centerSlider?.on("slidePrevTransitionStart", () => {
                data.swiper.slidePrev();
              });
            });
          });

        }
      }, 1000);
    });

  } catch (error) {

  }
}

document.addEventListener("DOMContentLoaded", function () {
  howToSwiperSlide();
})
