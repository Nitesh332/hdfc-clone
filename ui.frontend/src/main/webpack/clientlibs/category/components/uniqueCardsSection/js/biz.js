import { checkAllSelectedCardForCompare, registerCompareCardCheckBoxEvent, registerPopupEvent } from "../../compare-product-common/js/biz";
import { getFilterdDataByPrimaryAndSecondaryCategory } from "./api";
import { renderUniqueCards, renderUniqueFilterCards } from "./render";
import { filterDatalayer } from "./datalayer";

var tabDivs = document.querySelectorAll(".tabContent > div");
for (var i = 1; i < tabDivs.length; i++) {
    tabDivs[i].style.display = "none";
}
document.querySelector('.submit-unique-filter')?.addEventListener('click', function (e) {

    var primaryOption = document.querySelector('.primaryOption').innerText;
    var SecondaryOption = document.querySelector('.secondaryOption').innerText
    var tabs = document.querySelectorAll(".unique-tabs li");
    tabs.forEach(function (tab) {
        var corresponding = tab.getAttribute("data-id");
        if (tab.innerText == primaryOption) {
            tabs.forEach(function (t) {
                t.classList.remove("active");
            });
            tabDivs.forEach(function (div) {
                div.style.display = "none";
            });
            tab.classList.add("active");
            document.querySelector("div." + corresponding).style.display = "block";
        }
        document.querySelectorAll(".filter-container").forEach((optionMenu) => {
              document.querySelector(".filter-trigger").classList.remove("active");
              optionMenu.querySelector(".icon").classList.remove("icon-close");
              optionMenu.querySelector(".icon").classList.add("icon-filter2");
              document
                .querySelector(".filter-trigger")
                .querySelector(".cmp-button__text").textContent = "Filter";
        }); 
             
    });
    getFilterdDataByPrimaryAndSecondaryCategory(primaryOption,SecondaryOption).then(function(data){
        renderUniqueFilterCards(data);  
    }).catch(function(e){
        console.log(e);
    })
    filterDatalayer(e.currentTarget);  
})

document.querySelector('.clear-unique-filter')?.addEventListener('click', function () {
    document.querySelectorAll('.unique-tabs li').forEach(function (each) {
        each.classList.remove('active')
        document.querySelector('.' + each.getAttribute('data-id')).style.display = "none";
    })
    document.querySelector('.unique-tabs li').classList.add('active');
    document.querySelector('.' + document.querySelector('.unique-tabs li').getAttribute('data-id')).style.display = "block";
    document.querySelector('.primaryOption').innerText = "Select Category";
    document.querySelector('.secondaryOption').innerText = "Select Category 1";
    getCategoryWiseData();
    document.querySelectorAll('.unique-filterlist .btn-wrap .btn')?.forEach(function (each) {
        each.classList.add('disabled');
    });
})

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
}

export function reRegisterEvent() {
    registerCompareCardCheckBoxEvent();
    registerPopupEvent();
    checkAllSelectedCardForCompare();
    document.querySelectorAll('.next-category')?.forEach(function (each) {
        each.removeEventListener('click', function () {})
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
