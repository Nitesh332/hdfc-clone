import { toggleImageVisibility } from "../../../../global/js/toggleLightDarkImage";

window.addEventListener("load resize", function () {
  handleWindow();
});

// window.addEventListener("resize", function () {
//   handleWindow();
// });

document.addEventListener("DOMContentLoaded", function () {
  // Apply stored activeElement class on page load if it exists in localStorage
  let accessSelElements = document.querySelectorAll(".accessSel");

  const activeElement = localStorage.getItem("activeElement");
  if (activeElement) {
    accessSelElements.forEach((accessSel) => {
      accessSel.classList.remove("active");
      if (accessSel.classList.contains(activeElement)) {
        accessSel.classList.add("active");
      }
    });
  }
});

let langList = Array.from(document.querySelectorAll(".lang .openlinkList li a"));
if(langList) {

  langList?.forEach(function (e , i) {
    e.classList.remove('active');
    if (location.pathname.split("/")[1].toLowerCase() == e.dataset.lang) {
    e.closest(".lang").querySelector(".selectLink  .pageLang").innerHTML = e.innerHTML;
    e.classList.add('active');
  }
});

let firstActive = langList.every(e => !e.classList.contains("active"));

if(firstActive) {
  document.querySelectorAll(".lang .openlinkList li .first").forEach(function(e) {
    e.classList.add("active");
  })
}

}


function handleWindow() { }
if (window.matchMedia("(max-width: 991px)").matches) {
  // Your code for handling window width less than or equal to 500 pixels
  headerMobile();
} else {
  // Your code for handling window width greater than 500 pixels
  headerDesktop();
}

// Attach the function to the window load event    window.addEventListener('load', removeDivOnLoad);
function headerDesktop() {
  // --------------------- font increase decrease & normal functionality---------------------------------------------------
  var navLevel2Anchors = document.querySelectorAll(".nav_level2_anchor");
  var rightNav = document.querySelector("nav");
  var leftulLinks = document.querySelectorAll(".leftulLink");

  let baseFontSize = 16;
  let originalFontSize = baseFontSize; // Store the original font size
  // Store the original font size when the page loads
  document.addEventListener("DOMContentLoaded", function () {
    originalFontSize = parseFloat(
      window.getComputedStyle(document.body).fontSize
    );
  });

  let fontSizeState = localStorage.getItem("fontSizeState")
    ? JSON.parse(localStorage.getItem("fontSizeState"))
    : { count: 0, factor: 0 };

  function updateFontSize() {
    document.querySelectorAll("body *:not(picture, source, img)").forEach(function (element) {
      element.style.fontSize = "";
      let currentFontSize = parseFloat(
        window.getComputedStyle(element).fontSize
      );
      let newSize = currentFontSize + fontSizeState.factor;
      newSize = newSize / baseFontSize;
      element.style.fontSize = newSize + "rem";
    });

    var notificationWrap = document.querySelector(".notificationwrapp");
    if (notificationWrap && JSON.parse(localStorage.getItem("fontSizeState")).count == 1) {
      notificationWrap.style.fontSize = '1.4375rem';
      notificationWrap.querySelector(".notification").style.fontSize = '1.5rem';
      notificationWrap.querySelector(".icon-bell").style.fontSize = '1.3125rem';
      notificationWrap.querySelector(".notifi-number").style.fontSize = '1.5625rem';
    }
    var categoryPopUpWrap = document.getElementById("categorySelector");
    if (categoryPopUpWrap) {
      categoryPopUpWrap.style.fontSize = '0.875rem';
      categoryPopUpWrap.querySelector(".rupee").style.fontSize = '1.0625rem';
    }
    var msmeWidget=document.querySelector(".msmewidgets .usersegment-card_slider-pagination");
    if(msmeWidget)
    {
      msmeWidget.style.fontSize = '1.6875rem';
    }
    var footerQuickLinks = document.querySelectorAll(".ql-wrap");
    footerQuickLinks.forEach(function (ql) {
      if (ql.style.maxHeight == '28px' || ql.style.maxHeight == '27px' || ql.style.maxHeight == '29px') {
        ql.style.maxHeight = "48px"
      }
    })

    var footerBottomRegister = document.querySelector(".dicgc-content .txt-wrap");
    if (footerBottomRegister) {
      footerBottomRegister.style.fontSize = '1.4375rem';
    }

  }

  document
    .querySelector(".font_increase")
    .addEventListener("click", function () {
      if (fontSizeState.count < 1) {
        fontSizeState.count++;
        fontSizeState.factor += 1;
        localStorage.setItem("fontSizeState", JSON.stringify(fontSizeState));
        updateFontSize();
      }
    });

  document
    .querySelector(".font_decrease")
    .addEventListener("click", function () {
      if (fontSizeState.count > -1) {
        fontSizeState.count--;
        fontSizeState.factor -= 1;
        localStorage.setItem("fontSizeState", JSON.stringify(fontSizeState));
        updateFontSize();

        var categoryPopUpWrap = document.getElementById("categorySelector");
        if (categoryPopUpWrap) {
          categoryPopUpWrap.querySelector(".rupee").style.fontSize = '0.9375rem';
        }

      }
    });

  document.addEventListener("click", function (event) {
    if (event.target.classList.contains("normal-textsize")) {
      document.querySelectorAll("body *").forEach(function (element) {
        element.style.fontSize = "";
      });
      fontSizeState = { count: 0, factor: 0 };
      localStorage.setItem("fontSizeState", JSON.stringify(fontSizeState));
    }
  });

  if (fontSizeState.count !== 0) {
    updateFontSize();
  }

  //-------------------------- For accesibility when click on accesible cell then addclass active -----------------
  let accessSelElements = document.querySelectorAll(".accessSel");
  accessSelElements.forEach((accessSel) => {
    accessSel.addEventListener("click", () => {
      // Remove 'active' class from all elements with the class '.accessSel'
      accessSelElements.forEach((el) => {
        el.classList.remove("active");
      });
      accessSel.classList.add("active");
      localStorage.setItem("activeElement", accessSel.classList[1]); // Assuming the second class is the identifier
    });
  });

  // font size accebility end

  //------------------navMain when focus on next div then remove previous selected dropdown div------------------------

  function removeShowClassFromFocusoutRight() {
    let focusoutRightElements = rightNav.querySelectorAll(".openlinkList.show");
    focusoutRightElements.forEach(function (element) {
      element.classList.remove("show");
    });
  }

  rightNav.addEventListener("focus", function (event) {
    if (event.target.classList.contains("selectLink")) {
      removeShowClassFromFocusoutRight();
    }
  });

  //----------------------------------------level2 start-----------------------------------------------------------
  // navLevel2Anchors means .nav_level2_anchor
  navLevel2Anchors.forEach(function (anchor) {
    anchor.addEventListener("click", function () {
      var navLevel3 = this.nextElementSibling;
      let navLevel3title = document.querySelectorAll(".navLevel3Link");
      let navLevel4 = document.querySelectorAll(".navLevel4");
      var allnavLevel3 = document.querySelectorAll(".navLevel3");
      navLevel4.forEach(function (navLevel4) {
        navLevel4.classList.remove("show");
      });
      navLevel3title.forEach(function (element) {
        element.classList.remove("active", "active2");
      });
      allnavLevel3.forEach(function (element) {
        // element.classList.remove('show');
      });

      if (navLevel3) {
        var isVisible = navLevel3.classList.contains("show");
        // If visible, hide it; otherwise, show it
        if (isVisible) {
          navLevel3.classList.remove("show");
        } else {
          // Hide all other open navLevel3 elements
          navLevel2Anchors.forEach(function (otherAnchor) {
            otherAnchor.classList.remove("active");
            anchor.classList.add("active");
            if (otherAnchor !== anchor) {
              var othernavLevel3 = otherAnchor.nextElementSibling;
              if (othernavLevel3) {
                othernavLevel3.classList.remove("show");
              }
            }
          });
          navLevel3.classList.add("show");
        }
      } else if (!navLevel3) {
        allnavLevel3.forEach(function (element) {
          element.classList.remove("show");
        });
      }
    });
  });

  //------------------------- on body click menulevel3 & menulevel4 hide------------------------------------
  menulevelhide();
  function menulevelhide() {
    document.addEventListener("click", function (event) {
      var clickedElement = event.target;
      var isNavLevel2Anchor = Array.from(navLevel2Anchors).some(function (
        anchor
      ) {
        return anchor === clickedElement || anchor.contains(clickedElement);
      });
      var isNavLevel3 = Array.from(
        document.querySelectorAll(".navLevel3")
      ).some(function (navLevel3) {
        return (
          navLevel3 === clickedElement || navLevel3.contains(clickedElement)
        );
      });
      var isNavLevel4 = Array.from(
        document.querySelectorAll(".navLevel4")
      ).some(function (navLevel4) {
        return (
          navLevel4 === clickedElement || navLevel4.contains(clickedElement)
        );
      });
      if (!isNavLevel2Anchor && !isNavLevel3) {
        document
          .querySelectorAll(".navLevel3.show")
          .forEach(function (navLevel3) {
            document.querySelectorAll(".navLevel3>li>a.active").forEach(function (element) {
              element.classList.remove("active", "active2");
            });
            navLevel3.classList.remove("show");
          });
      }
      if (!isNavLevel2Anchor && !isNavLevel3 && !isNavLevel4) {
        document
          .querySelectorAll(".navLevel4.show")
          .forEach(function (navLevel4) {
            navLevel4.classList.remove("show");
          });
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.addEventListener("click", function (event) {
      if (event.target.classList.contains("active2")) {
        var navLevel4Elements = document.querySelectorAll(".navLevel4");
        var active2Elements = document.querySelectorAll(".active2");

        navLevel4Elements.forEach(function (navLevel4) {
          navLevel4.classList.remove("show");
        });

        active2Elements.forEach(function (active2) {
          active2.classList.remove("active", "active2");
        });
      }
    });
  });

  //---------------------------------------level4----------------------------------------------------------------
  // Keep track of the currently active navLevel3Link and its navLevel4
  var activenavLevel3Link = null;
  var activenavLevel4 = null;
  document.querySelectorAll(".navLevel3Link").forEach((item) => {
    item.addEventListener("click", (event) => {
      if (!event.currentTarget.classList.contains("active2")) {
        handleActivation(item);
        setTimeout(function () {
          event.target.classList.add("active2");
        }, 10);
      }
    });

    item.addEventListener("focus", (event) => {
      handleActivation(item);
    });
  });

  function handleActivation(item) {
    let parentLi = item.closest("li");
    let navLevel4 = parentLi.querySelector(".navLevel4");
    // let rightMenuItems = document.querySelectorAll(".rightMenu"); // Select all rightMenu items

    // on click remove level3 menu active class
    if (activenavLevel3Link) {
      document.querySelectorAll(".navLevel3>li>a.active").forEach(function (element) {
        element.classList.remove("active", "active2");
      });
      activenavLevel3Link.classList.remove("active");
    }

    if (activenavLevel4) {
      activenavLevel4.classList.remove("show");
    }
    // Add "active" class to the clicked item
    item.classList.add("active");
    activenavLevel3Link = item;
    activenavLevel4 = navLevel4;

    if (navLevel4) {
      navLevel4.classList.toggle("show");
      var leftMenuul = navLevel4.querySelector("ul.leftMenuul");
      if (leftMenuul) {
        var firstLeftulLink = leftMenuul.querySelector(
          "li:first-child a.leftulLink"
        );
        if (firstLeftulLink) {
          firstLeftulLink.classList.add("active");
          firstLeftulLink.nextElementSibling.classList.add("show");
        }
      }
    }
  }

  //---------------------------- using up down arrow open rightMenu div-----------------------------------------
  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      if (event.target.classList.contains(".leftulLink")) {
        event.preventDefault();
      } else if (event.target.closest(".rightMenu")) {
        document
          .querySelectorAll(".navLevel3.show")
          .forEach(function (navLevel3) {
            navLevel3.classList.remove("show");
          });
        document
          .querySelectorAll(".navLevel4.show")
          .forEach(function (navLevel4) {
            navLevel4.classList.remove("show");
          });
      }
      let currentIndex = Array.from(leftulLinks).indexOf(
        document.activeElement
      );
      let nextIndex =
        (currentIndex +
          (event.key === "ArrowDown" ? 1 : -1) +
          leftulLinks.length) %
        leftulLinks.length;
      leftulLinks[nextIndex].focus();
    }
  });
  // level4 right & left menu click (click on salary account open slaray related content)

  function toggleRightMenu(link) {
    if (link.nextElementSibling) {
      let openRightMenus = document.querySelectorAll(".rightMenu.show");
      openRightMenus.forEach((menu) => {
        menu.classList.remove("show");
        let parentLink = menu.previousElementSibling;
        if (parentLink && parentLink.classList.contains("active")) {
          parentLink.classList.remove("active");
        }
      });
      let rightMenu = link.nextElementSibling;
      if (rightMenu) {
        rightMenu.classList.add("show");
        link.classList.add("active");
      }
    }
    let activeLinks = document.querySelectorAll(".navLevel4.show .leftMenuul .leftulLink");
    activeLinks.forEach((menu) => {
      if (menu && menu.classList.contains("active") && !menu.nextElementSibling) {
        menu.classList.remove("active");
      } else {
        link.classList.add("active");
      }
    });
  }

  leftulLinks.forEach((leftulLink) => {
    leftulLink.addEventListener("click", () => toggleRightMenu(leftulLink));

    // for up & down arrow added below function
    leftulLink.addEventListener("focus", () => toggleRightMenu(leftulLink));
    // hover functionality
    leftulLink.addEventListener("mouseenter", () =>
      toggleRightMenu(leftulLink)
    );
  });
  //--------------------------------- enter key functionality for dropdown-------------------------------------
  //acccesibility for enter key open dropdown menu
  function toggleClassOnEnter(element, targetClass) {
    element?.addEventListener("keydown", function (event) {
      if (event.keyCode === 13) {
        document.querySelector(targetClass).classList.toggle("show");
      }
    });
  }
  toggleClassOnEnter(document.querySelector(".accountLink"), ".accounts");

  //--------------------------- tab accesibility for cards ------------------------------------------

  var index = 0;
  var tabs = document.querySelectorAll(".tab");
  var tabPanels = document.querySelectorAll(".tab-panel");

  tabs.forEach(function (tab, tabIndex) {
    tab.addEventListener("click", function (event) {
      event.preventDefault();
      index = tabIndex;
      setFocus();
    });

    tab.addEventListener("keydown", function (event) {
      var LEFT_ARROW = 37;
      var UP_ARROW = 38;
      var RIGHT_ARROW = 39;
      var DOWN_ARROW = 40;

      var k = event.which || event.keyCode;

      if (k >= LEFT_ARROW && k <= DOWN_ARROW) {
        if (k == LEFT_ARROW || k == UP_ARROW) {
          index = index > 0 ? index - 1 : tabs.length - 1;
        } else if (k == RIGHT_ARROW || k == DOWN_ARROW) {
          index = index < tabs.length - 1 ? index + 1 : 0;
        }

        setFocus();
        event.preventDefault();
      }
    });
  });

  function setFocus() {
    if(tabs){
      try{
    tabs.forEach(function (tab, tabIndex) {
      tab.setAttribute("tabindex", "-1");
      tab.setAttribute("aria-selected", "false");
      // tab.classList.remove("neha");
      tabPanels[tabIndex].classList.remove("show");
    });
  }catch(e){console.log(e);}
  }

    var activeLi = tabs[index].closest("li"); // Get the closest parent li

    // Remove 'show' and 'active' classes from all tabs-list li
    tabs.forEach(function (tab) {
      try {
      tab.closest("li").classList.remove("show", "active");
      } catch (e) {
        console.log(e)
      }
    });

    // Add 'show' and 'active' classes to the clicked tab's parent li
    activeLi.classList.add("show", "active");
    tabs[index].setAttribute("tabindex", "0");
    tabs[index].setAttribute("aria-selected", "true");
    // tabs[index].classList.add("neha");
    tabs[index].focus();

    tabs[index].parentNode.classList.add("show");
    tabPanels[index].classList.add("show");
  }
}

function headerMobile() {
  // var mainDDList = document.querySelector(".mainDDList");
  // var langList = document.querySelector(".langList");
  // var accessList = document.querySelector(".accessList");
  // ----------------on click humberger open megamenu list---------------------------------
  let btnHamberger = document.querySelector(".menu-toggle");
  let menuListWrapp = document.querySelector(".menuListwrapp");
  btnHamberger.addEventListener("click", function () {
    btnHamberger.classList.toggle("open");
    menuListWrapp.classList.toggle("expanded");
  });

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

  //------------------ login close----------------------------------------------------

  var closeloginBtn = document.querySelector(".closelogin");
  var loginDropdown = document.querySelector(".mobile-login");

  if (closeloginBtn && loginDropdown) {
    closeloginBtn.addEventListener("click", function () {
      loginDropdown.classList.remove("show");
      closeOverlay();
    });
  }
}
//---------------------------------- common function -------------------------------------

var navLinks = document.querySelectorAll(".mainDDList a");
var selectedNav = document.querySelectorAll(".youareIn");
var mainDDList = document.querySelectorAll(".mainDDList");
var jsOpendropdown = document.querySelectorAll(".jsOpenmenu");
var selectProductList = document.querySelectorAll(".selectProductList");
var selectLink = document.querySelectorAll(".selectLink");
var openlinkList = document.querySelectorAll(".openlinkList");
var overlay = document.querySelectorAll(".overLay");
var langListPresent = document.querySelector('.langList') !== null;

//-------------- toggle on click & enter key event for first menu list dropdown-------------------
if (window.innerWidth > 991) {
  document.querySelectorAll(".selectLink").forEach((selectLink, index) => {
    let openlinkList = document.querySelectorAll(".openlinkList");
    if (!langListPresent && selectLink.classList.contains('selectedLang')) {
      return; 
  }

  selectLink.addEventListener("click", () => {
    if (openlinkList[index]) {
      openlinkList[index].classList.toggle("show");
      selectLink.classList.toggle("active");
      overlay.forEach(function (element, index) {
        element.classList.toggle("show");
      });
    }
  });

  

  selectLink.addEventListener("keydown", (event) => {
    let keycode = event.key || event.keyCode || event.which;
    if (keycode === "Enter" || keycode === 13) {
      if (openlinkList[index]) {
        openlinkList[index].classList.toggle("show");
        selectLink.classList.toggle("active");
        overlay.forEach(function (element, index) {
          element.classList.toggle("show");
        });
      }
    }
  });

  

  });
}
document.addEventListener("focusout", (event) => {
  if (!event.relatedTarget || !event.relatedTarget.closest(".openlinkList")) {
    openlinkList.forEach((openlink) => {
      if(openlink.classList.contains('show')){
        openlink.classList.remove("show");
        closeOverlay();
      }
      
    });
  }
});
//-----------------------------1st level dropdown------------------------------------------------------------

//------------------------------- overlay add ----------------------------------------------

var targetId = document.querySelectorAll(".jsOpenmenu");
jsOpendropdown.forEach(function (jsOpenmenu) {
  jsOpenmenu.addEventListener("click", function () {
    let targetId = jsOpenmenu.getAttribute("data-target");
    jsOpenmenu.classList.toggle("active");
    openlinkList.forEach(function (element) {
      element.classList.remove("show");
    });
    toggleUl(targetId);
  });
  jsOpenmenu.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      jsOpenmenu.classList.toggle("active");
      let targetId = jsOpenmenu.getAttribute("data-target");
      event.preventDefault();
      toggleUl(targetId);
    }
  });
});

function toggleUl(ulId) {
  let targetUl = document.getElementById(ulId);
  if (targetUl) {
    let allUlElements = document.querySelectorAll(".target");
    allUlElements.forEach(function (ul) {
      if (ul.id !== ulId) {
        ul.classList.remove("show");
      }
    });

    targetUl.classList.toggle("show");
    // overlay.classList.toggle("show");
    overlay.forEach(function (element, index) {
      element.classList.toggle("show");
    });
    // document.documentElement.classList.toggle("noScroll");
  }
}

var navElements = document.querySelectorAll(".fixed-header");
document.addEventListener("DOMContentLoaded", function () {
  overlay.forEach(function (element, index) {
    element.addEventListener("click", function () {
      closeOverlay();
    });
  });
});

function closeOverlay() {
  var jsopenDropdownshow = document.querySelectorAll(".jsopenDropdown.show");
  var jsOpenmenuactive = document.querySelectorAll(".jsOpenmenu.active");
  var selectLink = document.querySelectorAll(".selectLink");
  var langListmenu = document.querySelectorAll(".langList");
  var mobileOverlay = document.querySelector(".header-mobile .overLay");
  var desktopOverlay = document.querySelector(".desktop-header .overLay");

  mobileOverlay.classList.remove("show");

  overlay.forEach((element) => element.classList.remove("show"));


  document.addEventListener("click", function (event) {
    var targetElement = event.target;

    // Check if the clicked element is not the div itself and not a child of the div

    // Remove the class from the div
    jsOpenmenuactive.forEach(function (element) {
      // element.classList.remove("active");

      const mainDropDownWrapper = element.closest(".mainTabKey");

      if (!mainDropDownWrapper.contains(targetElement)) {
        element.classList.remove("active");
        mainDropDownWrapper
          .querySelector(".jsopenDropdown")
          .classList.remove("show");
      }
    });
  });

  selectLink.forEach(function (element) {
    if (element && element.classList.contains("active")) {
      desktopOverlay.classList.remove("show");
      element.classList.remove("active");
    }
  });
  langListmenu.forEach(function (element) {
    if (element && element.classList.contains("active")) {
      desktopOverlay.classList.remove("show");
      element.classList.remove("show");
    }
  });

  langListmenu.forEach(function (element) {
    if (element.classList.contains("show")) {
      element.classList.remove("show");
    }
  });
  // jsOpenmenuactive[0].classList.remove('active');
  // document.documentElement.classList.remove("noScroll");
}

// Desktop Toggle
const desktopToggle = document.getElementById("desktopToggle");
const desktopChanger = desktopToggle.querySelectorAll(".changer");

// const mobileToggle = document.getElementById("mobileToggle");
// const mobileChanger = mobileToggle.querySelectorAll(".changer");

const body = document.body;

const setDarkModePreference = (isDarkMode) => {
  localStorage.setItem("darkMode", isDarkMode);
};

const loadDarkModePreference = () => {
  return JSON.parse(localStorage.getItem("darkMode")) || false;
};

const applyDarkModePreference = () => {
  const isDarkMode = loadDarkModePreference();
  // desktopChanger.classList.toggle("change", isDarkMode);
  desktopChanger.forEach(function (element) {
    element.classList.toggle("change", isDarkMode);
  });

  // mobileChanger.forEach((el) => {
  //   el.classList.toggle("change", isDarkMode);
  // });

  body.classList.toggle("darkscreen", isDarkMode);
  body.classList.toggle("normalscreen", !isDarkMode);
  toggleImageVisibility();
};

if (window.innerWidth > 991) {
  const toggleDarkMode = () => {
    body.classList.add('switch-mode');
    setTimeout(() => {
      body.classList.remove('switch-mode');
    }, 500);
    const isDarkMode = !loadDarkModePreference();
    setDarkModePreference(isDarkMode);
    applyDarkModePreference();
  };

  desktopToggle.addEventListener("click", toggleDarkMode);
}
// Desktop Toggle Click Event
// Desktop Toggle Enter key press
desktopToggle.addEventListener("keydown", (event) => {
  const keycode = event.key || event.keyCode || event.which;
  if (keycode === "Enter" || keycode === 13) {
    toggleDarkMode();
  }
});

document.addEventListener("DOMContentLoaded", applyDarkModePreference);

// language selection
var langLists = document.querySelectorAll(".langList li a");
var selectedLang = document.querySelectorAll(".selectedLang .pageLang");
var selectLink = document.querySelectorAll(".selectLink"); // Assuming you have a variable named selectLink
var openlinkList = document.querySelectorAll(".openlinkList"); // Assuming you have a variable named openlinkList

langLists.forEach(function (lang) {
  lang.addEventListener("click", function () {
    langLists.forEach(function (a) {
      a.classList.remove("active");
    });
    lang.classList.add("active");

    var selLang;

    if (window.innerWidth >= 991) {
      selLang = this.getAttribute("title");
    } else {
      selLang = this.getAttribute("data-lang");
    }

    selectedLang.forEach(function (sel) {
      sel.textContent = selLang;
      closeOverlay();
    });

    selectLink.forEach(function (selectLang) {
      selectLang.classList.remove("active");
      //closeOverlay();
    });

    openlinkList.forEach(function (open) {
      open.classList.remove("show");
    });
  });
});

var dropdown = document.querySelectorAll(".dropdown_list a");
dropdown.forEach(function (d) {
  d.addEventListener("click", function () {
    closeOverlay();
  });
});

//----------- notification addclass active---------------------------------------

let notificationBoxes = document.querySelectorAll(".notificationBox");

notificationBoxes.forEach(function (box) {
  box.addEventListener("click", function () {
    notificationBoxes.forEach(function (otherBox) {
      otherBox.classList.remove("active");
    });
    this.classList.add("active");
  });
});

var rightScrollBtn = document.querySelectorAll(".right-arrow");
var leftScrollBtn = document.querySelectorAll(".left-arrow");
var catScrollList = document.querySelectorAll(".categoriesDD");

rightScrollBtn.forEach(function (btn) {
  btn.addEventListener("click", function () {
    catScrollList.forEach(function (listItem) {
      listItem.scrollBy(200, 0);
    });
  });
});

leftScrollBtn.forEach(function (btn) {
  btn.addEventListener("click", function () {
    catScrollList.forEach(function (listItem) {
      listItem.scrollBy(-200, 0);
    });
  });
});
