
// document.addEventListener("DOMContentLoaded", function () {
//     var shareButtons = document.querySelectorAll(".social-share-links");
//     var optionMenus = document.querySelectorAll(".option-box")


//     // Add click event listener to each share button
//     shareButtons.forEach(function (shareButton) {
//         shareButton.removeEventListener("click", triggerShareDropdown);
//         shareButton.addEventListener("click", triggerShareDropdown);
//         function triggerShareDropdown(event)
//         {
//             event.preventDefault();
//             var dropdown = shareButton.closest(".social-content-wrapper");
//             if (dropdown) {
//                 dropdown = dropdown.querySelector(".sharedropdown");
//                 dropdown.classList.toggle("show");
//             }
//         }
//     });

//     // Close dropdown when clicking outside
//     window.addEventListener("click", function (event) {
//         shareButtons.forEach(function (shareButton) {
//             var dropdown = shareButton.closest(".social-content-wrapper");
//             if (dropdown) {
//                 dropdown = dropdown.querySelector(".sharedropdown");
//                 if (dropdown && dropdown.classList.contains("show") && !shareButton.contains(event.target) && !dropdown.contains(event.target)) {
//                     dropdown.classList.remove("show");
//                 }
//             };

//         });
//         try {
//             optionMenus?.forEach((optionMenu) => {
//               if (!optionMenu.contains(event.target)) {
//                 optionMenu.classList.remove("active");
//               }
//             });
//           } catch (error) {
//           }
//     });
    
// });
