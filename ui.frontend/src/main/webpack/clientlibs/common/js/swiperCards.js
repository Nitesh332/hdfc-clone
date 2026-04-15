// // document.addEventListener("DOMContentLoaded", function () {
// //   try {
// //     let swiperWrappers = document.querySelectorAll(".swiper-container .swiper-wrapper");
// //     let screenWidth = window.innerWidth;
// //     if(screenWidth > 768){
// //       if (swiperWrappers) {
// //         swiperWrappers.forEach((swiperWrapper) => {
// //           let swiperSlides = swiperWrapper.querySelectorAll(".swiper-slide");
// //           if (swiperSlides.length <= 3) {
// //             swiperWrapper.style.justifyContent = "center";
// //           }
// //         });
// //       }
// //     }
// //   } catch (error) {
// //     console.log("An error occured while processing the swiper : ", error);
// //   }
// // });


// // Updated

// document.addEventListener("DOMContentLoaded", function () {
//   try {
//     let swiperClassesName = [".find-card_Outer",".fraudpatrolSlider"]
//     let swiperWrappers = document.querySelectorAll(".swiper-container .swiper-wrapper");
//     let screenWidth = window.innerWidth;
//     //appending class
//     swiperClassesName.forEach((className)=>{
//       document.querySelector(className)?.classList.add("removeJustifyContent")
//     })

//     //justify content
//     if(screenWidth > 768){
//       if (swiperWrappers) {
//         swiperWrappers.forEach((swiperWrapper) => {
//             if(swiperWrapper && !swiperWrapper.closest(".swiper-container").closest(".removeJustifyContent")){
//               let swiperSlides = swiperWrapper.querySelectorAll(".swiper-slide");
//               if (swiperSlides.length <= 3) {
//                 swiperWrapper.style.justifyContent = "center";
//             }
//             }
//         });
//       }
//     }
//   } catch (error) {
//     console.log("An error occured while processing the swiper : ", error);
//   }
// });