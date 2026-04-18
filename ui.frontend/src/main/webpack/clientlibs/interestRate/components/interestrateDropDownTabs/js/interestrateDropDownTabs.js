// document.addEventListener("DOMContentLoaded", function () {
//   loadMoreContent();

//   setTimeout(function () {
//     // AOS.refresh();
//   }, 500);
// });

// var shareButtons = document.querySelectorAll(".social-share-links");

// shareButtons.forEach(function (shareButton) {
//   shareButton.addEventListener("click", (e) => {
//     e.preventDefault();
//     if (shareButton.contains(e.target)) {
//       if (
//         shareButton.nextElementSibling &&
//         shareButton.nextElementSibling.classList.contains("share-dropdown")
//       ) {
//         shareButton.nextElementSibling.classList.toggle("show");
//       }
//     }
//   });
// });

// window.addEventListener("click", (e) => {
//   shareButtons.forEach(function (shareButton) {
//     if (!shareButton.contains(e.target)) {
//       if (
//         shareButton.nextElementSibling &&
//         shareButton.nextElementSibling.classList.contains("share-dropdown") &&
//         shareButton.nextElementSibling.classList.contains("show")
//       ) {
//         shareButton.nextElementSibling.classList.remove("show");
//       }
//     }
//   });
// });

// const headings = document.querySelectorAll(".rate-heading");

// headings.forEach((heading) => {
//   heading.addEventListener("click", function () {
//     let mainTab = heading.getAttribute("data-tab");
//     document.querySelector(".ir-mainTabs").classList.remove("show");
//     document.querySelector(mainTab).classList.add("show");

//     document.querySelector("#ilservicescharges").scrollIntoView({
//       behavior: "smooth",
//       block: "nearest",
//     });
//     const isActive = this.classList.contains("active");
//     headings.forEach((el) => el.classList.remove("active"));
//     if (isActive) {
//       this.classList.add("active");
//     }
//   });
// });

// const subheadings = document.querySelectorAll(".rate-list-heading");

// subheadings.forEach((heading) => {
//   heading.addEventListener("click", function () {
//     const isActive = this.classList.contains("active");
//     subheadings.forEach((el) => el.classList.remove("active"));
//     const listOpt = this.nextElementSibling;
//     if (isActive) {
//       this.classList.add("active");

//       // listOpt.style.display = 'block';
//     } else {
//       // listOpt.style.display = 'none';
//     }
//   });
// });

// const desktoph = document.getElementById("desktop-header"),
//   headermobile = document.querySelector(".header-mobile"),
//   navLevel2Wrapp = document.querySelector(".navLevel2Wrapp"),
//   desktophHeight = desktoph.offsetHeight,
//   headermobileHeight = headermobile.offsetHeight,
//   navLevel2WrappHeight = navLevel2Wrapp.offsetHeight,
//   headerHeight = parseInt(
//     window.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop
//   );
// let windowWidth = window.innerWidth;
// document.addEventListener("DOMContentLoaded", function () {
//   const e = document.querySelectorAll('.rate-list a[href^="#"]');
//   e.forEach(function (t) {
//     t.addEventListener("click", function (n) {
//       n.preventDefault(), window.removeEventListener("scroll", o);
//       const i = t.getAttribute("href").substring(1),
//         d = document.getElementById(i),
//         c = d.getBoundingClientRect().top + window.scrollY - headerHeight;
//       d &&
//         (window.scrollTo({
//           top: c,
//           behavior: "smooth",
//         }),
//         e.forEach((e) => e.classList.remove("active")),
//         t.classList.add("active"),
//         setTimeout(function () {
//           window.addEventListener("scroll", o);
//         }, 1e3));
//     });
//   });
//   const t = document.querySelectorAll(".ir-panel");
//   function o() {
//     t.forEach((t, o) => {
//       (function (e) {
//         const t = e.getBoundingClientRect();
//         let o = 0;
//         const n = window.innerHeight || document.documentElement.clientHeight;
//         return (
//           (o =
//             windowWidth < 1400 ? t.top + t.height / 1.5 : t.top + t.height / 1),
//           o > 0 && o < n
//         );
//       })(t) &&
//         e.forEach(function (t) {
//           e.forEach((e) => e.classList.remove("active")),
//             e[o].classList.add("active");
//         });
//     });
//   }
//   window.addEventListener("scroll", o), o();
// });

// const loadMoreContent = () => {
//   const jsCollapse = document.querySelectorAll(".js_collapse");
//   if (jsCollapse) {
//     jsCollapse.forEach((item) => {
//       item.addEventListener("click", (e) => {
//         // Selecting the previous sibling element with class 'loadMore-content'
//         const previousContent = e.target.parentElement.previousElementSibling;
//         if (
//           previousContent &&
//           previousContent.classList.contains("loadMore-content")
//         ) {
//           previousContent.classList.toggle("show"); // Toggle the class 'show'

//           // Toggle text between 'Load More' and 'Load Less'
//           if (item.textContent === "Load More") {
//             item.textContent = "Load Less";
//           } else {
//             item.textContent = "Load More";
//           }
//         }
//       });
//     });
//   }
// };

// var readmoreXs = document.querySelector(".readMoreXs");
// if (readmoreXs) {
//   readmoreXs.addEventListener("click", function (e) {
//     e.target.classList.add("hidden");
//     e.target.parentElement.nextElementSibling.classList.toggle("show");
//     // if (readmoreXs.textContent == 'Read More') {
//     //   readmoreXs.textContent = 'Read Less';
//     // } else {
//     //   readmoreXs.textContent = 'Read More';
//     // }
//   });
// }

// var readLesseXs = document.querySelector(".readLessXs");
// if (readLesseXs) {
//   readLesseXs.addEventListener("click", function (e) {
//     e.target.parentElement.classList.toggle("show");
//     e.target.parentElement.previousElementSibling
//       .querySelector(".readMoreXs")
//       .classList.remove("hidden");
//     // if (readmoreXs.textContent == 'Read More') {
//     //   readmoreXs.textContent = 'Read Less';
//     // } else {
//     //   readmoreXs.textContent = 'Read More';
//     // }
//   });
// }

// // const selectorWrapList = document.querySelectorAll(".selector-wraplist");
// const selectorWrapList = document.querySelectorAll(".dropdown-wrapper");

// // window.addEventListener("click", (event) => {
// //   selectorWrapList.forEach((optionMenu) => {
// //     if (!optionMenu.contains(event.target)) {
// //       optionMenu.classList.remove("active");
// //     }
// //   });
// // });

// selectorWrapList.forEach((optionMenu) => {
//   optionMenu.addEventListener("click", function (event) {
//     // if (!optionMenu.contains(event.target)) {
//     //   optionMenu.classList.remove("active");
//     // }
//     optionMenu.querySelector(".cmp-tabs__tablist").classList.toggle("show");
//     optionMenu
//       .querySelector(".dropdown-active-item")
//       .classList.toggle("rotate");
//   });
// });

// // Function to handle adding 'active' class on Enter key press
// var handleEnterKeyPress = (event) => {
//   if (event.key === "Enter") {
//     const targetElement = event.target;
//     if (targetElement.classList.contains("dropdown-wrapper")) {
//       targetElement.classList.add("active");
//     }
//   }
// };

// // Add keydown event listeners for elements with tabindex
// document.querySelectorAll("[tabindex]").forEach((element) => {
//   element.addEventListener("keydown", handleEnterKeyPress);
// });

// selectorWrapList.forEach((optionMenu) => {
//   const options = optionMenu.querySelectorAll(".cmp-tabs__tab");
//   const sBtn_text = optionMenu.querySelector(".sBtn-text");
//   sBtn_text.innerText = options[0].innerText;
// });

// selectorWrapList.forEach((optionMenu) => {
//   // const selectBtn = optionMenu.querySelector(".select-btn");
//   const selectBtn = optionMenu.querySelector(".dropdown-active-item");
//   const options = optionMenu.querySelectorAll(".cmp-tabs__tab");
//   // const options = optionMenu.querySelectorAll(".select-option");
//   const sBtn_text = optionMenu.querySelector(".sBtn-text");

//   options.forEach((option) => {
//     option.addEventListener("click", (e) => {
//       selectorWrapList.forEach((menu) => {
//         if (menu !== optionMenu) {
//           menu.classList.remove("active");
//         }
//       });
//       optionMenu.classList.toggle("active");

//       let toggleVal = e.target.getAttribute("data-toggle");

//       let tabSwitch = e.target
//         .closest(".dropdown-tabs")
//         .querySelectorAll(".panelcontainer");

//       tabSwitch.forEach((tab) => {
//         if (tab.classList.contains(toggleVal)) {
//           tab.classList.add("show");
//           tab.querySelector(".irmobile-tab-item").click();
//         } else {
//           tab.classList.remove("show");
//         }
//       });

//       // let selectedOption = option.querySelector("cmp-tabs__tab").innerText;
//       let selectedOption = option.innerText;
//       sBtn_text.innerText = selectedOption;
//       optionMenu.classList.remove("active");
//     });
//   });
// });

// var xsMainTab = document?.querySelectorAll(".irXs-tabsWrap .cmp-tabs__tab");
// xsMainTab?.forEach((item) => {
//   item.addEventListener("click", function () {
//     let mainTab = item.getAttribute("data-toggle");
//     document.querySelector(".ir-mainTabs").classList.remove("show");
//     document.querySelector(mainTab).classList.add("show");
//   });
// });

// // var irmobileTabItem = document.querySelectorAll(".irmobile-tab-item");
// // irmobileTabItem.forEach((item) => {
// //   item.addEventListener("click", function (e) {
// //     irmobileTabItem.forEach((tab) => {
// //       tab.classList.remove("cmp-tabs__tab--active");
// //     });
// //     this.classList.add("cmp-tabs__tab--active");

// //     this.scrollIntoView({
// //       behavior: "smooth",
// //       block: "nearest",
// //     });
// //     let showTab = item.getAttribute("data-tab");

// //     document.querySelectorAll(".ir-panel").forEach((panel) => {
// //       panel.classList.remove("showTab");
// //     });
// //     document.querySelector(showTab).classList.add("showTab");
// //   });
// // });

// function createPDF(e) {
//   var element = document.querySelector(
//     ".fdAmtContent.cmp-tabs__tabpanel--active table"
//   ); //e.closest('.responsivegrid').querySelector('.fdAmount-tablewrap');
//   // element.classList.add("active");
//   // html2pdf(element, {
//   //   margin: 0.1,
//   //   padding: 0,
//   //   filename: "interest-rates.pdf",
//   //   image: { type: "jpeg", quality: 1 },
//   //   html2canvas: { scale: 2, logging: true },
//   //   jsPDF: { unit: "in", format: "letter", orientation: "P" },
//   //   // class: createPDF,

//   // });

//   // setTimeout(function () {
//   //   element.classList.remove("active");
//   // }, 4000);

//   // const screenshotTarget = document.querySelector('#downloadWrap');

//   // html2canvas(screenshotTarget).then((canvas) => {
//   //   const imgData = canvas.toDataURL('image/png');
//   //   const pdf = new window.jspdf.jsPDF(); // Corrected line
//   //   const imgProps = pdf.getImageProperties(imgData);
//   //   const pdfWidth = pdf.internal.pageSize.getWidth();
//   //   const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

//   //   pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
//   //   pdf.save('fd-interest-rates.pdf');
//   // });
//   const screenshotTarget = document.querySelector("#downloadWrap");

//   const aosElements = document.querySelectorAll("[data-aos]");
//   aosElements.forEach((element) => {
//     element.removeAttribute("data-aos");
//     element.removeAttribute("data-aos-duration");
//     element.removeAttribute("data-aos-delay");
//     element.removeAttribute("data-aos-offset");
//     element.removeAttribute("data-aos-once");
//     element.style.opacity = ""; // Reset opacity
//     element.style.transform = ""; // Reset transformations
//     // Reset any other styles as needed
//   });

//   const padding = 20; // Define your desired padding value

//   html2canvas(screenshotTarget).then((canvas) => {
//     const imgData = canvas.toDataURL("image/png");
//     const pdf = new window.jspdf.jsPDF({
//       unit: "px",
//       format: [canvas.width + padding * 2, canvas.height + padding * 2], // Adjust format with padding
//     });

//     pdf.addImage(imgData, "PNG", padding, padding, canvas.width, canvas.height); // Add padding to x and y coordinates
//     pdf.save("downloadWrap.pdf");
//   });
// }

// let readMoreButton = document.querySelectorAll(".read-more");
// if (readMoreButton) {
//   readMoreButton.forEach((item) => {
//     item.addEventListener("click", function (e) {
//       let hiddenText = e.target
//         .closest(".cmp-accordion__item")
//         .querySelector(".text-hidden");
//       hiddenText.classList.toggle("show");

//       if (e.target.textContent == "Read More") {
//         e.target.textContent = "Read Less";
//       } else {
//         e.target.textContent = "Read More";
//       }
//     });
//   });
// }

// function printPage() {
//   const content = document.querySelector(
//     ".fdAmtContent.cmp-tabs__tabpanel--active table"
//   ).outerHTML;

//   // Open a new window
//   // const printWindow = window.open('', '_blank');
//   const printWindow = window.open("", "_self");

//   // Write the content to the new window
//   printWindow.document.write("<html><head><title>Print</title>");
//   // Include stylesheets
//   printWindow.document.write(
//     '<link rel="stylesheet" type="text/css" href="assets/css/interest-rates-print.css">'
//   );
//   // Additional styles for print
//   printWindow.document.write(
//     "<style>@media print { #content { background-color: transparent; border: none; }</style>"
//   );
//   printWindow.document.write("</head><body>");
//   printWindow.document.write(content);
//   printWindow.document.write("</body></html>");

//   // Close the document
//   // printWindow.document.close();

//   // Print the content
//   printWindow.print();
//   setTimeout(function () {
//     location.reload();
//   }, 400);
// }
