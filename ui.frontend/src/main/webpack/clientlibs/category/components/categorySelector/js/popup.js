try {
  let popupTrigger = document.querySelectorAll(".popup-link");
let popupClose = document.querySelector(".popup-close");
let popupOverlay = document.querySelector("#overlay-body");

popupTrigger?.forEach((trigger) => {
  trigger.addEventListener("click", function (e) {
    var targetPopup = 'categorySelector';
    document.getElementById('categorySelector').classList.add("popup-show");
    popupOverlay.classList.remove("hidden");
    popupOverlay.classList.add("show");
    document.body.classList.add("noScroll");
    document.querySelector('.min_amt').innerHTML=`<span class="rupee">₹</span>` + Number(document.querySelector('.seletor_pop .slider').getAttribute('min')).toLocaleString("en-IN");
    document.querySelector('.max_amt').innerHTML=`<span class="rupee">₹</span>` + Number(document.querySelector('.seletor_pop .slider').getAttribute('max')).toLocaleString("en-IN");
  });
});

popupClose?.addEventListener("click", function (e) {
  if (document.querySelector(".popup-show")) {
    document.querySelector(".popup-show").classList.remove("popup-show");
    popupOverlay.classList.add("hidden");
    popupOverlay.classList.remove("show");
    document.body.classList.remove("noScroll");
  }
});

popupOverlay?.addEventListener("click", function (e) {
  if (document.querySelector(".popup-show")) {
    document.querySelector(".popup-show").classList.remove("popup-show");
    popupOverlay.classList.add("hidden");
    popupOverlay.classList.remove("show");
  }
  document.body.classList.remove("noScroll");
});

} catch (error) {
  console.log(error);
}