// Typing Effect on search
// function typePlaceholder() {
//   const placeholderText = "Find products, read blogs and more";
//   const placeholder = document.getElementById("smartSearch");
//   let index = 0;
//   let isDeleting = false;

//   function startTyping() {
//     if (!isDeleting && index <= placeholderText.length) {
//       placeholder.setAttribute(
//         "placeholder",
//         placeholderText.slice(0, index) + "|"
//       );
//       index++;
//       if (index === placeholderText.length + 1) {
//         isDeleting = true;
//         index--;
//         setTimeout(() => {
//           isDeleting = false;
//         }, 2000); // Wait for 5 seconds before starting animation again
//       }
//     } else if (isDeleting && index >= 0) {
//       placeholder.setAttribute(
//         "placeholder",
//         placeholderText.slice(0, index) + "|"
//       );
//       index--;
//       if (index === 0) {
//         clearInterval(typingInterval);
//         index = 0;
//         typingInterval = setInterval(startTyping, 80);
//       }
//     }
//   }

//   let typingInterval = setInterval(startTyping, 80);
// }

// typePlaceholder();
// End of Typing text placeholder

// Search popup code
// const inputFieldsearch = document.getElementById("smartSearch");
// const js_smartSearchInput = document.querySelectorAll(".js_smartSearchInput");
// const iconClose = document.getElementById("icon-close");
// const infoDiv = document.getElementById("infoDiv");
// const inputSearchContainer = document.querySelector(".inputSearch-container");
// const lookingForContainer = document.querySelector(".lookingFor-container");
// const suggestedContainer = document.querySelector(".suggested-container");

// iconClose.addEventListener("click", () => {
//   inputFieldsearch.value = ""; // Clear the input
//   iconClose.style.display = "none"; // Hide iconClose

//   // Show inputSearchContainer and hide suggestedContainer and lookingForContainer
//   inputSearchContainer.style.display = "block";
//   suggestedContainer.style.display = "none";
//   lookingForContainer.style.display = "none";

//   inputFieldsearch.focus(); // Keep focus on the inputFieldsearch
// });

// inputFieldsearch.addEventListener("input", () => {
//   iconClose.style.display =
//     inputFieldsearch.value.trim() !== "" ? "inline-block" : "none";
//   infoDiv.style.display =
//     inputFieldsearch.value.trim() !== "" ? "block" : "none";
//   inputFieldsearch.value.trim() !== "" ? "block" : "none";
//   if (inputSearchContainer.style.display !== "block") {
//     suggestedContainer.style.display = "none";
//     lookingForContainer.style.display = "none";
//     inputSearchContainer.style.display = "none";
//   }
//   const lookingForVisible = lookingForContainer.style.display === "block";
//   const suggestedVisible = suggestedContainer.style.display === "block";
//   const inputSearchVisible = inputSearchContainer.style.display === "block";

//   if ((lookingForVisible || suggestedVisible) && inputSearchVisible) {
//     inputSearchContainer.style.display = "none";
//   } else if (inputFieldsearch.value.trim() === "") {
//     // Show inputSearchContainer when input is clear
//     inputSearchContainer.style.display = "block";
//   }
//   if ((lookingForVisible || suggestedVisible) && inputSearchVisible) {
//     inputSearchContainer.style.display = "none";
//   }
// });
// js_smartSearchInput.forEach((element) => {
//   element.addEventListener("click", () => {
//     setTimeout(() => {
//       infoDiv.style.display = "none";
//       // iconClose.style.display = "none";
//       iconClose.style.display = "none";
//       // window.scrollTo(0, 0);
//       document.documentElement.classList.add("noScroll");
//       const targetElement = document.getElementById("search-module");
//       const targetOverlay = document.getElementById("search-Overlay");
//       const searchWrapper = document.querySelector(".search_wrapper"); // Assuming .search_wrapper is a class
//       const inputSearchContainer = document.querySelector(
//         ".inputSearch-container"
//       );

//       if (targetElement && targetOverlay && searchWrapper) {
//         targetElement.classList.add("search-change");
//         targetOverlay.classList.add("overlayVisible");
//         // searchWrapper.style.position = "static"; // Change 'search_wrapper' position
//         searchWrapper.classList.add("active"); // Change 'search_wrapper' position
//         if (
//           targetOverlay.classList.contains("overlayVisible") &&
//           (lookingForContainer.style.display === "block" ||
//             suggestedContainer.style.display === "block")
//         ) {
//           inputSearchContainer.style.display = "none";
//         } else {
//           inputSearchContainer.style.display = "block";
//         }
//       }
//       setTimeout(() => {
//         document.querySelector("#smartSearch").focus();
//         inputFieldsearch.removeAttribute("readonly");
//         // inputFieldsearch.blur(); // Need to check after Build
//       }, 1000);
//     }, 100);
//   });
// });
// js_smartSearchInput.forEach((element) =>{
//   element.addEventListener("touchstart", () => {
//     setTimeout(() => {
//       this.focus();
//     }, 2000);
//   });
// })
// js_smartSearchInput.forEach((element) => {
//   element.addEventListener("touchstart", function () {
//     this.setAttribute("readonly", ""); // Set and remove readonly
//     this.removeAttribute("readonly");
//     setTimeout(() => {
//       this.focus();

//       // Trigger a virtual click event
//       // var event = new Event('click', {
//       //   bubbles: true,
//       //   cancelable: true,
//       // });
//       // this.dispatchEvent(event);
//     }, 100);
//   });
// });
// inputFieldsearch.addEventListener("click", () => {
//   infoDiv.style.display = "none";
//   // iconClose.style.display = "none";
//   iconClose.style.display = "none";
//   window.scrollTo(0, 0);
//   document.documentElement.classList.add("noScroll");
//   const targetElement = document.getElementById("search-module");
//   const targetOverlay = document.getElementById("search-Overlay");
//   const searchWrapper = document.querySelector(".search_wrapper"); // Assuming .search_wrapper is a class
//   const inputSearchContainer = document.querySelector(".inputSearch-container");

//   if (targetElement && targetOverlay && searchWrapper) {
//     targetElement.classList.add("search-change");
//     targetOverlay.classList.add("overlayVisible");
//     searchWrapper.style.position = "static"; // Change 'search_wrapper' position
//     if (
//       targetOverlay.classList.contains("overlayVisible") &&
//       (lookingForContainer.style.display === "block" ||
//         suggestedContainer.style.display === "block")
//     ) {
//       inputSearchContainer.style.display = "none";
//     } else {
//       inputSearchContainer.style.display = "block";
//     }
//   }
//   setTimeout(() => {
//     inputFieldsearch.removeAttribute("readonly");
//     inputFieldsearch.blur(); // Need to check after Build
//   }, 1000);
// });

// document.addEventListener("click", (event) => {
//   const searchWrapper = document.querySelector(".search_wrapper");
//   const targetOverlay = document.getElementById("search-Overlay");
//   const targetElement = document.getElementById("search-module");

//   if (
//     !searchWrapper.contains(event.target) &&
//     targetOverlay.classList.contains("overlayVisible")
//   ) {
//     targetOverlay.classList.remove("overlayVisible");
//     // searchWrapper.style.position = "relative";
//     searchWrapper.classList.remove("active");
//     document.documentElement.classList.remove("noScroll");
//     if (targetElement) {
//       targetElement.classList.remove("search-change");
//     }
//     inputFieldsearch.value = "";
//     inputSearchContainer.style.display = "none";
//     lookingForContainer.style.display = "none";
//     suggestedContainer.style.display = "none";
//   }
//   if (event.target === targetOverlay) {
//     targetOverlay.classList.remove("overlayVisible");
//     // searchWrapper.style.position = "relative";
//     searchWrapper.classList.remove("active");
//     document.documentElement.classList.remove("noScroll");
//     if (targetElement) {
//       targetElement.classList.remove("search-change");
//     }
//     inputFieldsearch.value = "";
//     inputSearchContainer.style.display = "none";
//     lookingForContainer.style.display = "none";
//     suggestedContainer.style.display = "none";
//     inputFieldsearch.setAttribute("readonly", "true");
//   }
// });

// const searchOverlay = document.getElementById("search-Overlay");
// searchOverlay.addEventListener("click", () => {
//   if (searchOverlay.classList.contains("overlayVisible")) {
//     searchOverlay.classList.remove("overlayVisible");
//     const searchWrapper = document.querySelector(".search_wrapper");
//     // searchWrapper.style.position = "relative";
//     searchWrapper.classList.remove("active");
//     document.documentElement.classList.remove("noScroll");
//     // Hide containers when overlay is removed
//     inputFieldsearch.value = "";
//     inputSearchContainer.style.display = "none";
//     lookingForContainer.style.display = "none";
//     suggestedContainer.style.display = "none";
//     iconClose.style.display = "none";
//   }
// });

// const closeOverlayinner = document.querySelector(".close-overlay");
// closeOverlayinner.addEventListener("click", () => {
//   const searchWrapper = document.querySelector(".search_wrapper"); // Assuming .search_wrapper is a class
//   // searchWrapper.style.position = "relative"; // Reset 'position' when overlay is not visible
//   searchWrapper.classList.remove("active");
//   document.documentElement.classList.remove("noScroll");
//   const targetOverlay = document.getElementById("search-Overlay");
//   if (targetOverlay.classList.contains("overlayVisible")) {
//     targetOverlay.classList.remove("overlayVisible");
//     const targetElement = document.getElementById("search-module");
//     if (targetElement) {
//       targetElement.classList.remove("search-change");
//     }
//     inputFieldsearch.value = "";
//     inputSearchContainer.style.display = "none";
//     lookingForContainer.style.display = "none";
//     suggestedContainer.style.display = "none";
//     iconClose.style.display = "none";
//     inputFieldsearch.setAttribute("readonly", "true");
//     // const searchInput = document.querySelector(".search-input");
//     // searchInput.focus();
//   }
// });
// closeOverlayinner.addEventListener("keydown", (event) => {
//   if (event.key === "Enter") {
//     const targetOverlay = document.getElementById("search-Overlay");
//     if (targetOverlay.classList.contains("overlayVisible")) {
//       targetOverlay.classList.remove("overlayVisible");
//       const targetElement = document.getElementById("search-module");
//       if (targetElement) {
//         targetElement.classList.remove("search-change");
//       }
//       inputFieldsearch.value = "";
//       inputSearchContainer.style.display = "none";
//       lookingForContainer.style.display = "none";
//       suggestedContainer.style.display = "none";
//       iconClose.style.display = "none";
//     }
//   }
// });

// const popularTiles = document.querySelectorAll(".popular-tiles");
// popularTiles.forEach((tile) => {
//   function handleActivation() {
//     inputSearchContainer.style.display = "none";
//     lookingForContainer.style.display = "block";
//     suggestedContainer.style.display = "none";
//     const searchInput = document.querySelector(".search-input");
//     // searchInput.focus();
//   }

//   tile.addEventListener("click", handleActivation);

//   tile.addEventListener("keydown", (event) => {
//     if (event.key === "Enter") {
//       handleActivation();
//     }
//   });
// });

// const suggestedInputsearch = document.querySelectorAll(".lookingfor_title");
// suggestedInputsearch.forEach((tile) => {
//   function handleActivation() {
//     inputSearchContainer.style.display = "none";
//     lookingForContainer.style.display = "none";
//     suggestedContainer.style.display = "block";
//     const searchInput = document.querySelector(".search-input");
//     // searchInput.focus();
//   }

//   tile.addEventListener("click", handleActivation);

//   tile.addEventListener("keydown", (event) => {
//     if (event.key === "Enter") {
//       handleActivation();
//     }
//   });
// });
// const inputSearchTitles = document.querySelectorAll(
//   ".lookingfor_title, .popular-tiles"
// );
// inputSearchTitles.forEach((tile) => {
//   tile.addEventListener("click", () => {
//     inputSearchContainer.style.display = "none";
//   });
// });

// const searchOverlay = document.getElementById("search-Overlay");

// searchOverlay.addEventListener("keydown", (event) => {
//   const searchInput = document.querySelector(".search-input");
//   const closeOverlay = document.querySelector(".close-overlay");
//   const popularTiles = document.querySelectorAll(".popular-tiles");
//   const overlayVisible = searchOverlay.classList.contains("overlayVisible");

//   if (overlayVisible && event.key === "Tab") {
//     const focusableElements = [
//       searchOverlay.querySelectorAll(
//         'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
//       ),
//     ];
//     const firstElement = focusableElements[0];
//     const lastElement = focusableElements[focusableElements.length - 1];

//     if (event.shiftKey && document.activeElement === firstElement) {
//       event.preventDefault();
//       lastElement.focus();
//     } else if (!event.shiftKey && document.activeElement === lastElement) {
//       event.preventDefault();
//       searchInput.focus();
//     }
//   }
// });

// window.addEventListener("scroll", function () {
//   // Select the element you want to modify
//   var searchWrapper = document.querySelector(".search_wrapper");
//   var screenWidth = window.innerWidth;
//   if (screenWidth > 1280 && window.scrollY > 0) {
//     searchWrapper.style.bottom = "-38px";
//   } else {
//     searchWrapper.style.bottom = "-38px";
//   }
// });

// const section2 = document.getElementById("section2");
// const searchDiv = document.getElementById("search-module");

// function handleScroll() {
//   const isSection2InView =
//     section2.getBoundingClientRect().top <= window.innerHeight;

//   if (isSection2InView) {
//     searchDiv.classList.add("sticky");
//   } else {
//     searchDiv.classList.remove("sticky");
//   }
// }

// window.addEventListener("scroll", handleScroll);
// handleScroll(); // Initial check on page load

// window.addEventListener("load", videoSwiper);
// window.addEventListener("resize", videoSwiper);

// function videoSwiper() {
//   var winWidth = window.innerWidth || document.documentElement.clientWidth;

//   if (winWidth < 992) {
//     var swiper = new Swiper(".search-videoslider", {
//       slidesPerView: 1,
//       spaceBetween: 40,
//       loop: false,
//       initialSlide: 0,
//       effect: "slide",
//       slidesOffsetBefore: 0,
//       pagination: {
//         el: ".swiper-pagination",
//         clickable: true,
//       },
//       breakpoints: {
//         320: {
//           spaceBetween: 20,
//         },
//         767: {
//           spaceBetween: 30,
//         },
//       },
//     });
//   }
// }
