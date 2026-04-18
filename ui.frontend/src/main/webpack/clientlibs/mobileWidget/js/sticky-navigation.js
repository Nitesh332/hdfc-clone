var bannerForm = document.querySelector(".bannerform-active");
var bannerBox = document.querySelector(".bannerbox-wrapper");

document.addEventListener('DOMContentLoaded', function () {
  // open sticky navigation when clicked on explore button
  bannerForm?.addEventListener("click", toggleBannerBox);
  stickyNavigation();
});

window.addEventListener("scroll", function () {
  showHideQuicklinks();
});

function showHideQuicklinks() {
  if (window.innerWidth <= 991) {
    var stickyDiv = document.querySelector(".sticky_quickylinks");
    var scrollPosition = window.scrollY;
    if (scrollPosition > window.innerHeight / 3) {
      stickyDiv?.classList.add("show");
    } else {
      stickyDiv?.classList.remove("show");
    }
  }
}

function toggleBannerBox() {
  if (window.innerWidth < 991) {
    var stickyMobileOverlay = document.querySelector(".sticky_mobileOverlay");

    if (bannerBox.style.display === "block") {
      bannerBox.style.display = "none";
      if (stickyMobileOverlay) {
        stickyMobileOverlay.style.visibility = "hidden";
        stickyMobileOverlay.style.opacity = "0";
        document.querySelector('body').style.overflow = "scroll";
      }
    } else {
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
    }
  });
}


const optionMenus = document.querySelectorAll(".selector-wraplist");

window.addEventListener("click", (event) => {
    optionMenus.forEach((optionMenu) => {
        if (!optionMenu.contains(event.target)) {
            optionMenu.classList.remove("active");
        }
    });
});