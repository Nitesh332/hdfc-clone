var kaCardsSlider;
import { addManualAnimation } from "../../../../category/components/whatsNewSwiper/js/ccWhatsNew";
import { initializeSwiper } from "../../../../common/components/swiper/js/swiper-init";
document.addEventListener("DOMContentLoaded", function () {
  // tradetabServicesSlider();
  try {
    let multipleComponent = document.querySelector(".kissanAccountSliderMultiple");
    if (multipleComponent){
      document.querySelectorAll(".kissanAccountSliderMultiple").forEach(function (element) {
        kissanAccountSliderTwo(element);
      });
    } else {
      kissanAccountSlider();
    }
  } catch (error) {
    
  }
});

window.addEventListener('scroll', function () {
  try {
    addManualAnimation(document.querySelector('.container.faqManualAnimate'));
    addManualAnimation(document.querySelector('.container.accordionManualAnimate'));
  } catch (e) {

  }
});

function kissanAccountSlider() {

  const jsLoadButton = document.querySelector(".load-cards");
  if (
    document.querySelectorAll(".agri-kissan-account .swiper-slide").length > 3
  ) {
    const swiperSlides = document.querySelectorAll(
      ".agri-kissan-account .swiper-slide"
    );
    const lastThreeCards = Array.from(swiperSlides).slice(3);
    lastThreeCards.forEach((slide) => {
      slide.classList.add("card-hidden");
    });
  }

  try {
    jsLoadButton?.addEventListener("click", function (e) {
      const swiperSlides = document.querySelectorAll(
        ".agri-kissan-account .swiper-slide"
      );
      const lastThreeCards = Array.from(swiperSlides).slice(3);
      lastThreeCards.forEach((slide) => {
        slide.classList.toggle("card-hidden");
      });
  
      if (window.innerWidth < 991) {
        document.querySelector("#kisanAccount .swiper-container").swiper.destroy(true, true);
        var swiperContainer=document.querySelector("#kisanAccount .swiper-container");
        initializeSwiper(swiperContainer);
      }
  
      if (jsLoadButton.querySelector(".cmp-button-cta__text").textContent.trim() === "Load More") {
        jsLoadButton.querySelector(".cmp-button-cta__text").textContent = "Load Less";
  
        // kaCardsSlider.slideTo(0, 500);
      } else {
        jsLoadButton.querySelector(".cmp-button-cta__text").textContent = "Load More";
        document.querySelector("#kisanAccount").scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
  
        // kaCardsSlider.slideTo(3, 500);
      }
    });
  } catch (error) {
    console.log(error)
  }

}

function kissanAccountSliderTwo(element) {
  const jsLoadButton = element.querySelector(".load-cards");
  if (
    element.querySelectorAll(".swiper-slide").length > 3
  ) {
    const swiperSlides = element.querySelectorAll(
      ".swiper-slide"
    );
    const lastThreeCards = Array.from(swiperSlides).slice(3);
    lastThreeCards.forEach((slide) => {
      slide.classList.add("card-hidden");
    });
  }

  try {
    jsLoadButton?.addEventListener("click", function (e) {
      const swiperSlides = element.querySelectorAll(
        ".swiper-slide"
      );
      const lastThreeCards = Array.from(swiperSlides).slice(3);
      lastThreeCards.forEach((slide) => {
        slide.classList.toggle("card-hidden");
      });
  
      if (window.innerWidth < 991) {
        element.querySelector("#kisanAccount .swiper-container").swiper.destroy(true, true);
        var swiperContainer=element.querySelector("#kisanAccount .swiper-container");
        initializeSwiper(swiperContainer);
      }
  
      if (jsLoadButton.querySelector(".cmp-button-cta__text").textContent.trim() === "Load More") {
        jsLoadButton.querySelector(".cmp-button-cta__text").textContent = "Load Less";
  
        // kaCardsSlider.slideTo(0, 500);
      } else {
        jsLoadButton.querySelector(".cmp-button-cta__text").textContent = "Load More";
        element.querySelector("#kisanAccount").scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
  
        // kaCardsSlider.slideTo(3, 500);
      }
    });
  } catch (error) {
    console.log(error)
  }

}