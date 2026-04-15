// document.addEventListener("DOMContentLoaded",function(){
//     try{
//         let container = document.getElementById("calculatorResult");
//         let backgroundUrl = container.dataset.bg;

//         if(backgroundUrl){
//             container.style.backgroundImage = `url(${backgroundUrl})`;
//             container.style.backgroundSize = "contain";
//             container.style.backgroundRepeat = "no-repeat";
//             container.style.backgroundPosition = "center";  
//         }else{
//             console.log("No image present")
//         }

//     }
//     catch{
//         console.log("error")
//     }
// })



// document.addEventListener("DOMContentLoaded", function () {
//     try {
//         let container = document.getElementById("calculatorResult");
//         let isDark = document.body.classList.contains("darkscreen");

//         let backgroundUrl = isDark 
//             ? container.dataset.bgDark 
//             : container.dataset.bgLight;

//         if (backgroundUrl) {
//             container.style.backgroundImage = `url(${backgroundUrl})`;
//             container.style.backgroundSize = "contain";
//             container.style.backgroundRepeat = "no-repeat";
//             container.style.backgroundPosition = "center";
//         } else {
//             console.log("No background image available");
//         }

//     } catch (e) {
//         console.log("Error setting background image", e);
//     }
// });



// Accessibility code
// let darkModeButton = document.querySelector(".btn-dark-mode");

// function updateBackground(){
//      try {
//         let container = document.getElementById("calculatorResult");
//          if (!container) {
//                 console.log("calculatorResult container not found");
//                 return;
//             }
//         let isDark = document.body.classList.contains("darkscreen");
//         let isMobile = window.innerWidth < 768;

//         const bgLight = isMobile ? container.dataset.bgLightMobile : container.dataset.bgLight;
//         const bgDark = isMobile ? container.dataset.bgDarkMobile : container.dataset.bgDark;

//         const backgroundUrl = isDark ? bgDark : bgLight;

//         if (backgroundUrl) {
//             container.style.backgroundImage = `url(${backgroundUrl})`;
//             container.style.backgroundSize = "contain";
//             container.style.backgroundRepeat = "no-repeat";
//             container.style.backgroundPosition = "center";
//         } else {
//             console.log("No background image available");
//         }

//     } catch (e) {
//         console.log("Error setting background image", e);
//     }
// }
// let accessibilityPopup = document.querySelector(".accessiblity-popup")
// if(accessibilityPopup){
//     let darkModeDiv = document.querySelector("[data-feature ='darkModeFeature']");
//     let darkModeButton = darkModeDiv.closest(".tpaw-features");
//     if(darkModeButton){
//     darkModeButton.addEventListener("click", function(){
//     updateBackground();
// })
// }
// }

// 
// let calculateButton = document.getElementById("calculate")

// calculateButton.addEventListener('click',function(){
//     initialImage()
// })

// function initialImage(){
//      try {
//         let container = document.getElementById("calculatorResult");
         
//         let isDark = document.body.classList.contains("darkscreen");
//         let isMobile = window.innerWidth < 768;

//         const bgLight = isMobile ? container.dataset.bgLightMobile : container.dataset.bgLight;
//         const bgDark = isMobile ? container.dataset.bgDarkMobile : container.dataset.bgDark;

//         const backgroundUrl = isDark ? bgDark : bgLight;

//         if (backgroundUrl) {
//             container.style.backgroundImage = `url(${backgroundUrl})`;
//             container.style.backgroundSize = "contain";
//             container.style.backgroundRepeat = "no-repeat";
//             container.style.backgroundPosition = "center";
//         } else {
//             console.log("No background image available");
//         }

//     } catch (e) {
//         console.log("Error setting background image", e);
//     }
// }
// document.addEventListener("DOMContentLoaded", function () {

//     updateBackground();

//     const toggleButton = document.getElementById("desktopToggle");
//     if (toggleButton) {
//         toggleButton.addEventListener("click", function () {
//             document.body.classList.toggle("normalscreen");

//             updateBackground();
//         });
//     }
// });


function intialLightBgHandle(){
    let container = document.getElementById("calculatorResult");
         
        let isDark = document.body.classList.contains("darkscreen");
        let isMobile = window.screen.width < 768;

        const bgLight = isMobile ? container.dataset.bgLightMobile : container.dataset.bgLight;
        const bgDark = isMobile ? container.dataset.bgDarkMobile : container.dataset.bgDark;

        const backgroundUrl = isDark ? bgDark : bgLight;

        if (backgroundUrl) {
            container.style.backgroundImage = `url(${backgroundUrl})`;
            container.style.backgroundSize = "contain";
            container.style.backgroundRepeat = "no-repeat";
            container.style.backgroundPosition = "center";
        } else {
            console.log("No background image available");
        }

    window.removeEventListener('scroll' , bgHandleScroll);

}

function bgHandleScroll () {
    let handleInterval = setInterval(() => {
        if(document.querySelector("[data-feature='darkModeFeature']")) {
            clearInterval(handleInterval);
            intialLightBgHandle();
        }
    }, 500);
}

delegateEvent("[data-feature='darkModeFeature']", intialLightBgHandle, 'click', ".tpaw-features");

window.addEventListener('scroll' , bgHandleScroll);

// document.addEventListener("DOMContentLoaded",()=>{
//     //Initial Bg Image handle
//     intialLightBgHandle();
// })

function delegateEvent(selector, callFunction, eventType, closestSelector = null) {
  document.addEventListener(eventType, function (e) {
    const matchedEl = e.target.closest(selector);
    if (matchedEl) {
      const targetEl = closestSelector ? matchedEl.closest(closestSelector) : matchedEl;
      if (targetEl) {
        callFunction(targetEl);
      }
    }
  });
}
