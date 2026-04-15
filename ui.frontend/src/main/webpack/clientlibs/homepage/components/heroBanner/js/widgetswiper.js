import { initializeSwiper } from "../../../../common/components/swiper/js/swiper-init";

document.addEventListener("DOMContentLoaded", function () {
    try {
        let msmeWidget = document.querySelector(".msmewidgets .swiper-container");
        let msmeLogoWidget = document.querySelector(".widgets .swiper-container");

        if (msmeWidget) {
            msmeWidget.swiper.destroy();
            initializeSwiper(msmeWidget);
        }
        if (msmeLogoWidget) {
            msmeLogoWidget.swiper.destroy();
            initializeSwiper(msmeLogoWidget);
        }

    } catch (error) {
        console.warn("widget error");
    }
});