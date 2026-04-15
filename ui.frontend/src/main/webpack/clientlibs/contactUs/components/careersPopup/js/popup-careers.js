let popupTrigger = document.querySelectorAll(".popup-link-careers");
let popupClose = document.querySelectorAll(".popup-close");
let popupOverlay = document.querySelector("#overlay-body");

if(popupTrigger) {
  popupTrigger.forEach((trigger) => {
    trigger.addEventListener("click", function (e) {
      var targetPopup = document.querySelector(".careers-popup");
      targetPopup.classList.add("popup-show");
      popupOverlay.classList.remove("hidden");
      popupOverlay.classList.add("show");
      document.body.classList.add("noScroll");
    });
  });
}

if(popupClose) {
  popupClose.forEach((trigger) => {
    trigger.addEventListener("click", function (e) {
      if (document.querySelector(".popup-show")) {
        document.querySelector(".popup-show").classList.remove("popup-show");
        popupOverlay.classList.add("hidden");
        popupOverlay.classList.remove("show");
  
        document.body.classList.remove("noScroll");
      }
      //   document.body.classList.remove("noscroll");
    });
  });
}


if(popupOverlay) {
  popupOverlay.addEventListener("click", function (e) {
    if (document.querySelector(".popup-show")) {
      document.querySelector(".popup-show").classList.remove("popup-show");
      popupOverlay.classList.add("hidden");
      popupOverlay.classList.remove("show");
    }
    document.body.classList.remove("noScroll");
  });
}