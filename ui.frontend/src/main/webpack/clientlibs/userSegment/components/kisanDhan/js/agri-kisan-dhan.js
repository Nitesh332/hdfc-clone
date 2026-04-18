document.addEventListener("DOMContentLoaded", function () {
  try {
  
  kissanDhanSwiperBnt();
  var tabs = document.querySelectorAll(".agri-tabs-wrap .cmp-tabs__tablist .cmp-tabs__tab");
  tabs?.forEach(function (tab, tabIndex) {
    tab.setAttribute("tabindex", tabIndex === 0 ? 0 : -1); // Set initial tabindex

      tab.addEventListener("click", function (event) {

        tabs.forEach(function (t, i) {
          t.setAttribute("tabindex", i === tabIndex ? 0 : -1); // Update tabindex for all tabs
        });
        event.preventDefault();
        tab.focus();
        this.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });

      });
    });
    
  } catch (e) { console.log(e) }
});

function kissanDhanSwiperBnt () {
  try {
    var agriTabsWrap = document.querySelector(".agri-tabs-wrap");
    if(agriTabsWrap) {
      var swiperContainer = agriTabsWrap?.querySelector(".swiper-container");
      var swiperButtonNext = swiperContainer?.querySelector(".swiper-button-next");
      var swiperButtonPrev = swiperContainer?.querySelector(".swiper-button-prev");
      if(swiperContainer) {
        swiperContainer.insertAdjacentElement("afterend", swiperButtonNext);
        swiperContainer.insertAdjacentElement("afterend", swiperButtonPrev);
      }
  }
  } catch (error) { }
}