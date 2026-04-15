import { checkAllSelectedCardForCompare, registerCompareCardCheckBoxEvent, registerPopupEvent } from "../../compare-product-common/js/biz";
import { getFilterdDataByPrimaryAndSecondaryCategory } from "./api";
import { renderUniqueCards, renderUniqueFilterCards } from "./render";
import { filterDatalayer, compareCards } from "./datalayer";
import { initializeSwiper } from "../../../../common/components/swiper/js/swiper-init";
const cardsWithoutTabs = document.querySelector(".cards-without-tabs");
var cloneContainer;
document.addEventListener("DOMContentLoaded", function () {
    if (cardsWithoutTabs) {
        cloneContainer = cardsWithoutTabs.innerHTML;
        // initialize lozad
        cardsWithoutTabs.querySelectorAll("img").forEach(img => {
            img.addEventListener("load", function () {
                cloneContainer = cardsWithoutTabs.innerHTML;
            });
        });
    }
})
var tabDivs = document.querySelectorAll(".tabContent > div");
for (var i = 1; i < tabDivs.length; i++) {
    tabDivs[i].style.display = "none";
}
export function reinitializeSwiper() {
    requestAnimationFrame(() => {
        const swiperContainers = document.querySelectorAll('.uniquecards-wrapper .swiper-container');
        swiperContainers.forEach(container => {
            container.querySelector(".swiper-button-next").style.display = "flex";
            container.querySelector(".swiper-button-prev").style.display = "flex";
            if (container.swiper) {
                container.swiper.destroy(true, true);
            }
            initializeSwiper(container);
        });


    });
}
//reset the cards to initial state
function resetCardsToInitial() {
    cardsWithoutTabs.innerHTML = cloneContainer;
    reinitializeSwiper();
}

// Get all checked checkbox values
function getCheckedValues() {
    return Array.from(document.querySelectorAll(".unique-filterlist input[type='checkbox']:checked"))
        .map(cb => cb.value);
}

// Reset tabs to default state
function resetTabs() {
    const tabs = document.querySelectorAll('.unique-tabs li');
    tabs.forEach(tab => {
        tab.classList.remove('active');
        document.querySelector('.' + tab.getAttribute('data-id')).style.display = "none";
    });

    const firstTab = tabs[0];
    if (firstTab) {
        firstTab.classList.add('active');
        firstTab.scrollIntoView({ behavior: "smooth", block: "nearest" });
        document.querySelector('.' + firstTab.getAttribute('data-id')).style.display = "block";
    }

    document.querySelector('.primaryOption').innerText = "Select Category";
}

// Disable all filter buttons
// function disableFilterButtons() {
//     document.querySelectorAll('.unique-filterlist .btn-wrap .btn')
//         .forEach(btn => btn.classList.add('disabled'));
// }

// Update cards with given filter data
function updateCards(primaryOption) {
    getFilterdDataByPrimaryAndSecondaryCategory(primaryOption)
        .then(data => {
            renderUniqueFilterCards(data);
            requestAnimationFrame(reinitializeSwiper);
        })
        .catch(console.log);
}

// Hide tabs wrapper
function hideTabsWrapper(e) {
    if (document.querySelector(".unique-tabsWrapper")) {
        try {
            e.currentTarget.closest(".uniqueCardsSection").querySelector(".unique-tabsWrapper").style.display = "none";
        } catch (error) {
            console.log(error);
        }
    }

}

// Show tabs wrapper
function showTabsWrapper(e) {
    if (document.querySelector(".unique-tabsWrapper")) {
        try {
            e.currentTarget.closest(".uniqueCardsSection").querySelector(".unique-tabsWrapper").style.display = "flex";
        } catch (error) {
            console.log(error);
        }
    }
}


const filterCheckboxes = document.querySelectorAll(".unique-filterlist input[type='checkbox']");

filterCheckboxes?.forEach(checkbox => {
    checkbox.addEventListener("change", function (e) {
        const primaryOption = getCheckedValues();
        const anyChecked = primaryOption.length > 0;

        if (!anyChecked) {
            if (cardsWithoutTabs) {
                resetCardsToInitial();
            } else {
                resetTabs();
                getCategoryWiseData();
                showTabsWrapper(e);
            }
            filterDatalayer(e.currentTarget);

        } else {
            updateCards(primaryOption);
            hideTabsWrapper(e);
            // closeFilter(e);
        }


    });
});

// document.querySelector('.submit-unique-filter')?.addEventListener('click', function (e) {
//     const primaryOption = getCheckedValues();
//     updateCards(primaryOption);
//     hideTabsWrapper(e);
//     closeFilter(e);
//     filterDatalayer(e.currentTarget);
// });

// document.querySelector('.clear-unique-filter')?.addEventListener('click', function (e) {
//     resetTabs();
//     filterDatalayer(e.currentTarget);
//     getCategoryWiseData();
//     disableFilterButtons();
//     closeFilter(e);
//     showTabsWrapper(e);
// });

function closeFilter(e) {
    let currentTargetEle = e.currentTarget.closest(".uniqueCardsSection");
    currentTargetEle.querySelector(".filter-trigger")?.classList.remove("active");
    currentTargetEle.querySelector(".icon")?.classList.remove("icon-close");
    currentTargetEle.querySelector(".icon")?.classList.add("icon-filter2");
    if (currentTargetEle.querySelector(".filter-trigger")) {
        currentTargetEle.querySelector(".filter-trigger").querySelector(".cmp-button__text").textContent = "Filter";
    }
}
export function getCategoryWiseData() {
    var segregatedData = []
    var categoryList = [];
    document.querySelectorAll('[data-name]')?.forEach(function (each) {
        categoryList.push(each.dataset.name);
    })
    categoryList?.forEach(function (each) {
        segregatedData[each] = dataMapping.cardDetails.filter(function (current) {
            return current.primaryCardCategory.includes(each);
        });
    });
    renderUniqueCards(segregatedData);
    reinitializeSwiper();
}

export function reRegisterEvent() {
    registerCompareCardCheckBoxEvent();
    registerPopupEvent();
    checkAllSelectedCardForCompare();
    try {
        var btnCompare = document.querySelectorAll(".ourcardSuits-sec .btn_wrap a");
        btnCompare.forEach(function (e) {
            e.addEventListener("click", function () {
                compareCards(e)
            })
        });
    } catch (error) {

    }
    document.querySelectorAll('.next-category')?.forEach(function (each) {
        each.removeEventListener('click', function () { })
    })
    document.querySelectorAll('.next-category')?.forEach(function (each) {
        each.addEventListener('click', function (e) {

            const prevSelector = document.querySelector(".unique-tabsWrapper .previous");
            const nextSelector = document.querySelector(".unique-tabsWrapper .next");

            if (prevSelector) {
                prevSelector.classList.add("disabled");
            }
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

            if (activeTabIndex > 0 && activeTabIndex == tabs.length - 1) {
                var len = tabs.length - 1;
                tabs[len - activeTabIndex].click();
                tabs[len - activeTabIndex].scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                });
            }
            // filterDatalayer(e.currentTarget);

        })
    })

}
