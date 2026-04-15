import { toggleImageVisibility } from "../../../../global/js/toggleLightDarkImage";
import { swiperTabContainer } from "../../../../careers/components/careerStickyWrap/js/careerStickyWrap";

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

let langList = Array.from(
  document.querySelectorAll(".lang .openlinkList li a")
);
if (langList) {
  langList?.forEach(function (e, i) {
    e.classList.remove("active");
    if (location.pathname.split("/")[1].toLowerCase() == e.dataset.lang) {
      e.closest(".lang").querySelector(".selectLink  .pageLang").innerHTML =
        e.innerHTML;
      e.classList.add("active");
    }
  });

  let firstActive = langList.every((e) => !e.classList.contains("active"));

  if (firstActive) {
    document
      .querySelectorAll(".lang .openlinkList li .first")
      .forEach(function (e) {
        e.classList.add("active");
      });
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
    document
      .querySelectorAll("body *:not(picture, source, img)")
      .forEach(function (element) {
        element.style.fontSize = "";
        let currentFontSize = parseFloat(
          window.getComputedStyle(element).fontSize
        );
        let newSize = currentFontSize + fontSizeState.factor;
        newSize = newSize / baseFontSize;
        element.style.fontSize = newSize + "rem";
      });

    var notificationWrap = document.querySelector(".notificationwrapp");
    if (
      notificationWrap &&
      JSON.parse(localStorage.getItem("fontSizeState")).count == 1
    ) {
      notificationWrap.style.fontSize = "1.4375rem";
      notificationWrap.querySelector(".notification").style.fontSize = "1.5rem";
      notificationWrap.querySelector(".icon-bell").style.fontSize = "1.3125rem";
      notificationWrap.querySelector(".notifi-number").style.fontSize =
        "1.5625rem";
    }
    var categoryPopUpWrap = document.getElementById("categorySelector");
    if (categoryPopUpWrap) {
      categoryPopUpWrap.style.fontSize = "0.875rem";
      categoryPopUpWrap.querySelector(".rupee").style.fontSize = "1.0625rem";
    }
    var msmeWidget = document.querySelector(
      ".msmewidgets .usersegment-card_slider-pagination"
    );
    if (msmeWidget) {
      msmeWidget.style.fontSize = "1.6875rem";
    }
    var footerQuickLinks = document.querySelectorAll(".ql-wrap");
    footerQuickLinks.forEach(function (ql) {
      if (
        ql.style.maxHeight == "28px" ||
        ql.style.maxHeight == "27px" ||
        ql.style.maxHeight == "29px"
      ) {
        ql.style.maxHeight = "48px";
      }
    });

    var footerBottomRegister = document.querySelector(
      ".dicgc-content .txt-wrap"
    );
    if (footerBottomRegister) {
      footerBottomRegister.style.fontSize = "1.4375rem";
    }
  }

  if (document.querySelector(".font_increase")) {
    document
      .querySelector(".font_increase")
      .addEventListener("click", function () {
        if (fontSizeState.count < 1) {
          fontSizeState.count++;
          fontSizeState.factor += 1;
          localStorage.setItem("fontSizeState", JSON.stringify(fontSizeState));
          updateFontSize();
          if (swiperTabContainer) {
            updateStickyTabs();
          }
        }
      });
  }

  if (document.querySelector(".font_decrease")) {
    document
      .querySelector(".font_decrease")
      .addEventListener("click", function () {
        if (fontSizeState.count > -1) {
          fontSizeState.count--;
          fontSizeState.factor -= 1;
          localStorage.setItem("fontSizeState", JSON.stringify(fontSizeState));
          updateFontSize();

          var categoryPopUpWrap = document.getElementById("categorySelector");
          if (categoryPopUpWrap && categoryPopUpWrap.querySelector(".rupee")) {
            categoryPopUpWrap.querySelector(".rupee").style.fontSize =
              "0.9375rem";
          }
        }
      });
  }

  document.addEventListener("click", function (event) {
    if (event.target.classList.contains("normal-textsize")) {
      document.querySelectorAll("body *").forEach(function (element) {
        element.style.fontSize = "";
      });
      fontSizeState = { count: 0, factor: 0 };
      localStorage.setItem("fontSizeState", JSON.stringify(fontSizeState));
      if (swiperTabContainer) {
        updateStickyTabs();
      }
    }
    if (!event.target.closest('.navLevel2')) {
      navLevel2Anchors.forEach(function (anchor) {
        anchor.classList.remove('active');
      });
    }
  });

  if (fontSizeState.count !== 0) {
    updateFontSize();
  }

  function updateStickyTabs() {
    setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
      swiperTabContainer.swiper.update();
      const parentLi = document
        .querySelector(".activeClass")
        .closest(".swiper-slide");
      const parentContainer = parentLi.parentNode;
      const index = Array.from(parentContainer.children).indexOf(parentLi);
      swiperTabContainer.swiper.slideTo(index);
    }, 400);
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

  rightNav?.addEventListener("focus", function (event) {
    if (event.target.classList.contains("selectLink")) {
      removeShowClassFromFocusoutRight();
    }
  });

  //----------------------------------------level2 start-----------------------------------------------------------
  // navLevel2Anchors means .nav_level2_anchor
  navLevel2Anchors.forEach(function (anchor) {
    let defaultExpanded = anchor.getAttribute("aria-expanded");
	  const parentLi = anchor.closest("li");
    const ariaExpandednavLevel3 = parentLi.querySelector(".navLevel3");

     if (!ariaExpandednavLevel3) {
     if (defaultExpanded === "false") {
        anchor.removeAttribute("aria-expanded")
      }
    }
    anchor.addEventListener("click", function () {
      let isExpanded = anchor.getAttribute("aria-expanded");
      var navLevel3 = this.nextElementSibling;
      let navLevel3title = document.querySelectorAll(".navLevel3Link");
      let navLevel4 = document.querySelectorAll(".navLevel4");
      var allnavLevel3 = document.querySelectorAll(".navLevel3");
      navLevel4.forEach(function (navLevel4) {
        navLevel4.classList.remove("show");
        document.body.classList.remove('noScroll');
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
          try {
            this.classList.add("active");
          } catch (error) {
            void error;
          }
          navLevel3.classList.add("show");

        }
      } else if (!navLevel3) {
        allnavLevel3.forEach(function (element) {
          element.classList.remove("show");
        });
      }

      // aria expanded

      if (isExpanded === "false" && anchor.classList.contains("active")) {
        anchor.setAttribute("aria-expanded", "true")
      } else {
        anchor.setAttribute("aria-expanded", "false")
      }

    //  if (ariaExpandednavLevel3) {
    //  if (isExpanded === "false" && !anchor.classList.contains("active")) {
    //     anchor.setAttribute("aria-expanded", "false");
    //   } else {
    //     anchor.setAttribute("aria-expanded", "true");
    //   }
    // }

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
            document
              .querySelectorAll(".navLevel3>li>a.active")
              .forEach(function (element) {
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
            document.body.classList.remove('noScroll');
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
          document.body.classList.remove('noScroll');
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
    let navLevel3LinkSibiling = item.nextElementSibling;

    if (!navLevel3LinkSibiling || !navLevel3LinkSibiling.classList.contains("navLevel4")) {
        item.removeAttribute("aria-expanded");
    }

    item.addEventListener("click", (event) => {
      if (!event.currentTarget.classList.contains("active2")) {
        handleActivation(item);
        setTimeout(function () {
          event.target.classList.add("active2");
        }, 10);
        item.setAttribute("aria-expanded", "true")
      }else {
        item.setAttribute("aria-expanded", "false");
      }
    });

    // item.addEventListener("focus", (event) => {
    //   handleActivation(item);
    // });

    item.addEventListener("keydown", (event) => {
      if (event.keyCode === 13) {
        if (item.classList.contains("active")) {
          handleDeactivation(item);
          item.classList.remove("active");
          item.setAttribute("aria-expanded", "false")

        } else {
          handleActivation(item);
          item.classList.add("active");
          item.setAttribute("aria-expanded", "true")

        }
      }
    });

  });

  function handleActivation(item) {
    let parentLi = item.closest("li");
    let navLevel4 = parentLi.querySelector(".navLevel4");
    // let rightMenuItems = document.querySelectorAll(".rightMenu"); // Select all rightMenu items

    // on click remove level3 menu active class
    if (activenavLevel3Link) {
      document
        .querySelectorAll(".navLevel3>li>a.active")
        .forEach(function (element) {
          element.classList.remove("active", "active2");
        });
      activenavLevel3Link.classList.remove("active");
    }

    if (activenavLevel4) {
      activenavLevel4.classList.remove("show");
      document.body.classList.remove('noScroll');
    }
    // Add "active" class to the clicked item
    item.classList.add("active");
    activenavLevel3Link = item;
    activenavLevel4 = navLevel4;

    if (navLevel4) {
      document.body.classList.remove('noScroll');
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

// Deactivating 
function handleDeactivation(item) {
  const sibling = item.nextElementSibling;
  if (sibling && sibling.classList.contains("navLevel4")) {
    sibling.classList.remove("show");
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
            document.body.classList.remove('noScroll');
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
    // let activeLinks = document.querySelectorAll(
    //   ".navLevel4.show .leftMenuul .leftulLink"
    // );
    // activeLinks.forEach((menu) => {
    //   if (
    //     menu &&
    //     menu.classList.contains("active") &&
    //     !menu.nextElementSibling
    //   ) {
    //     menu.classList.remove("active");
    //   } else {    
    //     link.classList.add("active");
    //   }
    // });
  }

    leftulLinks?.forEach((leftulLink) => {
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
      setFocus(event);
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

        setFocus(event);
        event.preventDefault();
      }
    });
  });

  // function setFocus(event) {
  //   var tabsEle = event.currentTarget.closest(".cc-pad").querySelectorAll(".tab");
  //   var tabsPanelEle = event.currentTarget.closest(".cc-pad").querySelectorAll(".tab-panel");

  //   if (tabsEle) {
  //     try {
  //       tabsEle?.forEach(function (tab, tabIndex) {
  //         tab.setAttribute("tabindex", "-1");
  //         tab.setAttribute("aria-selected", "false");
  //         // tab.classList.remove("neha");
  //         tabsPanelEle[tabIndex].classList.remove("show");
  //       });
  //     } catch (e) {
  //       console.log(e);
  //     }
  //   }

  //   var activeLi;// Get the closest parent li
  //   if(tabsEle[index].closest("li")){
  //     activeLi = tabsEle[index].closest("li"); 
  //   }
  //    // Get the closest parent li

  //   // Remove 'show' and 'active' classes from all tabs-list li
  //   tabsEle?.forEach(function (tab) {
  //     try {
  //       tab.closest("li").classList.remove("show", "active");
  //     } catch (e) {
  //       console.log(e);
  //     }
  //   });

  //   // Add 'show' and 'active' classes to the clicked tab's parent li
  //   activeLi.classList.add("show", "active");
  //   tabsEle[index].setAttribute("tabindex", "0");
  //   tabsEle[index].setAttribute("aria-selected", "true");
  //   // tabs[index].classList.add("neha");
  //   tabsEle[index].focus();

  //   tabsEle[index].parentNode.classList.add("show");
  //   tabsPanelEle[index].classList.add("show");
  // }


  // New set function

  function setFocus(event) {
  try {
    if (!event || !event.currentTarget) {
      console.error("setFocus: Invalid event or currentTarget");
      return;
    }

    const parent = event.currentTarget.closest(".cc-pad");
    if (!parent) {
      console.error("setFocus: '.cc-pad' container not found");
      return;
    }

    const tabsEle = parent.querySelectorAll(".tab");
    const tabsPanelEle = parent.querySelectorAll(".tab-panel");

    if (!tabsEle.length || !tabsPanelEle.length) {
      console.error("setFocus: Tabs or tab panels not found");
      return;
    }

    // Find the index of the clicked tab
    const index = Array.from(tabsEle).indexOf(event.currentTarget);
    if (index === -1) {
      console.error("setFocus: Clicked tab not found in tab list");
      return;
    }

    // Reset all tabs and panels
    tabsEle.forEach((tab, tabIndex) => {
      try {
        tab.setAttribute("tabindex", "-1");
        tab.setAttribute("aria-selected", "false");
        if (tabsPanelEle[tabIndex]) {
          tabsPanelEle[tabIndex].classList.remove("show");
        }
        tab.closest("li")?.classList.remove("show", "active");
      } catch (err) {
        console.error(`Error resetting tab ${tabIndex}:`, err);
      }
    });

    // Activate the clicked tab and corresponding panel
    const activeTab = tabsEle[index];
    const activePanel = tabsPanelEle[index];

    const activeLi = activeTab.closest("li");
    if (activeLi) {
      activeLi.classList.add("show", "active");
    } else {
      console.warn("setFocus: No <li> parent found for active tab");
    }

    activeTab.setAttribute("tabindex", "0");
    activeTab.setAttribute("aria-selected", "true");
    activeTab.focus();

    activeTab.parentNode?.classList.add("show");
    activePanel?.classList.add("show");
  } catch (error) {
    console.error("setFocus: Unexpected error:", error);
  }
}
}


function headerMobile() {
  // var mainDDList = document.querySelector(".mainDDList");
  // var langList = document.querySelector(".langList");
  // var accessList = document.querySelector(".accessList");
  // ----------------on click humberger open megamenu list---------------------------------
  // let btnHamberger = document.querySelector(".menu-toggle");
  // let menuListWrapp = document.querySelector(".menuListwrapp");
  // btnHamberger.addEventListener("click", function () {
  //   btnHamberger.classList.toggle("open");
  //   menuListWrapp.classList.toggle("expanded");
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

  //------------------ login close----------------------------------------------------

  // var closeloginBtn = document.querySelector(".closelogin");
  // var loginDropdown = document.querySelector(".mobile-login");

  // if (closeloginBtn) {
  //   closeloginBtn.addEventListener("click", function () {
  //     loginDropdown.classList.remove("show");
  //     closeOverlay();
  //   });
  // }


  function headerLineHeight() {
    let menuLevel2 = document.querySelector(".menuLevel2.show");
    let menuLevel3 = menuLevel2.querySelector(".menuLevel3.show");
    let parentWrap = document.querySelector(".menuListwrapp.expanded");
    if (menuLevel2.children && menuLevel3.children) {
      let menuLevel2height = 0;
      Array.from(menuLevel2.children).forEach((child) => {
        menuLevel2height += child.clientHeight;
      });
      let menuLevel3height = 0;
      Array.from(menuLevel3.children).forEach((child) => {
        menuLevel3height += child.clientHeight;
      });
      let parentHeight = parentWrap.clientHeight;
      let height = Math.max(parentHeight, menuLevel2height, menuLevel3height);
      menuLevel3.style.height = height + 10 + "px";
    }
  }

  document
    .querySelector(".menu-toggle")
    .addEventListener("click", () => {
      setTimeout(() => {
        headerLineHeight();
      }, 100);
    });

  document.querySelectorAll(".menuListwrapp .menuLevel2 > li").forEach((li) => {
    li.addEventListener("click", () => {
      setTimeout(() => {
        headerLineHeight();
      }, 100);
    });
  });

  // document.addEventListener("DOMContentLoaded", () => {
  //   let windowHeight = window.innerHeight;

  //   let headerHeight = 102;
  //   // let fixedHeaderHeight = document.querySelector(
  //   //   ".header-mobile .navMain"
  //   // ).offsetHeight;
  //   // let navMainHeight = document.querySelector(
  //   //   ".header-mobile .navtopbar"
  //   // ).offsetHeight;

  //   // Set height for all .menuLevel3 inside .menuLevel2

  //   document.querySelectorAll(".menuLevel2").forEach((menuLevel2) => {
  //     let height = menuLevel2.clientHeight;

  //     let finalHeight = height < windowHeight ? windowHeight : height;

  //     menuLevel2.querySelectorAll(".menuLevel3").forEach((menuLevel3) => {
  //       menuLevel3.style.height = finalHeight - headerHeight + "px";
  //     });
  //   });

  //   // Set height for all .submenu inside .header-mobile
  //   // document
  //   //   .querySelectorAll(".header-mobile .submenu .menuLevel2")
  //   //   .forEach((submenu) => {
  //   //     submenu.style.height =
  //   //       windowHeight - fixedHeaderHeight - navMainHeight - 150 + "px";
  //   //   });
  //   // document.querySelectorAll(".header-mobile .submenu").forEach(submenu => {
  //   //   submenu.style.height = (windowHeight - headerHeight) + "px";
  //   // })
  // });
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
var langListPresent = document.querySelector(".langList") !== null;

//changes made for header

let btnHamberger = document.querySelector(".menu-toggle");
let menuListWrapp = document.querySelector(".menuListwrapp");
var closeloginBtn = document.querySelector(".closelogin");
var loginDropdown = document.querySelector(".mobile-login");

try {
  btnHamberger.addEventListener("click", function () {
    btnHamberger.classList.toggle("open");
    menuListWrapp.classList.toggle("expanded");
  });
} catch (error) {
  void error
}

if (closeloginBtn) {
  closeloginBtn.addEventListener("click", function () {
    loginDropdown.classList.remove("show");
    closeOverlay();
  });

}

// End of the Changes

//-------------- toggle on click & enter key event for first menu list dropdown-------------------
if (window.innerWidth > 991) {
  document.querySelectorAll(".selectLink").forEach((selectLink, index) => {

    let openlinkList = document.querySelectorAll(".openlinkList");
    if (!langListPresent && selectLink.classList.contains("selectedLang")) {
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

          // update aria-expanded based on active state on enter key
          if (selectLink.classList.contains("active")) {
          selectLink.setAttribute("aria-expanded", "true");
          } else {
          selectLink.setAttribute("aria-expanded", "false");
          }
          overlay.forEach(function (element, index) {
            element.classList.toggle("show");
          });
        }
      }
    });
  });
}

// Aria Expanded code for about us and langauge
document.querySelectorAll(".selectLink").forEach((selectLink)=>{
  selectLink.setAttribute("aria-expanded","false")
  function updateAria(){
    if (selectLink.classList.contains("active")) {
      selectLink.setAttribute("aria-expanded", "true");
    } else {
      selectLink.setAttribute("aria-expanded", "false");
    }
  }

  selectLink.addEventListener('click',function(){
    if(window.innerWidth > 991 || window.innerWidth < 768){
    updateAria();
  }
  })
})

function isMobile() {
  return window.innerWidth <= 991;
}

// window.addEventListener("resize", function () {
//   if (isMobile()) {
//     document.addEventListener("focusout", (event) => {
//       if (
//         !event.relatedTarget ||
//         !event.relatedTarget.closest(".openlinkList")
//       ) {
//         openlinkList.forEach((openlink) => {
//           if (openlink.classList.contains("show")) {
//             openlink.classList.remove("show");
//             closeOverlay();
//           }
//         });
//       }
//     });
//   }
// });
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
      element
        .closest(".nav-list")
        ?.querySelector(".openlinkList")
        ?.classList.remove("show");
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
const desktopToggle = document?.getElementById("desktopToggle");
const desktopChanger = desktopToggle?.querySelectorAll(".changer");

// Mobile Toggle
const mobileToggle = document.getElementById("mobileToggle");
const mobileChanger = mobileToggle?.querySelectorAll(".changer");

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
  desktopChanger?.forEach(function (element) {
    element.classList.toggle("change", isDarkMode);
  });
  // mobileChanger.classList.toggle("change", isDarkMode);
  mobileChanger?.forEach(function (element) {
    element.classList.toggle("change", isDarkMode);
  });
  body.classList.toggle("darkscreen", isDarkMode);
  body.classList.toggle("normalscreen", !isDarkMode);
  toggleImageVisibility();
};


const toggleDarkMode = () => {
  body.classList.add("switch-mode");
  setTimeout(() => {
    body.classList.remove("switch-mode");
  }, 500);
  const isDarkMode = !loadDarkModePreference();
  setDarkModePreference(isDarkMode);
  applyDarkModePreference();
};

desktopToggle?.addEventListener("click", toggleDarkMode);

// Desktop Toggle Click Event
// Desktop Toggle Enter key press
try {
  desktopToggle?.addEventListener("keydown", (event) => {
    const keycode = event.key || event.keyCode || event.which;
    if (keycode === "Enter" || keycode === 13) {
      toggleDarkMode();
    }
  });
} catch (error) {
  console.log(error);
}


// Mobile Toggle Click Event
mobileToggle?.addEventListener("click", toggleDarkMode);
// Mobile Toggle Enter key press
try {
  mobileToggle?.addEventListener("keydown", (event) => {
    const keycode = event.key || event.keyCode || event.which;
    if (keycode === "Enter" || keycode === 13) {
      toggleDarkMode();
    }
  });
} catch (error) {
  void error
}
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

    var selLang = this.getAttribute("title");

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

//----------- Accessibility close on notification ---------------------------------------

let notificationElement = document.querySelector(
  ".desktop-header .notificationwrapp .notification"
);
let accesibilityElement = document.querySelector(
  "#tpawContainer .accessiblity-popup"
);

if (notificationElement) {
  notificationElement.addEventListener("click", function () {
    if (
      accesibilityElement &&
      accesibilityElement.classList.contains("active")
    ) {
      accesibilityElement.classList.remove("active");
    }
  });
}


