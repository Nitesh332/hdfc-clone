document.addEventListener("DOMContentLoaded", function () {
  var agriTabsWraps = document.querySelectorAll(".agri-tabs-wrap");
  var swiperContainer;
  try {
    if (agriTabsWraps.length > 0) {
      agriTabsWraps.forEach(function (agriTabsWrap) {
        swiperContainer = agriTabsWrap?.querySelector(".swiper-container");
        kissanDhanSwiperBnt(swiperContainer);
      })
    }

  } catch (error) {
      console.log(error);    
  }

  try {

    var tabs = document.querySelectorAll(".agri-tabs-wrap .cmp-tabs__tablist .cmp-tabs__tab");
    tabs?.forEach(function (tab, tabIndex) {
      tab.setAttribute("tabindex", tabIndex === 0 ? 0 : -1); // Set initial tabindex

      tab.addEventListener("click", function (event) {

        tabs.forEach(function (t, i) {
          t.setAttribute("tabindex", i === tabIndex ? 0 : -1); // Update tabindex for all tabs
        });
        event.preventDefault();
        tab.focus();
        // this.scrollIntoView({
        //   behavior: "smooth",
        //   block: "nearest",
        // });

        setTimeout(() => {
          const parentLi = document.querySelector('.agri-tabs-wrap .swiper-slide.cmp-tabs__tab--active');
          const parentContainer = parentLi.parentNode;
          const index = Array.from(parentContainer.children).indexOf(parentLi);
          swiperContainer.swiper.slideTo(index);
        }, 300);

      });
    });

  } catch (e) { console.log(e) }
});

function kissanDhanSwiperBnt(swiperContainer) {
  try {
    if (swiperContainer) {
      var swiperButtonNext = swiperContainer?.querySelector(".swiper-button-next");
      var swiperButtonPrev = swiperContainer?.querySelector(".swiper-button-prev");
      swiperContainer.insertAdjacentElement("afterend", swiperButtonNext);
      swiperContainer.insertAdjacentElement("afterend", swiperButtonPrev);
    }

  } catch (error) { }
}