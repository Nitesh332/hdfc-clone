import { toggleImageVisibility } from "../../../../global/js/toggleLightDarkImage";
if (window.innerWidth < 991) {
  var selectLink = document.querySelectorAll(".selectLink");
  var openlinkList = document.querySelectorAll(".openlinkList");
  var navLinks = document.querySelectorAll(".mainDDList a");
  var selectedNav = document.querySelector(".selectedNav");
  var mainDDList = document.querySelector(".mainDDList");
  var langList = document.querySelector(".langList");
  var accessList = document.querySelector(".accessList");
  var overlay = document.querySelectorAll(".overLay");
  var langListPresent = document.querySelector(".langList") !== null;
  var selectedLang = document.querySelector(".header-mobile .selectedLang");
  // ----------------on click humberger open megamenu list---------------------------------
  // document.addEventListener('DOMContentLoaded', function () {
  //     let btnHamberger = document.querySelector('.menu-toggle');
  //     let menuListWrapp = document.querySelector('.menuListwrapp');

  //     btnHamberger.addEventListener('click', function () {
  //         btnHamberger.classList.toggle('open');
  //         menuListWrapp.classList.toggle('expanded');
  //     });
  // });

  //--------------------------------hide all div if clicked outside---------------------------------------------
  document.addEventListener("click", function (event) {
    var target = event.target;
    if (
      langList &&
      target &&
      !target.closest(".lang") &&
      !target.classList.contains("selectedLang")
    ) {
      langList.classList.remove("show");
    }

    if (
      langList &&
      target &&
      !target.closest(".mainDopDownwrapp") &&
      !target.classList.contains("mainDopDown")
    ) {
      mainDDList.classList.remove("show");
    }
    // if (!target.closest(".accessibility") && !target.classList.contains("selectAcc")) {
    //   accessList.classList.remove("show");
    // }
  });

  //-----------------------------1st level dropdown------------------------------------------------------------

  // var defaultTarget = "Personal";

  // // Add "show" class to the default target on page load
  // document.addEventListener("DOMContentLoaded", function () {
  //   var defaultSubmenu = document.querySelector('.ddLevelOuter [data-target="' + defaultTarget + '"]');
  //   if (defaultSubmenu) {
  //     defaultSubmenu.classList.add("show");
  //   }
  // });

  // navLinks.forEach(function (mobnavLink) {
  //   mobnavLink.addEventListener("click", function (event) {
  //     event.preventDefault();

  //     // Remove "active" class from all nav links
  //     navLinks.forEach(function (otherLink) {
  //       otherLink.classList.remove("active");
  //     });

  //     // Add "active" class to the clicked nav link
  //     this.classList.add("active");

  //     var selectedText = this.getAttribute("data-value");

  //     selectedNav.textContent =  selectedText + " Banking";

  //     mainDDList.classList.remove("show");

  //     // Remove "show" class from the previously selected data-target
  //     var currentActiveTarget = document.querySelector('.ddLevelOuter [data-target].show');
  //     if (currentActiveTarget) {
  //       currentActiveTarget.classList.remove("show");
  //     }

  //     var targetSubmenu = document.querySelector('.ddLevelOuter [data-target="' + selectedText + '"]');

  //     if (targetSubmenu) {
  //       targetSubmenu.classList.add("show");
  //     }
  //   });
  // });

  //----------------------------------------level3 start-----------------------------------------------------------
  var navLevel2Anchors = document.querySelectorAll(".nav_level2_anchor");

  navLevel2Anchors.forEach(function (anchor) {
    anchor.addEventListener("click", function () {
      var menuLevele3 = this.nextElementSibling;

      // Toggle 'show' class for menuLevele3
      if (menuLevele3) {
        menuLevele3.classList.add("show");
      }

      // Toggle 'active' class for the clicked anchor
      this.classList.add("active");

      // Iterate through all anchors to handle 'active' class and hide other menuLevel3
      navLevel2Anchors.forEach(function (otherAnchor) {
        if (otherAnchor !== anchor) {
          otherAnchor.classList.remove("active");
          var otherMenuLevele3 = otherAnchor.nextElementSibling;
          if (otherMenuLevele3) {
            otherMenuLevele3.classList.remove("show");
          }
        }
      });
    });
  });

  //-------------------------------- personal dropdown-----------------------------------------
  document.querySelectorAll(".selectLink").forEach((selectLink, index) => {
    let openlinkList = document.querySelectorAll(".openlinkList");

    try {
      if (!langListPresent && selectLink.classList.contains("selectedLang")) {
        return;
      }

      selectLink.addEventListener("click", () => {
        let tempIndex = index;
        if (!selectedLang) {
          tempIndex += 1;
        }
        // if (!document.querySelector(".mobile-login")) {
        //   tempIndex -= 1;

        // }

        var linkListStatus = !langListPresent
          ? openlinkList[tempIndex - 1]
          : openlinkList[tempIndex];
        if (linkListStatus) {
          linkListStatus.classList.toggle("show");
          selectLink.classList.toggle("active");
          overlay.forEach(function (element, index) {
            element.classList.toggle("show");
          });
        }
      });
      selectLink.addEventListener("keydown", (event) => {
        let tempIndex = index;
        // console.log('Keydown event triggered');
        let keycode = event.key || event.keyCode || event.which;

        if (keycode === "Enter" || keycode === 13) {
          var linkListStatus = !langListPresent
            ? openlinkList[tempIndex - 1]
            : openlinkList[tempIndex];
          if (linkListStatus) {
            // console.log('openlinkList exists');
            linkListStatus.classList.toggle("show");
            selectLink.classList.toggle("active");
          }
        }
      });
    } catch (e) {
      console.log(e);
    }
  });

  //------------------ login close----------------------------------------------------
  document.addEventListener("DOMContentLoaded", function () {
    var closeloginBtn = document.querySelector(".closelogin");
    var loginDropdown = document.querySelector(".mobile-login");

    if (closeloginBtn) {
      closeloginBtn.addEventListener("click", function () {
        loginDropdown.classList.remove("show");
      });
    }
  });

  //------------------------------- dark & light mode-----------------------------------------------------------------
  let toggle = document.getElementById("toggle");
  let Changer = document.querySelectorAll(".changer");
  let body = document.body;

  let setDarkModePreference = (isDarkMode) => {
    localStorage.setItem("darkMode", isDarkMode);
  };

  let loadDarkModePreference = () => {
    return JSON.parse(localStorage.getItem("darkMode")) || false;
  };

  let applyDarkModePreference = () => {
    let isDarkMode = loadDarkModePreference();

    Changer?.forEach((el) => {
      el.classList.toggle("change", isDarkMode);
    });

    body.classList.toggle("darkscreen", isDarkMode);
    body.classList.toggle("normalscreen", !isDarkMode);
  };

  let toggleDarkMode = () => {
    let isDarkMode = !loadDarkModePreference();
    setDarkModePreference(isDarkMode);
    applyDarkModePreference();
  };

  toggle?.addEventListener("click", toggleDarkMode);

  // Handle Enter key press
  toggle?.addEventListener("keydown", (event) => {
    let keycode = event.key || event.keyCode || event.which;

    if (keycode === "Enter" || keycode === 13) {
      toggleDarkMode();
    }
  });

  document.addEventListener("DOMContentLoaded", applyDarkModePreference);
}
