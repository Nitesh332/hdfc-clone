document.addEventListener("DOMContentLoaded", function () {
    function csrCommitteeSwiper () {
        try {
          var csrCommitteeWrap = document.querySelector(".csrcommittee .grid-left .cmp-extended-text");
          if(csrCommitteeWrap) {
            var swiperContainer = document.querySelector(".csrcommittee .grid-right .msmeCardSlider");
            var swiperButton = swiperContainer?.querySelector(".swiper-btn-wrap");
            if(csrCommitteeWrap) {
                csrCommitteeWrap.insertAdjacentElement("afterend", swiperButton);
            }
        }
        } catch (error) { }
      }
    
      csrCommitteeSwiper();
});