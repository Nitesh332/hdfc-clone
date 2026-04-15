document.addEventListener("DOMContentLoaded", function () {
  bannerslider();

  const stickyContainer = document.querySelectorAll(".accordion-sticky");
  const loanSticky = document.querySelectorAll(".loan-sticky");
  const stickyFloatingCta = document.querySelectorAll("#floatingCta");
  const productStickyContainer = document.querySelectorAll(".product-sticky");
  const quickLinkWidgetContainer = document.querySelector(".quicklinkwidget");
  const footerContainer = document.getElementById("footer");
  let fourthFoldThreshold = 2 * window.innerHeight;

  // onload
  if (productStickyContainer) {
    var stickyOpenDefault = document.querySelector('.sticky.product-sticky');
    if (stickyOpenDefault && stickyOpenDefault.classList.contains("transform-bottom")) {
      stickyOpenDefault.classList.remove("transform-bottom")
      const stickyBtnUp = stickyOpenDefault.querySelector(".up");
      stickyBtnUp.classList.remove("up");
    }
  }

  function handleStickyScroll() {
    fourthFoldThreshold = document.querySelector('[data-stickyscroll]')?.dataset.stickyscroll ?? fourthFoldThreshold;
    const pageHeightWithoutFooter = document.documentElement.offsetHeight - footerContainer.offsetHeight - 300;

    if (window.scrollY >= fourthFoldThreshold || pageHeightWithoutFooter < fourthFoldThreshold) {
      showSticky(stickyContainer);
      showSticky(loanSticky);
      showSticky(stickyFloatingCta);
      showSticky(productStickyContainer);

      window.removeEventListener('scroll', handleStickyScroll);
    } else {
      hideSticky(stickyContainer);
      hideSticky(loanSticky);
      hideSticky(stickyFloatingCta);
      hideSticky(productStickyContainer);
    }
  }

  function showSticky(elements) {
    elements.forEach(el => el.style.display = 'block');
  }

  function hideSticky(elements) {
    elements.forEach(el => el.style.display = 'none');
  }

  if (productStickyContainer.length > 0 ||
    stickyContainer.length > 0 ||
    loanSticky.length > 0 ||
    stickyFloatingCta.length > 0) {
    window.addEventListener('scroll', handleStickyScroll);
    handleStickyScroll();
  }

  try {
     new IntersectionObserver((entries) => {
    const entry = entries[0];


    // whole sales
    stickyContainer.forEach((stickyContain) => {
      if (entry.isIntersecting) {
        stickyContain.style.bottom = "-50%";
      } else {
        stickyContain.style.bottom = "0px";
        if (quickLinkWidgetContainer) {
          stickyContain.classList.add("accordionOnSideChamber");
        }
      }
    });
    // loan-sticky
    loanSticky.forEach((stickyContain) => {
      if (entry.isIntersecting) {
        stickyContain.style.bottom = "-50%";
      } else {
        stickyContain.style.bottom = "0px";
        if (quickLinkWidgetContainer) {
          stickyContain.classList.add("stickyOnSideChamber");
        }
      }
    });
    // interest-rate-page
    stickyFloatingCta.forEach((stickyContain) => {
      if (entry.isIntersecting) {
        stickyContain.style.setProperty("bottom", "-50%", "important");
        if (stickyContain.querySelector(".closeCta")) {
          stickyContain.querySelector(".closeCta").style.setProperty("position", "absolute");
        }
      } else {
        stickyContain.style.removeProperty("bottom");
        if (stickyContain.querySelector(".closeCta")) {
          stickyContain.querySelector(".closeCta").style.removeProperty("position", "absolute");
        }
        if (quickLinkWidgetContainer) {
          stickyContain.classList.add("stickyOnSideChamber");
        }
      }
    });
    // product-sticky
    productStickyContainer.forEach((stickyContain) => {
      if (entry.isIntersecting) {
        stickyContain.style.bottom = "-50%";
      } else {
        stickyContain.style.bottom = "0px";
        if (quickLinkWidgetContainer) {
          stickyContain.classList.add("stickyOnSideChamber");
        }
      }
    });


  }).observe(footerContainer);
  } catch (error) {
      void error
  }

});


function bannerslider() {
  var offerSlider = new Swiper(".offer-card_slider", {
    slidesPerView: 1,
    spaceBetween: 30,
    autoHeight: true,
    loop: false,
    speed: 1000,
    // If navigation buttons are required
    pagination: {
      el: '.nudge-pagination',
      clickable: true,
    },
  });
}



let showCta1 = true;
const floatingCta1 = document.querySelector(".product-sticky");
const closeCtaBtn1 = document.querySelector(".closeCtabtn");


const loanCloseCtaBtn = document.querySelector(".loan-closeCtaBtn");
const loanRowDetails = document.querySelector(".loan-sticky");
if (loanRowDetails) {
  loanCloseCtaBtn?.addEventListener("click", (function () {
    this.classList.toggle("up");
    loanRowDetails.classList.toggle("transform-bottom")
  }
  ))
}
closeCtaBtn1?.addEventListener("click", function () {
  this.classList.toggle("up");
  floatingCta1?.classList.toggle("transform-bottom");
});

const cookiesContainer = document.querySelector(".cookies");
if (cookiesContainer) {
  document.querySelector(".cookies .cmp-image__image").addEventListener("click", (() => {
    document.querySelector(".cookies").style.display = "none"
  }
  ));
}

document.getElementById("ctb-btn01")?.addEventListener("click", function () {
  document.querySelector(".loan-sticky")?.classList.toggle("sticky");
});

document.getElementById("ctb-btn02")?.addEventListener("click", function () {
  document.querySelector(".product-sticky")?.classList.toggle("sticky");
});

document.getElementById("ctb-btn03")?.addEventListener("click", function () {
  document.querySelector("#floatingCta")?.classList.toggle("sticky");
});

document.getElementById("cookies-sticky")?.addEventListener("click", function () {
  document.querySelector("#cookies")?.classList.toggle("sticky-top");
});

document.getElementById("countdown-sticky")?.addEventListener("click", function () {
  document.querySelector("#countdown")?.classList.toggle("sticky-top");
});

(function () {
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;
  // const targetDate = "08/30/2024 23:59:59";
  const targetDate = document.querySelector(".countdown-timer")?.getAttribute("data-countdown");
  if (targetDate) {
    const countDown = new Date(targetDate).getTime();
    setInterval(function () {
      const now = new Date().getTime();
      const distance = countDown - now;

      if (document.getElementById("days") || document.getElementById("hours")) {
        if (distance < 0) {
          document.getElementById("days").innerText = "0";
          document.getElementById("hours").innerText = "0";
          document.getElementById("minutes").innerText = "0";
          document.getElementById("seconds").innerText = "0";
        } else {
          document.getElementById("days").innerText = Math.floor(distance / (day)) < 10 ? '0' + Math.floor(distance / (day)) : Math.floor(distance / (day));
          document.getElementById("hours").innerText = Math.floor((distance % (day)) / (hour)) < 10 ? '0' + Math.floor((distance % (day)) / (hour)) : Math.floor((distance % (day)) / (hour));
          document.getElementById("minutes").innerText = Math.floor((distance % (hour)) / (minute)) < 10 ? '0' + Math.floor((distance % (hour)) / (minute)) : Math.floor((distance % (hour)) / (minute));
          document.getElementById("seconds").innerText = Math.floor((distance % (minute)) / second) < 10 ? '0' + Math.floor((distance % (minute)) / second) : Math.floor((distance % (minute)) / second);
        }
      }
    }, 0);
  }
}());

let accordion = document.querySelectorAll('.accordion')[0];
let accordionheader = document.querySelectorAll('.accordion-header')[0];

accordionheader?.addEventListener('click', () => {
  accordion?.classList.toggle('active');
});