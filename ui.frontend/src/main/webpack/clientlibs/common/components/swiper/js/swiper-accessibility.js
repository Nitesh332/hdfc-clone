
  getAttribute(".section-title, .cmp-teaser__title, .banner-title, .user-title, .whatsnew-title, .teaser-title, .tm-title, .slide-card-title, .careers-navAnchor, .kd-tab-link, .deal-tab-title, .remit-info, .card-title-container, .offer-description");

function getAttribute(selectors) {
try{
  let items = document.querySelectorAll(selectors);

  items.forEach((item) => {
    let swiperSlider = item?.closest('.swiper-slide');
    if (swiperSlider) {
      
        let itemText = item.textContent

      // Set aria-describedby
      swiperSlider.setAttribute("aria-describedby",itemText);

      
      // Set aria-label
      swiperSlider.setAttribute("aria-label",itemText);
    }
  });

}catch(error){
    console.log(error)
}
}

// Observe for new elements
const observer = new MutationObserver(() => {
  getAttribute(".section-title, .cmp-teaser__title, .banner-title, .user-title, .whatsnew-title, .teaser-title, .tm-title, .slide-card-title, .careers-navAnchor, .kd-tab-link, .deal-tab-title, .remit-info, .card-title-container, .offer-description");
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
