// // ✅ Main activation logic (your updated code)
// function activateDynamicComponents() {
//     try {
//         const components = document.querySelectorAll("[data-enable-component]");

//         if (!components.length) {
//             console.warn("No components found with [data-enable-component]");
//             return;
//         }

//         components.forEach(function (component) {
//             try {
//                 let visible = component.dataset.enableComponent == 'true' ? true : false;

//                 // ✅ Case 1: Component inside a tab-item
//                 let tabItem = component.closest(".box-container").parentElement.previousElementSibling;   // tab-item-component      
//                 let tabActualItem = component.closest(".box-container").parentElement; // xf parent  
//                 if (tabItem) {
//                     let cmpContainer = tabItem.querySelector(".cmp-container");
//                     let componentId = cmpContainer?.getAttribute("id");

//                     // Show / hide component
//                     tabActualItem.style.display = visible ? "block" : "none";

//                     // ✅ Handle tab link visibility
//                     if (componentId) {
//                         let tabLink = document.querySelector(`a[href="#${componentId}"]`);
//                         let tab = tabLink?.closest(".cmp-tabs__tab");
//                         if (tab) {
//                             tab.style.display = visible ? "flex" : "none";
//                         }
//                     } else {
//                         console.warn("Missing id on .cmp-container inside:", tabItem);
//                     }

//                 } else {
//                     // ✅ Case 2: Component NOT inside a tab-item
//                     let box = component.closest(".box-container");
//                     if (box) {
//                         box.style.display = visible ? "block" : "none";
//                     } else {
//                         console.warn("No .box-container found for component:", component);
//                     }
//                 }
//             } catch (innerErr) {
//                 console.error("Error handling component:", component, innerErr);
//             }
//         });

//     } catch (err) {
//         console.error("Unexpected error in activation:", err);
//     }
// }



// // ✅ Mutation Observer (Auto-trigger when DOM changes)
// const observer = new MutationObserver(() => {
//     clearTimeout(window.__mutationDebounce);
//     window.__mutationDebounce = setTimeout(() => {
//         activateDynamicComponents();
//     }, 120);
// });



// // ✅ Start observing DOM changes when page loads
// document.addEventListener("DOMContentLoaded", function () {

//     componentHandling(".gallery-box-wrapper,.rating-option-wrapper", ".ratingandOtherOptionCard .info-wrapper,.socialTimeline .social-timewrapper,.galleryBox .gallery-wrapper");
//     // Run once on load
//     activateDynamicComponents();

//     // ✅ Attach MutationObserver
//     observer.observe(document.body, {
//         childList: true,      // elements added/removed
//         attributes: true,     // attributes like data-* changed
//         subtree: true         // watch the entire DOM tree
//     });

//     console.log("MutationObserver activated for dynamic components.");
// });
// function componentHandling(parentSelector, childSelector) {

//     const parents = document.querySelectorAll(parentSelector);
//     const children = document.querySelectorAll(childSelector);

//     parents.forEach(parentEl => {

//         // ✅ Determine visibility based on ANY child having enableComponent=true
//         let visible = false;

//         children.forEach(child => {
//             if (child.dataset.enableComponent === "true") {
//                 visible = true;
//             }
//         });

//         if (parentEl) {
//             let cmpContainer = parentEl.querySelector(".cmp-container");
//             let componentId = cmpContainer?.getAttribute("id");
//             let tabActualItem = parentEl.nextElementSibling;
//             if (tabActualItem) {
//                 if (tabActualItem.classList.contains("aem-grid")) {
//                     // Show / hide component
//                     tabActualItem.style.display = visible ? "block" : "none";
//                 }
//             }

//             // ✅ Handle tab link visibility
//             if (componentId) {
//                 let tabLink = document.querySelector(`a[href="#${componentId}"]`);
//                 let tab = tabLink?.closest(".cmp-tabs__tab");
//                 if (tab) {
//                     tab.style.display = visible ? "flex" : "none";
//                 }
//             } else {
//                 console.warn("Missing id on .cmp-container inside:", tabItem);
//             }

//         }
//     });
// }
