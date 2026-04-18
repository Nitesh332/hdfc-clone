document.addEventListener("DOMContentLoaded", function () {
  try {
    let offersTab = document.querySelector(".offers-tab");
    let counter = 0;

    if (offersTab) {
      let data = offersTab.querySelectorAll("input[type='hidden']");
      let list = offersTab.querySelectorAll(".cmp-tabs__tab");
      
      list?.forEach(function (className) {
        let spanClassName;
        
        for(var i = 0; i < data?.length; i++) {
          spanClassName = data[counter]?.dataset.offerstabclass.split(" "); 
          className.querySelector("span")?.classList.add(...spanClassName);
          data[counter]?.remove();
          counter++;
          break;
        }

      });

    }

    document.querySelectorAll(".offers-tab-Swiper")?.forEach(function (item) {
      var swiper = new Swiper(item , {
        slidesPerView: "auto",
        spaceBetween: 19,
        loop: false,
        autoplay: false,
        speed: 1500,
        // If navigation buttons are required
        navigation: {
          nextEl: ".nms-swiper-next",
          prevEl: ".nms-swiper-prev",
        },

        breakpoints: {
          991: {
            slidesPerView: "auto",
          },
          1366: {
            slidesPerView: 6,
          },
        },
      });

    });

  } catch (error) {
    console.log(error);
  }
});
