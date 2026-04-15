import { initializeSwiper } from "../../../../common/components/swiper/js/swiper-init";
document.addEventListener("DOMContentLoaded", function () {
    try {
        let gallerySlider = document.querySelector(".gallery-slider .swiper-container");
        let successStories = document.querySelectorAll(".success-stories-swiper");
        let lefttab = document.querySelector(".left-tabs .swiper-container");
        let mobiletab = document.querySelector(".mobile-tabs .swiper-container");
        if (gallerySlider) {
            initializeSwiper(gallerySlider);
        }
        if (successStories) {
            successStories.forEach(function (successStoriesEle) {
                var successSwiperContainer = successStoriesEle.querySelector(".swiper-container");
                successSwiperContainer.swiper.destroy();
                initializeSwiper(successSwiperContainer);
               
            })
        }
        if (mobiletab && window.innerWidth < 991) {
            initializeSwiper(mobiletab);
        }
        if (window.innerWidth > 991 && gallerySlider && lefttab) {
            gallerySlider.swiper.controller.control = lefttab.swiper;
            lefttab.swiper.controller.control = gallerySlider.swiper;
        } else {
            gallerySlider.swiper.controller.control = mobiletab.swiper;
            mobiletab.swiper.controller.control = gallerySlider.swiper;
        }
    } catch (error) {
        console.warn("Error!")
    }


})