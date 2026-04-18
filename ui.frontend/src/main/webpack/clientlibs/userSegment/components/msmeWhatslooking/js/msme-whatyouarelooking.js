// var panelCardsMsme = document.querySelectorAll(".msmeCardSlider");

// document.addEventListener("DOMContentLoaded", function () {

//     panelCardsMsme.forEach(function (container) {
//         var pagination = container.closest('.msme-whatslooking-wrap').querySelector(
//             ".swiper-pagination"
//         );
//         var nextButton = container.closest('.msme-whatslooking-wrap')
//             .querySelector(".swiper-btn-wrap")
//             .querySelector(".swiper-button-next");
//         var prevButton = container.closest('.msme-whatslooking-wrap')
//             .querySelector(".swiper-btn-wrap")
//             .querySelector(".swiper-button-prev");


//         var panelSwiper = new Swiper(container, {
//             slidesPerView: 2.3,
//             spaceBetween: 20,
//             autoHeight: false,
//             loop: false,
//             speed: 1000,
//             navigation: {
//                 nextEl: nextButton,
//                 prevEl: prevButton,
//             },
//             // If navigation buttons are required
//             breakpoints: {
//                 0: {
//                     slidesPerView: 1.05,
//                 },
//                 320: {
//                     // autoHeight: true,
//                     spaceBetween: 8,
//                     pagination: {
//                         el: pagination,
//                         clickable: true,
//                     },
//                     navigation: {
//                         enabled: false,
//                         hiddenClass: "hidden",
//                         nextEl: null,
//                         prevEl: null,
//                     },
//                     slidesPerView: 1.7,
//                 },
//                 767: {

//                     pagination: {
//                         el: pagination,
//                         clickable: true,
//                     },
//                     slidesPerView: 4.1,
//                 },
//                 992: {
//                     slidesPerView: 4.5,
//                     spaceBetween: 24,
//                 },
//                 1366: {
//                     // slidesPerView: 5.3,
//                     slidesPerView: 6,
//                 },
//                 // 1400: {
//                 //     slidesPerView: 6.3,
//                 // },
//             },
//         });
//     });
// })
