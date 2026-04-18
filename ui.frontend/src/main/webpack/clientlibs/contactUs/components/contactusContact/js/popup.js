let popupTrigger = document.querySelectorAll(".popup-link");
let popupClose = document.querySelectorAll(".popup-close");
let popupOverlay = document.querySelector("#overlay-body");

// popupTrigger.forEach((trigger) => {
//   trigger.addEventListener("click", function (e) {
//     var targetPopup = this.getAttribute("data-target");
//     document.getElementById(targetPopup).classList.add("popup-show");
//     popupOverlay.classList.remove("hidden");
//     popupOverlay.classList.add("show");
//     document.body.classList.add("noScroll");
//   });
// });

// Assuming each trigger has an href attribute like "#popupId" to show the corresponding popup
popupTrigger.forEach((trigger) => {
  trigger.addEventListener("click", function (e) {
    e.preventDefault(); // Prevent the default anchor click behavior

    var href = this.getAttribute("href"); // Get the href attribute of the trigger
    var popupId = href.startsWith("#") ? href.substring(1) : href; // Extract the ID from href
    var targetPopup = document.getElementById(popupId); // Find the popup element with that ID

    if (targetPopup) {
      targetPopup.classList.add("popup-show");
      popupOverlay.classList.remove("hidden");
      popupOverlay.classList.add("show");
      document.body.classList.add("noScroll");
    }
  });
});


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

popupOverlay.addEventListener("click", function (e) {
  if (document.querySelector(".popup-show")) {
    document.querySelector(".popup-show").classList.remove("popup-show");
    popupOverlay.classList.add("hidden");
    popupOverlay.classList.remove("show");
  }
  document.body.classList.remove("noScroll");
});