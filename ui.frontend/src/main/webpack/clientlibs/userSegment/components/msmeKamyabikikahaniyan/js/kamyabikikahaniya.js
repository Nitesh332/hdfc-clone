var panelTestimonial = document.querySelectorAll(".uc-slider");

document.addEventListener("DOMContentLoaded", function () {

    panelTestimonial.forEach(function (container) {
        try {
          var pagination = container.closest('.split-panel-kamiyabi')?.querySelector(
              ".swiper-pagination"
          );
          // var nextButton = container.closest('.split-panel')
          //     .querySelector(".swiper-btn-wrap")
          //     .querySelector(".swiper-button-next");
          // var prevButton = container.closest('.split-panel')
          //     .querySelector(".swiper-btn-wrap")
          //     .querySelector(".swiper-button-prev");
  
  
          var panelSwiper = new Swiper(container, {
              slidesPerView: 2.3,
              spaceBetween: 20,
              autoHeight: false,
              loop: false,
              speed: 1000,
              // If navigation buttons are required
              breakpoints: {
                  0: {
                      slidesPerView: 1.05,
                  },
                  320: {
                      // autoHeight: true,
  
                      spaceBetween: 16,
  
                      pagination: {
                          el: pagination,
                          clickable: true,
                      },
                      navigation: {
                          enabled: false,
                          hiddenClass: "hidden",
                          nextEl: null,
                          prevEl: null,
                      },
                      slidesPerView: 1.2,
                  },
                  767: {
  
                      spaceBetween: 14,
                      pagination: {
                          el: pagination,
                          clickable: true,
                      },
                      slidesPerView: 2,
                  },
                  992: {
                      slidesPerView: 2.1,
                  },
                  1093: {
                      slidesPerView: 3.3
                  },
                  1280: {
                      slidesPerView: 3.3
                  },
                  1366: {
                      slidesPerView: 3.3,
                  },
                  
              },
          });
        } catch (error) { }
    });
})
