var bannerForm = document.querySelector(".bannerform-active");
var bannerBox = document.querySelector(".bannerbox-wrapper");
var bannerBoxInterest = document.querySelectorAll(".bannerbox-innerbox_interest .know-more-parent a");
var rateInterestSelect = document.querySelector(".selector-wraplist.w-100");
const stickyContainer = document.querySelectorAll(".accordion-sticky");
const loanSticky = document.querySelectorAll(".loan-sticky");
const stickyFloatingCta = document.querySelectorAll("#floatingCta");
const productStickyContainer = document.querySelectorAll(".product-sticky");

document.addEventListener('DOMContentLoaded', function () {
  bannerForm?.addEventListener("click", toggleBannerBox);
  stickyNavigation();
});

window.addEventListener("scroll", function () {
  showHideQuicklinks();
});

function showHideQuicklinks() {
  if (window.innerWidth <= 991) {
    const stickyDiv = document.querySelector(".sticky_quickylinks");
    if (stickyDiv) {
      const scrollPosition = window.scrollY;
      const isShow = scrollPosition > window.innerHeight / 3;

      if (isShow) {
        stickyDiv.classList.add("show");
        loanSticky?.forEach((elem) => {
          elem.classList.add("stickyOnSideChamber");
        });
        productStickyContainer?.forEach((elem) => {
          elem.classList.add("stickyOnSideChamber");
        });
        stickyFloatingCta?.forEach((elem) => {
          elem.classList.add("stickyOnSideChamber");
          elem.classList.remove("stickFloatingBottom");
        });
        stickyContainer?.forEach((elem) => {
          elem.classList.add("accordionOnSideChamber");
        });
      } else {
        stickyDiv.classList.remove("show");
        loanSticky?.forEach((elem) => {
          elem.classList.remove("stickyOnSideChamber");
        });
        productStickyContainer?.forEach((elem) => {
          elem.classList.remove("stickyOnSideChamber");
        });
        stickyFloatingCta?.forEach((elem) => {
          elem.classList.remove("stickyOnSideChamber");
          elem.classList.add("stickFloatingBottom");
        });
        stickyContainer?.forEach((elem) => {
          elem.classList.remove("accordionOnSideChamber");
        });
      }
    }
  }
}

function toggleBannerBox() {
  if (window.innerWidth < 991) {

    let searchComp = document.querySelector(".search-placeholder >.cmp-container");
    var stickyMobileOverlay = document.querySelector(".sticky_mobileOverlay");

    if (bannerBox.style.display === "block") {
      if (searchComp) {
        searchComp.style.zIndex = 2;
      }
      bannerBox.style.display = "none";
      if (stickyMobileOverlay) {
        stickyMobileOverlay.style.visibility = "hidden";
        stickyMobileOverlay.style.opacity = "0";
        document.querySelector('body').style.overflow = "scroll";
      }
    } else {
      if (searchComp) {
        searchComp.style.zIndex = 1;
      }
      bannerBox.style.display = "block";
      stickyMobileOverlay.style.visibility = "visible";
      stickyMobileOverlay.style.opacity = "1";
      document.querySelector('body').style.overflow = "hidden";
    }
  }
}

// Sticky navigation onclick for mobile
function stickyNavigation() {
  var listingAnchors = document.querySelectorAll(".listing-anchor");
  var stickyMobileOverlay = document.querySelector(".sticky_mobileOverlay");

  listingAnchors.forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      event.preventDefault();

      listingAnchors.forEach(function (item) {
        item.classList.remove("active");
      });

      this.classList.add("active");

      if (this.classList.contains("active") && stickyMobileOverlay) {
        stickyMobileOverlay.style.opacity = 1;
        stickyMobileOverlay.style.visibility = "visible";
        document.documentElement.classList.add("noScroll");
        document.querySelector(".scroll-top").style.display = "none";
      } else if (stickyMobileOverlay) {
        stickyMobileOverlay.style.opacity = 0;
        stickyMobileOverlay.style.visibility = "hidden";
        document.documentElement.classList.remove("noScroll");
        document.querySelector(".scroll-top").style.display = "flex";
      }
    });
  });

  document.addEventListener("click", function (event) {
    if (event.target === stickyMobileOverlay) {
      stickyMobileOverlay.style.opacity = 0;
      stickyMobileOverlay.style.visibility = "hidden";
      document.documentElement.classList.remove("noScroll");
      document.querySelector('body').style.overflow = "scroll";
      try {
        document.querySelector(".bannerbox-wrapper").style.display = "none";
      } catch (e) {
        console.log(e)
      }
    }
  });
}


// const optionMenus = document.querySelectorAll(".selector-wraplist");


// window.addEventListener("click", (event) => {
//     optionMenus.forEach((optionMenu) => {
//         if (!optionMenu.contains(event.target)) {
//             optionMenu.classList.remove("active");
//         }

//     });
// });

// Rate and Interest Enable Disable Buttons

document.addEventListener("DOMContentLoaded", function () {
  if (bannerBoxInterest) {
    bannerBoxInterest.forEach((element) => {
      element.classList.add("disabled")
    })
  }
})

// let selectBtn = document.querySelector(".sBtn-text");

let selectOpt = document.querySelectorAll(".bannerbox-innerbox_interest .select-option");

selectOpt.forEach((option) => {
  option.addEventListener('click', () => {
    bannerBoxInterest.forEach((element) => {
      element.classList.remove("disabled")
    })
  });
});

