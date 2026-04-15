import { getCardToCompareData, registerCompareCardCheckBoxEvent } from "../../compare-product-common/js/biz";

document.addEventListener("DOMContentLoaded", function () {
   try {
    registerCompareCardCheckBoxEvent();
    document.querySelectorAll('.next-category')?.forEach(function (each) {
        each.addEventListener('click', function () {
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

        })
    })
    dataMapping.cardDetails = {};
    dataMapping.suggestedCard = [];
    dataMapping.compareableCards = [];
    updateDataMapping();
    getCardToCompareData(uniqueCardObj.rootPathParam);
   } catch (error) {
    console.log(error);
   }
});