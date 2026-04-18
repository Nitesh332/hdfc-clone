// document.addEventListener("DOMContentLoaded", function () {
//   nriAccountSlider();
//   nriDepositsSlider();
//   nriloanSlider();
//   nriCardCarousel();
//   nriinvestmentSlider();
//   setTimeout(function () {
//     // AOS.refresh();
//   }, 500);
// });

// function nriAccountSlider() {
//   if (window.innerWidth < 991) {
//     var benfeat = new Swiper(".nri-account-card-collection", {
//       slidesPerView: 3,
//       spaceBetween: 28,
//       loop: false,
//       speed: 1000,
//       autoWidth: true,
//       pagination: {
//         el: ".nri-account-swiper-pagination",
//         clickable: true,
//       },
//       breakpoints: {
//         320: {
//           slidesPerView: 1.05,
//           spaceBetween: 10,
//         },
//         415: {
//           slidesPerView: 1.25,
//         },
//         575: {
//           slidesPerView: 1.5,
//           spaceBetween: 14,
//         },
//         768: {
//           slidesPerView: 2,
//         },
//       },
//     });
//   }
// }

// function nriDepositsSlider() {
//   if (window.innerWidth < 991) {
//     var benfeat = new Swiper(".nri-deposits-card-collection", {
//       slidesPerView: 3,
//       spaceBetween: 28,
//       loop: false,
//       speed: 1000,
//       autoWidth: true,
//       pagination: {
//         el: ".nri-deposits-swiper-pagination",
//         clickable: true,
//       },
//       breakpoints: {
//         320: {
//           slidesPerView: 1.05,
//           spaceBetween: 10,
//         },
//         415: {
//           slidesPerView: 1.25,
//         },
//         575: {
//           slidesPerView: 1.5,
//           spaceBetween: 14,
//         },
//         768: {
//           slidesPerView: 2,
//         },
//       },
//     });
//   }
// }

// function nriloanSlider() {
//   var nriloanSlider = new Swiper(".nriloanSlider", {
//     slidesPerView: 3,
//     spaceBetween: 21,
//     loop: false,
//     speed: 1000,
//     navigation: {
//       nextEl: ".nri-loan-swiper-next",
//       prevEl: ".nri-loan-swiper-prev",
//     },
//     pagination: {
//       el: ".nriloan-pagination",
//       clickable: true,
//     },
//     breakpoints: {
//       320: {
//         slidesPerView: 1.05,
//         spaceBetween: 10,
//       },
//       415: {
//         slidesPerView: 1.25,
//       },
//       575: {
//         slidesPerView: 1.5,
//         spaceBetween: 14,
//       },
//       // 768: {
//       //     slidesPerView: 1.5,
//       // },
//       1199: {
//         slidesPerView: 2.4,
//       },

//       1280: {
//         slidesPerView: 2.2,
//       },
//     },
//   });
// }

// function nriinvestmentSlider() {
//   var benfeat = new Swiper(".nriinvestmentSlider", {
//     slidesPerView: 3.5,
//     spaceBetween: 21,
//     loop: false,
//     speed: 1000,
//     autoWidth: true,
//     navigation: {
//       nextEl: ".nri-inv-swiper-next",
//       prevEl: ".nri-inv-swiper-prev",
//     },
//     pagination: {
//       el: ".nri-inv-pagination",
//       clickable: true,
//     },
//     breakpoints: {
//       320: {
//         slidesPerView: 1.05,
//         spaceBetween: 10,
//       },
//       415: {
//         slidesPerView: 1.25,
//       },
//       575: {
//         slidesPerView: 1.5,
//         spaceBetween: 14,
//       },
//       991: {
//         slidesPerView: 2.5,
//       },
//       1200: {
//         slidesPerView: 3.5,
//       },
//     },
//   });
// }

// function nriCardCarousel() {
//   var swiper = new Swiper("#networthCardsMain", {
//     spaceBetween: 32,
//     loop: false,
//     pagination: {
//       el: ".networthSlider",
//       clickable: true,
//     },
//     breakpoints: {
//       320: {
//         slidesPerView: 1.3,
//         spaceBetween: 16,
//         loop: false,
//       },
//       768: {
//         slidesPerView: 3,
//       },
//       991: {
//         slidesPerView: 4,
//       },

//       1280: {
//         slidesPerView: 5,
//       }
//     },
//   });
// }

// document.addEventListener("DOMContentLoaded", function () {
//   const viewDetailButton = document.querySelector(".js_collapse");
//   const calcAmtInnerWrap = document.querySelectorAll(".calc-amt-wrap");

//   if (viewDetailButton) {
//     viewDetailButton.addEventListener("click", function (e) {
//       e.target.classList.toggle('active');
//       calcAmtInnerWrap.forEach(function (element) {
//         element.classList.toggle("show");
//       });
//     });
//   }
// });

// const nriBanner = new Swiper(".nri-banner-carousel", {
//   slidesPerView: 1,

//   // If we need pagination
//   pagination: {
//     el: ".nri-banner-pagination",
//     clickable: true,
//   },
// });
