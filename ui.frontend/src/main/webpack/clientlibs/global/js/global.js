
export var winWidth =
  window.innerWidth ||
  document.documentElement.clientWidth ||
  document.body.clientWidth;
export var winHeight =
  window.innerHeight ||
  document.documentElement.clientHeight ||
  document.body.clientHeight;

document.addEventListener("DOMContentLoaded", function () {
  try {
    if (document.querySelector(".scroll-top")) {
      document.querySelector(".scroll-top").style.display = 'none'
    }
  } catch (error) {
    console.log(error);
  }
  var nevermissTabSlider = document.querySelector(".neverMiss-panel");

  if (nevermissTabSlider) {
    neverMissDealsTab();
  }

  const forzero = document.querySelectorAll(".addzero");

  forzero.forEach(function (element) {
    element.addEventListener("keyup", function () {
      const inputValue = element.value;
      if (inputValue === "") {
        element.value = 0;
      }
    });
  });

  typeAmountComma();
  function typeAmountComma() {
    var commaElements = document.querySelectorAll(".comma");
    commaElements.forEach(function (element) {
      element.addEventListener("keyup", function () {
        var newValue = this.value.replace(/,/g, "");
        newValue = Number(newValue).toLocaleString("en-IN");
        this.value = newValue;
      });
    });
  }

});
// Lazy Load for Image

const options = {
  root: null, // Use the viewport as the container
  rootMargin: '0px',
  threshold: [0, 0.25, 0.5, 0.75, 1] // Trigger the callback at these visibility percentages
};

export function lazyLoadImages() {
  const lazyImages = Array.from(document.querySelectorAll("img.lazy"));
  const lazyPictures = Array.from(document.querySelectorAll("picture.lazy"));
  const lazyLottieJson = Array.from(document.querySelectorAll("lottie-player-lazy"));
  const sourceLazy = Array.from(document.querySelectorAll("source"));

  if ("IntersectionObserver" in window) {
    setTimeout(function () {
      // const lazyImageObserver = new IntersectionObserver(function (
      //   entries,
      //   observer
      // ) {
      //   entries.forEach(function (entry) {
      //     if (entry.isIntersecting) {
      //       const lazyImage = entry.target;
      //       lazyImage.src = lazyImage.dataset.src;
      //       lazyImage.classList.remove("lazy");
      //       lazyImage.setAttribute('data-loaded', true); // Mark as loaded
      //       observer.unobserve(lazyImage);
      //     }
      //   });
      // }, options);

      // const lazyPictureObserver = new IntersectionObserver(function (
      //   entries,
      //   observer
      // ) {
      //   entries.forEach(function (entry) {
      //     if (entry.isIntersecting) {
      //       const lazyPicture = entry.target;
      //       const img = lazyPicture.querySelector("img");
      //       img.src = img.dataset.src;
      //       img.classList.remove("lazy");
      //       img.setAttribute('data-loaded', true); // Mark as loaded
      //       observer.unobserve(lazyPicture);
      //     }
      //   });
      // }, options);


      const sourceLazyObserver = new IntersectionObserver(function (
        entries,
        observer
      ) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const lazySource = entry.target;
            // const img = lazySource.querySelector("source");
            if (lazySource) {
              const imgSrcset = lazySource.dataset.srcset;
              if (imgSrcset) {
                lazySource.setAttribute('srcset', imgSrcset); // Mark as loaded
                observer.unobserve(lazySource);
              }
            }
          }
        });
      }, { rootMargin: "0px 0px 50px 0px" });

      const lazyLottieObserver = new IntersectionObserver(function (
        entries,
        observer
      ) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const lazyLottie = entry.target;

            if (lazyLottie && lazyLottie.parentNode) {

              observer.unobserve(lazyLottie);

              const newElement = document.createElement('lottie-player');
              for (let i = 0; i < lazyLottie.attributes.length; i++) {
                const attr = lazyLottie.attributes[i];
                if (attr.name !== 'src') {
                  newElement.setAttribute(attr.name, attr.value);
                }
              }
              newElement.setAttribute('src', lazyLottie.getAttribute('src'));
              lazyLottie.parentNode.replaceChild(newElement, lazyLottie);

              newElement.load().then(() => {
                newElement.play();
              }).catch((error) => {
                console.error("Error loading the Lottie animation:", error);
              });
            }

          }
        });
      }, { rootMargin: "0px 0px 100px 0px" });

      // lazyImages?.forEach(function (lazyImage) {
      //   lazyImageObserver.observe(lazyImage);
      // });

      // lazyPictures?.forEach(function (lazyPicture) {
      //   lazyPictureObserver.observe(lazyPicture);
      // });

      sourceLazy?.forEach(function (lazySource) {
        sourceLazyObserver.observe(lazySource);
      });

      lazyLottieJson?.forEach(function (lazyLottie) {
        lazyLottieObserver.observe(lazyLottie);
      });
    });
  } else {
    // Fallback to other methods if IntersectionObserver is not supported
  }
}


try {
  function handleScrollAndLoad() {
    // window.addEventListener("scroll", lazyLoadImages);
    window.addEventListener("load", lazyLoadImages);
  }

  // lazyLoadImages();
  handleScrollAndLoad();

} catch (error) {
  console.warn(error)
}


/* Email Subscribe Validation*/

var errors = false;
var onlyDigits = [];
for (var i = 48; i < 58; i++) {
  onlyDigits.push(i);
}

var requiredInputs = document.querySelectorAll(".required");
requiredInputs.forEach(function (input) {
  input.addEventListener("blur", function () {
    var error_div = this.parentNode.querySelector(".error_message");
    var field_container = this.parentNode;
    if (!emptyFieldValidation(this.value)) {
      error_div.style.display = "block";
      field_container.classList.add("error");
      errors = true;
    } else {
      error_div.style.display = "none";
      field_container.classList.remove("error");
      errors = false;
    }
  });
});

var emailElements = document.querySelectorAll(".email");
emailElements.forEach(function (element) {
  element.addEventListener("blur", function () {
    var error_div = this.parentElement.querySelector(".error_message");
    var field_container = this.parentElement;
    if (!emailValidation(this.value)) {
      error_div.textContent = "Please enter a valid email ID";
      error_div.style.display = "block";
      field_container.classList.add("error");
    } else {
      error_div.textContent = "";
      error_div.style.display = "none";
      field_container.classList.remove("error");
    }
  });
});

function emailValidation(email) {
  var regex = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  return regex.test(email);
}
function emptyFieldValidation(value) {
  return value.trim() !== "";
}

// Passive listener
// const addTouchStartEventListener = function (handle, ns) {
//   this.addEventListener("touchstart", handle, {
//     passive: !ns.includes("noPreventDefault"),
//   });
// };

// const addTouchMoveEventListener = function (handle, ns) {
//   this.addEventListener("touchmove", handle, {
//     passive: !ns.includes("noPreventDefault"),
//   });
// };

// const addWheelEventListener = function (handle) {
//   this.addEventListener("wheel", handle, { passive: true });
// };

// const addMouseWheelEventListener = function (handle) {
//   this.addEventListener("mousewheel", handle, { passive: true });
// };

// Tabs and accessibility code for Never miss deals component, Home better money choices, home-banking products

function handleTabs(tabSelector, panelSelector, sliderCallback) {
  document.querySelectorAll(tabSelector).forEach(function (tab) {
    tab.addEventListener("click", function () {
      var tab_id = this.getAttribute("data-tabs");

      document
        .querySelectorAll(tabSelector + ", " + panelSelector)
        .forEach(function (element) {
          element.classList.remove("cmp-tabs__tab--active");
          element.classList.remove("cmp-tabs__tabpanel--active");
        });
      this.classList.add("cmp-tabs__tab--active");
      document
        .querySelector(tab_id)
        .classList.add("cmp-tabs__tabpanel--active");

      if (window.innerWidth <= 991) {
        // Scroll the active tab to the center for screens below 991px
        var tabContainer = document.querySelector(".cmp-tabs__tablist");
        var activeTab = document.querySelector(".cmp-tabs__tab--active");
        if (tabContainer && activeTab) {
          var containerWidth = tabContainer.clientWidth;
          var tabOffset = activeTab.offsetLeft;
          var tabWidth = activeTab.clientWidth;
          var scrollPosition = tabOffset - (containerWidth - tabWidth) / 2;
          tabContainer.scrollTo({
            left: scrollPosition,
            // behavior: 'smooth'
          });
        }
      }
      if (sliderCallback) {
        sliderCallback(tab_id);
      }
    });
  });
}

export function neverMissDealsTab() {
  handleTabs(".neverMiss-tabs", ".neverMiss-panel");
}

function handleTabsaccessbility(tabsSelector) {
  var index = 0;
  var tabs = document.querySelectorAll(tabsSelector);

  tabs.forEach(function (tab, tabIndex) {
    tab.setAttribute("tabindex", tabIndex === 0 ? 0 : -1); // Set initial tabindex

    tab.addEventListener("click", function (event) {
      tabs.forEach(function (t, i) {
        t.setAttribute("tabindex", i === tabIndex ? 0 : -1); // Update tabindex for all tabs
      });
      index = tabIndex;
      event.preventDefault();
      tab.focus();
    });

    tab.addEventListener("keydown", function (event) {
      var left_arrow = 37;
      var up_arrow = 38;
      var right_arrow = 39;
      var down_arrow = 40;
      var k = event.which || event.keyCode;

      if (k >= left_arrow && k <= down_arrow) {
        if (k === left_arrow || k === up_arrow) {
          index = index > 0 ? index - 1 : tabs.length - 1;
        } else if (k === right_arrow || k === down_arrow) {
          index = index < tabs.length - 1 ? index + 1 : 0;
        }

        tabs.forEach(function (t, i) {
          t.setAttribute("tabindex", i === index ? 0 : -1); // Update tabindex for all tabs
        });
        tabs[index].click();
        tabs[index].focus();
        event.preventDefault();
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  handleTabsaccessbility(".neverMiss-tabs");
  handleTabsaccessbility(".moneychoice-tabs");
});

// for checkbox accessibility start
var checkboxes = document.querySelectorAll(".styled-checkbox");

checkboxes.forEach(function (checkbox) {
  var inputElement = checkbox.querySelector("input");

  checkbox.addEventListener("click", function () {
    toggleCheckbox(this.getAttribute("id"));
  });

  checkbox.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      toggleCheckbox(inputElement.getAttribute("id"));
    }
  });
});
// for checkbox accessibility end

function toggleCheckbox(checkboxId) {
  var checkbox = document.getElementById(checkboxId);
  checkbox.checked = !checkbox.checked;
  // Optionally update ARIA attributes or perform other actions for accessibility
}

// Scroll to top button function
const button = document.querySelector(".scroll-top");

const displayButton = () => {
  window.addEventListener("scroll", () => {
    if (button) {
      if (window.scrollY > 500) {
        button.style.display = "flex";
      } else {
        button.style.display = "none";
      }
    }
  });
};

const scrollToTop = () => {
  button?.addEventListener("click", () => {
    window.scroll({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  });
};
setTimeout(function () {
  displayButton();
  scrollToTop();
}, 10);

// JavaScript code to detect if the browser is Mozilla Firefox
var isFirefox = typeof InstallTrigger !== 'undefined';

// If the browser is Mozilla Firefox, remove the specified CSS file
if (isFirefox) {
  var links = document.getElementsByTagName('link');
  for (var i = 0; i < links.length; i++) {
    if (links[i].href && links[i].href.indexOf('zoomed-home.css') !== -1) {
      links[i].parentNode.removeChild(links[i]);
    }
  }
}

// Helper: Get the appropriate share URL
function getShareUrl(e) {
  let currentUrl = window.location.href;

  let sharedropdown = e.target?.closest(".sharedropdown");
  let downloadBtn =
    sharedropdown?.parentElement?.querySelector(".download-btn") ||
    sharedropdown?.closest(".btn-box")?.querySelector(".download-btn");

  if (downloadBtn?.href) {
    currentUrl = downloadBtn.href;
  }

  return currentUrl;
}

// Helper: Detect mobile device
export function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
}

// Share on Twitter
export function shareTwitter(e) {
  const shareUrl = getShareUrl(e);
  const encodedUrl = encodeURIComponent(shareUrl);
  const fullUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}`;
  window.open(fullUrl, "_blank", "noopener,noreferrer");
}

// Share on LinkedIn
export function shareLinkedIn(e) {
  const shareUrl = getShareUrl(e);
  const encodedUrl = encodeURIComponent(shareUrl);
  const fullUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}`;
  window.open(fullUrl, "_blank", "noopener,noreferrer");
}

// Share on WhatsApp (mobile/desktop aware)
export function shareWhatsApp(e) {
  const shareUrl = getShareUrl(e);
  const encodedText = encodeURIComponent(shareUrl);
  const baseUrl = isMobileDevice()
    ? "https://wa.me/?text="
    : "https://web.whatsapp.com/send?text=";
  const fullUrl = baseUrl + encodedText;

  const shareLinks = document.querySelectorAll(".shareWhatsApp");
  shareLinks.forEach((link) => {
    link.setAttribute("target", "_blank");
    link.setAttribute("href", fullUrl);
    link.setAttribute("rel", "noopener noreferrer");
  });
}

