import { getCategoryWiseData } from "./biz";
import { compareCards } from "./datalayer";
import { passDatalayerValue, regex } from "../../../../adobeDatalayer/js/pageParams";

// hide all contents except the first div
var tabContentDivs = document.querySelectorAll(".tabContent > div");
for (var i = 1; i < tabContentDivs.length; i++) {
  tabContentDivs[i].style.display = "none";
}

// hide the previous button
const prevSelector = document.querySelector(".unique-tabsWrapper .previous");
const nextSelector = document.querySelector(".unique-tabsWrapper .next");

if (prevSelector) {
  prevSelector.classList.add("disabled");
}


// add click event listeners to tabs
var tabs = document.querySelectorAll(".unique-tabs li");
tabs?.forEach(function (tab) {
  tab.addEventListener("click", function () {
    // show/hide next and previous buttons
    if (tab === tabs[tabs.length - 1]) {
      nextSelector.classList.add("disabled");
    } else {
      nextSelector.classList.remove("disabled");
    }

    if (tab === tabs[0]) {
      prevSelector.classList.add("disabled");
    } else {
      prevSelector.classList.remove("disabled");
    }

    var corresponding = tab.getAttribute("data-id");

    // hide all content divs
    tabContentDivs.forEach(function (div) {
      div.style.display = "none";
    });

    // show content of corresponding tab
    document.querySelector("div." + corresponding).style.display = "block";
    // remove active class from currently not active tabs
    tabs.forEach(function (t) {
      t.classList.remove("active");
    });

    // add active class to clicked tab
    tab.classList.add("active");
    getCategoryWiseData();
    try {
      var btnCompare = document.querySelectorAll(".ourcardSuits-sec .btn_wrap a");
      btnCompare.forEach(function (e) {
        e.addEventListener("click", function () {
          compareCards(e)
        })
      });
    } catch (error) {

    }

    try {
          //for by default card
          let byDefaultBtn = document.querySelectorAll(".ourcardSuits-sec .btn-wrap a");
          byDefaultBtn?.forEach(function (link) {
              link?.addEventListener("click", function () {
                  let linkPosition = link.closest('.uniqueCardsSection').querySelector('.section-head').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                  let linkSubPosition = link.closest('.uniquecards-wrapper').querySelector('li.active').getAttribute("data-labeltext").trim().replace(regex, '').toLowerCase();
                  let linkType = link.getAttribute('href') ? 'link' : 'button';
                  let linkName = link.getAttribute("data-labeltext").trim().replace(regex, '').replace(/opensinanewtab/i, '').toLowerCase();
                  let icidValue = "website_organic_comparecards_" + linkPosition + "-" + linkSubPosition + ":" + linkType + ":" + linkName;
                  let datalayerParams = {
                      "link": link ? link : '',
                      "linkPosition": linkPosition ? ("website_organic_comparecards_" + linkPosition) : '',
                      "linkName": linkName ? linkName : '',
                      "linkType": linkType ? linkType : ''
                  };
                  passDatalayerValue(datalayerParams, icidValue);
              })
          });
    } catch (error) {
      
    }
    document.querySelector('.primaryOption').innerText = "Select Category";
    document.querySelectorAll('.unique-filterlist .btn-wrap .btn')?.forEach(function (each) {
        each.classList.add('disabled');
    });
  });
});

// add click event listener to '.next' button
nextSelector?.addEventListener("click", function (e) {
  var uniqueTabs = document.querySelectorAll(".unique-tabs li");
  var activeTab = document.querySelector(".unique-tabs li.active");
  var tabs = Array.from(uniqueTabs);
  var activeTabIndex = tabs.indexOf(activeTab);

  if (activeTabIndex < tabs.length - 1) {
    tabs[activeTabIndex + 1].click();
    tabs[activeTabIndex + 1].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }
});

// add click event listener to '.previous' button
prevSelector?.addEventListener("click", function (e) {
  e.preventDefault();
  var uniqueTabs = document.querySelectorAll(".unique-tabs li");
  var activeTab = document.querySelector(".unique-tabs li.active");
  var tabs = Array.from(uniqueTabs);
  var activeTabIndex = tabs.indexOf(activeTab);

  if (activeTabIndex > 0) {
    tabs[activeTabIndex - 1].click();
    tabs[activeTabIndex - 1].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }
});

// Attach keydown event listener to the next and prev buttons
var nextButton = document.querySelector(".swiper-button-next");
var prevButton = document.querySelector(".swiper-button-prev");

document.addEventListener("DOMContentLoaded", function () {
  // uniqueSlider();
  // toggleImageVisibility();
});


nextButton?.addEventListener("keydown", handleKeyPress);
prevButton?.addEventListener("keydown", handleKeyPress);

// Function to handle keypress
function handleKeyPress(event) {
  if (event.key === "Enter") {
    var nextButton = document.querySelector(".swiper-button-next");
    var prevButton = document.querySelector(".swiper-button-prev");
    var isNextButtonFocused = document.activeElement === nextButton;
    var isPrevButtonFocused = document.activeElement === prevButton;

    if (isNextButtonFocused) {
      // Trigger click event on next button
      nextButton.click();
    } else if (isPrevButtonFocused) {
      // Trigger click event on prev button
      prevButton.click();
    }
  }
}

document.querySelector(".filter-trigger")?.addEventListener("click", function () {
  this.classList.toggle("active");

  let scrollPosition = this.getBoundingClientRect().top + window.scrollY - 150;
  window.scrollTo({
    top: scrollPosition,
    behavior: 'smooth'
  });

  if (this.classList.contains("active")) {
    this.querySelector(".icon").classList.remove("icon-filter2");
    this.querySelector(".icon").classList.add("icon-close");
    this.querySelector(".cmp-button__text").textContent = "Close";
  } else {
    this.querySelector(".icon").classList.remove("icon-close");
    this.querySelector(".icon").classList.add("icon-filter2");
    this.querySelector(".cmp-button__text").textContent = "Filter";
  }
});

window.addEventListener("click", (event) => {
  document.querySelectorAll(".filter-container").forEach((optionMenu) => {
    if (!optionMenu.contains(event.target)) {
      document.querySelector(".filter-trigger")?.classList.remove("active");
      optionMenu.querySelector(".icon")?.classList.remove("icon-close");
      optionMenu.querySelector(".icon")?.classList.add("icon-filter2");
      if(document.querySelector(".filter-trigger")){
      document.querySelector(".filter-trigger").querySelector(".cmp-button__text").textContent = "Filter";
      }
    }
  });
});

var tabs = document.querySelectorAll('.unique-tabs li[role="tab"]');
var currentIndex = 0;

function setActiveTab(index) {
  tabs[currentIndex].classList.remove("active");
  tabs[index].classList.add("active");
  tabs[index].focus();
  currentIndex = index;
}

tabs?.forEach(function (tab, tabIndex) {
  tab.setAttribute("tabindex", tabIndex === 0 ? 0 : -1); // Set initial tabindex

  try {
    tab.addEventListener("click", function (event) {
      tabs.forEach(function (t, i) {
        t.setAttribute("tabindex", i === tabIndex ? 0 : -1); // Update tabindex for all tabs
      });
      event.preventDefault();
      tab.focus();
      this.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
      // index = tabIndex;
    });
  } catch (e) { console.log(e) }

  try {
    tab?.addEventListener("keydown", function (event) {
      var left_arrow = 37;
      var up_arrow = 38;
      var right_arrow = 39;
      var down_arrow = 40;
      var k = event.which || event.keyCode;
      var index = tabIndex;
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
  } catch (error) {
    console.log(error)
  }

});
