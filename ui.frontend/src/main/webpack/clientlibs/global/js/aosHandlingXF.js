
import { initializeSwiper } from "../../common/components/swiper/js/swiper-init";
document.addEventListener("DOMContentLoaded", function () {
    if (window.location.href.includes("experience-fragments") || document.body.classList.contains("xf-web-container")) {
        document.querySelectorAll('[data-aos]').forEach(el => {
            el.classList.add("aos-animate");
        });
        document.querySelectorAll(".hbt-arrow")?.forEach(function (el) {
            el.classList.add("active");
        })
        document.querySelectorAll(".swiper-container")?.forEach(function (el) {
            if (el.swiper) {
                el.swiper.destroy(true, true);
                initializeSwiper(el)
            } else {
                initializeSwiper(el)
            }
        });
        document.querySelectorAll('.lozad').forEach(el => {
            el.classList.remove('lozad');
        });
    }
})