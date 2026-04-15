import "@lottiefiles/lottie-player";
document.addEventListener("DOMContentLoaded", function () {
    fastEasy();
    setTimeout(() => {
      aosDelay ();
    }, 500);
  });
  
  function fastEasy() {
    try {
      document.querySelectorAll(".bfebadge").forEach(function (badge) {
        badge.addEventListener("click", function () {
          var selectedBadge = this;
          document
            .querySelectorAll(".mob-img-wrap, .fe-block-content")
            .forEach(function (element) {
              if (element !== selectedBadge) {
                element.classList.remove("active");
                element.classList.add("hide");
              }
            });
          selectedBadge.classList.add("active");
          document.querySelectorAll(".bfebadge").forEach(function (badge) {
            badge.classList.remove("activebadge");
          });
          selectedBadge.classList.add("activebadge");

          var feBlockContents = document.querySelectorAll(".fe-block-content");
          feBlockContents.forEach(function (content) {
            content.style.display = "none";
          });

          var targetData = selectedBadge.getAttribute("data-target");
          var selectedContent = document.querySelector(targetData);
          selectedContent.classList.remove("hide");
          selectedContent.style.display = "block";

          var imgSrcData = selectedBadge.getAttribute("data-imgsrc");
          if (imgSrcData) {
            var selectedImg = document.querySelector(imgSrcData);
            selectedImg.classList.remove("hide");
            var siblingImg = selectedImg.nextElementSibling;
            if (siblingImg && siblingImg.classList.contains("mob-img-wrap")) {
              siblingImg.classList.add("hide");
            }
          }
        });
      });
      var index = 0;
      var tabs = document.querySelectorAll(".bfebadge");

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
          var LEFT_ARROW = 37;
          var UP_ARROW = 38;
          var RIGHT_ARROW = 39;
          var DOWN_ARROW = 40;
          var k = event.which || event.keyCode;

          if (k >= LEFT_ARROW && k <= DOWN_ARROW) {
            if (k === LEFT_ARROW || k === UP_ARROW) {
              index = index > 0 ? index - 1 : tabs.length - 1;
            } else if (k === RIGHT_ARROW || k === DOWN_ARROW) {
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
    } catch (error) {
      console.log(error);
    }
   
  }

  function aosDelay () {
    try {
      var mobImgWraps = document?.querySelectorAll(".mob-img-wrap");
      var rightBlock = document?.querySelector(".fast-easy .right-block");
      var dataAosAttr = rightBlock?.querySelectorAll("[data-aos]");
      var currentDelay = 1000;
      var rightBlockDelay = 1800;

      mobImgWraps?.forEach((mobImg) => {
        mobImg?.setAttribute("data-aos-delay", currentDelay);
        currentDelay += 400;
      });

      dataAosAttr?.forEach((dataaos) => {
        dataaos?.setAttribute("data-aos-delay", rightBlockDelay);
        rightBlockDelay += 100;
      });
    } catch (error) {
      console.log(error);
    }
  }
