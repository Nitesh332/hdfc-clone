import { getFaqData, getFaqDataCategory } from "./api";
import { dynamicFaqTemplate } from "./render";

var dynamicFaqFlag = true;
let activeToggle;

var heightHeader = parseInt(
  window?.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop
);

function loadBtn() {
  try {
    var loadMoreButton = document.querySelector(".loadmore");
    var accordWrap = document.querySelectorAll(
      ".faq-accordion .accordion .cmp-accordion__item"
    );
    if (loadMoreButton) {
      var buttonText = loadMoreButton.querySelector(
        ".loadmore .cmp-button-cta__text"
      );
    }
    var buttonText = loadMoreButton?.querySelector(
      ".loadmore .cmp-button-cta__text"
    );
    var initialDisplayCount = 6;

    for (var i = initialDisplayCount; i < accordWrap.length; i++) {
      if (!accordWrap[i].closest(".faq-accordion-sitemap")) {
        accordWrap[i].style.display = "none";
      }
      else {
        accordWrap[i].style.display = "block";
      }
    }


    var isAllAccordionsDisplayed = false;

    loadMoreButton?.removeEventListener("click", loadMoreBtnClicked);

    loadMoreButton?.addEventListener("click", loadMoreBtnClicked);

    function loadMoreBtnClicked(event) {
      try {
        event.preventDefault();

        if (!isAllAccordionsDisplayed) {
          for (var i = initialDisplayCount; i < accordWrap.length; i++) {
            accordWrap[i].style.display = "block";
          }
          buttonText.textContent = "View Less";
          isAllAccordionsDisplayed = true;
          accordWrap[initialDisplayCount - 1].focus();
        } else {
          for (var i = initialDisplayCount; i < accordWrap.length; i++) {
            accordWrap[i].style.display = "none";
          }
          buttonText.textContent = "View More";
          isAllAccordionsDisplayed = false;

          let header = document.querySelector('.desktop-header');
          let headerLevel2 = document.querySelector('.desktop-header .submenu');
          let stickyBar = document.querySelector('.sticky-bar');
          let stickyNavigation = document.querySelector('.sticky-navigation');
          let careersNavigation = document.querySelector('.careers-navigation');
          let mobileHeader = document.querySelector('.header-mobile');
          let accordionSection2 = event.target.closest(".faq-accordion");

          // Scroll to the top of the FAQ section when "View Less" is clicked
          const headerHeight = header ? header.offsetHeight : 0;
          console.log(headerHeight);
          // Get the height of the sticky bar if it exists
          const headerInnerHeight = headerLevel2 ? headerLevel2.offsetHeight : 0;
          console.log(headerInnerHeight);

          const stickyBarHeight = stickyBar ? stickyBar.offsetHeight : 0;
          console.log(stickyBarHeight);

          const mobileHeaderHeight = mobileHeader ? mobileHeader.offsetHeight : 0;
          console.log(mobileHeaderHeight);

          const stickyNavigationHeight = stickyNavigation ? stickyNavigation.offsetHeight : 0;
          console.log(stickyNavigationHeight);

          const careersNavigationHeight = careersNavigation ? careersNavigation.offsetHeight : 0;
          console.log(careersNavigationHeight);

          // let sectionTop = accordionSection2.getBoundingClientRect().top + window.pageYOffset - (headerHeight + headerInnerHeight + mobileHeaderHeight + stickyBarHeight);

          let sectionTop = accordionSection2.getBoundingClientRect().top + window.pageYOffset - (headerHeight + headerInnerHeight + mobileHeaderHeight + stickyBarHeight + stickyNavigationHeight + careersNavigationHeight);
          // Check for device resolution and scale
          if (window.innerWidth === 1366 && window.devicePixelRatio === 1.25) {

            sectionTop = accordionSection2.getBoundingClientRect().top + window.pageYOffset - (headerHeight + headerInnerHeight + mobileHeaderHeight + stickyBarHeight + stickyNavigationHeight + careersNavigationHeight) - 100;
            // Subtract 50px if the resolution is 1366x768 and scale is 125%
          }

          // const sectionTop = accordionSection2.getBoundingClientRect().top + window.pageYOffset - (headerHeight + headerInnerHeight + mobileHeaderHeight + stickyBarHeight + stickyNavigationHeight + careersNavigationHeight);
          window.scrollTo({ top: sectionTop, behavior: "smooth" });

        }
      } catch (error) {
      }
    }

  } catch (error) {
  }
}

if(!document.querySelector(".faq-accordion-more")){
  loadBtn();
} else {
  faqsAdd();

}


/////////
function faqsAdd() {
  try {
    // Select all FAQ sections
    const faqSections = document.querySelectorAll('.faq-accordion');

    faqSections.forEach((faqSection, index) => {
      const loadMoreButton = faqSection.querySelector(".loadmore");
      const accordWrap = faqSection.querySelectorAll(".cmp-accordion__item");
      const buttonText = loadMoreButton?.querySelector(".cmp-button-cta__text");
      let initialDisplayCount = 6;
      let isAllAccordionsDisplayed = false;

      accordWrap.forEach((accordian) => {
        accordian.style.display = "block";
      });

      for (let i = initialDisplayCount; i < accordWrap.length; i++) {
        accordWrap[i].style.display = "none";
      }

      loadMoreButton?.addEventListener("click", function (event) {
        event.preventDefault();
        if (!isAllAccordionsDisplayed) {
          let toDisplayCount = initialDisplayCount + 3
          for (let i = initialDisplayCount; i < toDisplayCount; i++) {
            if (accordWrap[i]) {
              accordWrap[i].style.display = "block";
            }
            initialDisplayCount = i;
            if (initialDisplayCount >= (accordWrap.length - 1)) {
              isAllAccordionsDisplayed = true;
              initialDisplayCount = 6;
              buttonText.textContent = "View Less";
            }
          }
          initialDisplayCount = toDisplayCount;
        } else {
          initialDisplayCount = 6;
          for (let i = initialDisplayCount; i < accordWrap.length; i++) {
            accordWrap[i].style.display = "none";
          }
          if (!accordWrap[0].querySelector(".cmp-accordion__button").classList.contains('active')) {
            accordWrap[0].querySelector(".cmp-accordion__button").click();
          }
          buttonText.textContent = "View More";
          isAllAccordionsDisplayed = false;

          let header = document.querySelector('.desktop-header');
          let headerLevel2 = document.querySelector('.desktop-header .submenu');
          let stickyBar = document.querySelector('.sticky-bar');
          let stickyNavigation = document.querySelector('.sticky-navigation');
          let careersNavigation = document.querySelector('.careers-navigation');
          let mobileHeader = document.querySelector('.header-mobile');
          
          
          // Scroll to the top of the FAQ section when "View Less" is clicked
          const headerHeight = header ? header.offsetHeight : 0;
          console.log(headerHeight);
          // Get the height of the sticky bar if it exists
          const headerInnerHeight = headerLevel2 ? headerLevel2.offsetHeight : 0;
          console.log(headerInnerHeight);

          const stickyBarHeight = stickyBar ? stickyBar.offsetHeight : 0;
          console.log(stickyBarHeight);

          const mobileHeaderHeight = mobileHeader ? mobileHeader.offsetHeight : 0;
          console.log(mobileHeaderHeight);

          const stickyNavigationHeight = stickyNavigation ? stickyNavigation.offsetHeight : 0;
          console.log(stickyNavigationHeight);

          const careersNavigationHeight = careersNavigation ? careersNavigation.offsetHeight : 0;
          console.log(careersNavigationHeight);

          let sectionTop = faqSection.getBoundingClientRect().top + window.pageYOffset - (headerHeight + headerInnerHeight + mobileHeaderHeight + stickyBarHeight + stickyNavigationHeight + careersNavigationHeight);

          
          // Check for device resolution and scale
          if (window.innerWidth === 1366 && window.devicePixelRatio === 1.25) {

            sectionTop = faqSection.getBoundingClientRect().top + window.pageYOffset - (headerHeight + headerInnerHeight + mobileHeaderHeight + stickyBarHeight + stickyNavigationHeight + careersNavigationHeight) - 100;
            // Subtract 50px if the resolution is 1366x768 and scale is 125%
          }

          // const sectionTop = faqSection.getBoundingClientRect().top + window.pageYOffset - (headerHeight + headerInnerHeight + mobileHeaderHeight + stickyBarHeight + stickyNavigationHeight + careersNavigationHeight);
          window.scrollTo({ top: sectionTop, behavior: "smooth" });
        }
      });
    });
  } catch (error) {
    console.error("Error in loadBtn:", error);
  }
}

/////////

document.addEventListener("DOMContentLoaded", function () {
  try {
    if (document.querySelector(".support-faq")) {

      let accordWrap = document.querySelectorAll(
        ".support-faq .accordion .cmp-accordion__item"
      );

      if (accordWrap.length <= 6) {
        document.querySelector(".support-faq .loadmore").closest(".button").style.display = "none";
      } else {
        document.querySelector(".support-faq .loadmore").closest(".button").style.display = "block";
      }

      const optionMenus = document.querySelectorAll(".faqAccordion .selector-wraplist");

      optionMenus?.forEach((e) => {
        const t = e.querySelector(".select-btn"),
          n = e.querySelectorAll(".select-option"),
          s = e.querySelector(".sBtn-text");

        t?.addEventListener("click", (b) => {
          optionMenus?.forEach((t) => {
            if (t !== e) {
              t.classList.remove("active");
            }
          });
          e.classList.toggle("active");
        });

        n?.forEach((t) => {
          t?.addEventListener("click", (b) => {
            let optionText = t.querySelector(".option-text").innerText;
            s.innerText = optionText;
            e.classList.remove("active");
          });
        });
      });

      let category = toLowerCasehyphen(document.querySelector(".support-faq .category").innerText.trim());
      let subCategory = toLowerCasehyphen(document.querySelector(".support-faq .subCategory").innerText.trim());

      categoryData(document.querySelector(".support-faq"));

      apiCall(dynamicfaqObj.rootPathParam, category, subCategory);

    }
  } catch (e) {
    console.log(e);
  }

});

async function categoryData(wrapper) {
  try {

    dataMapping.dynamicFaqCategory = {};

    updateDataMapping();

    await getFaqDataCategory(dynamicfaqObj.rootPathParam);

    categoryDataToggle(wrapper);
  } catch (error) {

  }
}

function categoryDataToggle(wrapper) {
  try {
    let mainWrapper = document.querySelector(".support-faq");

    wrapper.querySelectorAll(".category-options .select-option").forEach(function (elem) {
      elem.removeEventListener("click", categoryDataToggleClicked);
      elem.addEventListener("click", categoryDataToggleClicked);
    });

    function categoryDataToggleClicked(event) {
      wrapper.querySelector(".subCategory-options").innerHTML = "";

      for (let i in dataMapping.dynamicFaqCategory) {
        if (dataMapping.dynamicFaqCategory[i].title == event.target.innerText.trim()) {
          dataMapping.dynamicFaqCategory[i].innerData.forEach(function (data, index) {
            wrapper.querySelector(".subCategory-options").innerHTML += dynamicFaqTemplate.options(data);
            if (index == 0) {
              wrapper.querySelector(".subCategory").innerText = data.title;
            }
          });
        }
      }

      let category = toLowerCasehyphen(document.querySelector(".support-faq .category").innerText.trim());
      let subCategory = toLowerCasehyphen(document.querySelector(".support-faq .subCategory").innerText.trim());

      apiCall(dynamicfaqObj.rootPathParam, category, subCategory)
        .then(function (data) {

          if (data && data.length > 0) {
            let wrapper = mainWrapper.querySelector(".dynamicAccordion .cmp-accordion");

            let otherData = {
              titleBgColor: wrapper.querySelector(".cmp-accordion__button").dataset.titlebgcolor,
              iconColor: wrapper.querySelector(".cmp-accordion__icon").dataset.accordicon,
              iconAfter: wrapper.querySelector(".cmp-accordion__icon").dataset.iconafter,
              iconAfterExpended: wrapper.querySelector(".cmp-accordion__icon").dataset.iconafterexpended
            };
            wrapper.innerHTML = '';

            data.forEach(function (item, index) {
              wrapper.innerHTML
                += dynamicFaqTemplate.structure(item, index, wrapper, otherData);
            });
          }

          if (data.length <= 6) {
            document.querySelector(".support-faq .loadmore").closest(".button").style.display = "none";
          } else {
            document.querySelector(".support-faq .loadmore").closest(".button").style.display = "block";
          }

          loadBtn();

          document.querySelectorAll(".support-faq .options .select-option").forEach(function (option) {
            option.removeEventListener("click", optionClicked);
            option.addEventListener("click", optionClicked);
          });

          document.querySelectorAll(".support-faq .options .select-option").forEach(function (option) {
            option.removeEventListener("click", optionClicked);
            option.addEventListener("click", optionClicked);
          });

          function optionClicked(e) {
            getData(e, mainWrapper);
          }

          mainWrapper.querySelectorAll(".cmp-accordion__button").forEach((trigger) => {
            trigger.collapseTarget = document.getElementById(trigger.parentElement.nextElementSibling.id)

            trigger.collapseTarget &&
              trigger.collapseTarget.classList.contains("active") &&
              (activeToggle = trigger);

            trigger.addEventListener("click", (event) => {
              event.preventDefault();
              event.stopPropagation();
              toggle(trigger);

            });
          });

        });

      let n = document.querySelectorAll(".subCategory-options .select-option");

      n?.forEach((t) => {
        t?.addEventListener("click", (b) => {
          let optionText = t.querySelector(".option-text").innerText;
          b.target.closest(".selector-wraplist").querySelector(".sBtn-text").innerText = optionText;
        });
      });
    }
  } catch (error) {
  }
}

async function apiCall(rootPathParam, category, subCategory) {
  try {
    dataMapping.dynamicFaq = {};

    updateDataMapping();

    let data = await getFaqData(rootPathParam, category, subCategory);

    if (dynamicFaqFlag) {
      renderData(document.querySelector(".support-faq"));
      dynamicFaqFlag = false;
    }

    return data;
  } catch (error) {
  }
}

function renderData(mainWrapper) {
  try {
    document.querySelectorAll(".support-faq .options .select-option").forEach(function (option) {
      option.addEventListener("click", function (e) {
        getData(e, mainWrapper);
      });
    });

  } catch (error) {
    console.error("Error loading banner product or service data:", error);
  }
}

function toggle(trigger) {
  try {
    if (trigger.collapseTarget.classList.contains("active")) {
      close(trigger);
      activeToggle = null;
    } else {
      activeToggle &&
        activeToggle.collapseTarget &&
        close(activeToggle);

      trigger.collapseTarget && (activeToggle = trigger);

      open(trigger);
    }
  } catch (error) {
  }
}

function close(trigger) {
  try {
    trigger.collapseTarget.classList?.remove("cmp-accordion__panel--hidden")
    setHeight(trigger.collapseTarget);

    trigger.parentElement.classList.remove("active");
    trigger.classList.remove("active");
    trigger.collapseTarget.classList.remove("active");

    setTimeout(() => {
      trigger.collapseTarget.style.height = null;
    }, 0);

    let viewMoreBtn = trigger.closest('.detailed-accordion')?.querySelector('.btn-viewmore .cmp-button-cta');
    if (viewMoreBtn) {
      viewMoreBtn.setAttribute("data-aos-offset", -400);
    }
  } catch (error) {
  }
}

function open(trigger) {
  try {
    trigger.collapseTarget.classList?.remove("cmp-accordion__panel--hidden")
    trigger.classList.add("active");
    trigger.parentElement.classList.add("active");

    setTimeout(() => {
      setHeight(trigger.collapseTarget);
      trigger.collapseTarget.classList.add("active");
    }, 0);

    // Remove height when end open transition
    trigger.collapseTarget.addEventListener("transitionend", ({ target }) => {
      if (!target.classList.contains("active")) return;
      target.style.height = null;
    });
    let viewMoreBtn = trigger.closest('.detailed-accordion')?.querySelector('.btn-viewmore .cmp-button-cta');
    if (viewMoreBtn) {
      viewMoreBtn.setAttribute("data-aos-offset", 550);
    }
  } catch (error) {
  }
}

function setHeight(target) {
  target.style.height = target.scrollHeight + "px";
}

function getData(event, mainWrapper) {
  try {
    event.preventDefault();

    event.target.closest(".selector-wraplist").classList.remove("active");

    let category = mainWrapper.querySelector(".category").innerText;
    let subCategory = mainWrapper.querySelector(".subCategory").innerText;

    if (event.target.closest(".support-selector").querySelector(".category")) {
      category = event.target.innerText;
    } else {
      subCategory = event.target.innerText;
    }

    category = toLowerCasehyphen(category.trim());
    subCategory = toLowerCasehyphen(subCategory.trim());

    apiCall(dynamicfaqObj.rootPathParam, category, subCategory)
      .then(function (data) {

        if (data && data.length > 0) {
          let wrapper = mainWrapper.querySelector(".dynamicAccordion .cmp-accordion");

          let otherData = {
            titleBgColor: wrapper.querySelector(".cmp-accordion__button").dataset.titlebgcolor,
            iconColor: wrapper.querySelector(".cmp-accordion__icon").dataset.accordicon,
            iconAfter: wrapper.querySelector(".cmp-accordion__icon").dataset.iconafter,
            iconAfterExpended: wrapper.querySelector(".cmp-accordion__icon").dataset.iconafterexpended
          };
          wrapper.innerHTML = '';

          data.forEach(function (item, index) {
            wrapper.innerHTML
              += dynamicFaqTemplate.structure(item, index, wrapper, otherData);
          });
        }

        if (data.length <= 6) {
          document.querySelector(".support-faq .loadmore").closest(".button").style.display = "none";
        } else {
          document.querySelector(".support-faq .loadmore").closest(".button").style.display = "block";
        }

        loadBtn();

        document.querySelectorAll(".support-faq .options .select-option").forEach(function (option) {
          option.removeEventListener("click", getData);
        });

        document.querySelectorAll(".support-faq .options .select-option").forEach(function (option) {
          option.addEventListener("click", getData);
        });

        mainWrapper.querySelectorAll(".cmp-accordion__button").forEach((trigger) => {
          trigger.collapseTarget = document.getElementById(trigger.parentElement.nextElementSibling.id)

          trigger.collapseTarget &&
            trigger.collapseTarget.classList.contains("active") &&
            (activeToggle = trigger);

          trigger.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            toggle(trigger);

          });
        });

      });

  } catch (error) {
  }
}

var faqAccord = document.querySelectorAll(".faq-accordion .cmp-accordion");

faqAccord?.forEach((faq) => {
  var accBgColor = faq?.dataset.bgcolor;
  if (accBgColor) {
    faq.style.backgroundColor = accBgColor;
  }
});

const accordionBtn = document.querySelectorAll(".faq-accordion .cmp-accordion__header .cmp-accordion__button");

accordionBtn?.forEach(function (btn) {
  let btnIcon = btn.querySelector(".cmp-accordion__icon");
  var titlebgcolor = btn?.dataset.titlebgcolor;
  var iconcolor = btnIcon?.dataset.accordicon;
  if (iconcolor) {
    btnIcon.style.color = iconcolor;
  }
  if (btnIcon) {
    btnIcon.classList.add(btnIcon.dataset.iconafter);
  }
  if (titlebgcolor) {
    btn.style.backgroundColor = titlebgcolor;
  }
});

function toLowerCasehyphen(str) {
  return str.replaceAll(" ", "-").toLowerCase();
}