document.addEventListener("DOMContentLoaded", function () {
    function socialImpactSwiper() {
        try {
          var socialImpactWrap = document.querySelector(".social-impact .cbs--box-container .grid-wrap .text .cmp-extended-text");
          if(socialImpactWrap) {
            var swiperContainer = document.querySelector(".social-impact .grid-right .socialImpactslider");
            var swiperButton = document.querySelector(".social-impact .swiper-btn-wrap");
            if(socialImpactWrap) {
                socialImpactWrap.insertAdjacentElement("afterend", swiperButton);
            }
        }
        } catch (error) { }
      }
    
      socialImpactSwiper();
});









