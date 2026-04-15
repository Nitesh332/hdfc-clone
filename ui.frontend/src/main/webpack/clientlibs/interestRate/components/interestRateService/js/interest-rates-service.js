var winWidth =
  window.innerWidth ||
  document.documentElement.clientWidth ||
  document.body.clientWidth;
  
function ilservicescharges() {
  new Swiper(".js-il-services", {
    slidesPerView: 6.1,
    spaceBetween: 24,
    loop: !1,
    speed: 1e3,
    autoWidth: !0,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      768: {
        slidesPerView: 2.6,
        spaceBetween: 8,
      },
      991: {
        slidesPerView: 3.5,
        spaceBetween: 8,
      },
      1024: {
        slidesPerView: 4,
        spaceBetween: 24,
      },
      1366: {
        slidesPerView: 5.2,
        spaceBetween: 24,
      },
      1441: {
        slidesPerView: 5.3,
        spaceBetween: 24,
      },
    },
  });
}
document.addEventListener("DOMContentLoaded", function () {
  if (window.innerWidth < 769) {
    sliderCardsHideShow();
  }
  winWidth > 767 && ilservicescharges();
});
function sliderCardsHideShow() {
  const irslideLoadMore = document.querySelector(".irLoadMore");
  const allCards = document.querySelectorAll(".js-il-services .swiper-slide");
  const initialDisplayCount = 6;

  allCards.forEach((card, index) => {
    if (index < initialDisplayCount) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });

  if (irslideLoadMore) {
    irslideLoadMore.addEventListener("click", () => {
      const hiddenCards = Array.from(allCards).filter(
        (card) => card.style.display === "none"
      );

      if (hiddenCards.length > 0) {
        hiddenCards.forEach((card) => (card.style.display = "block"));
        irslideLoadMore.textContent = "Load Less";
      } else {
        allCards.forEach((card, index) => {
          if (index >= initialDisplayCount) {
            card.style.display = "none";
          }
        });
        irslideLoadMore.textContent = "Load More";
      }
    });
  }
}
