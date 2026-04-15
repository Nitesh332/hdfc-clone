var loadMoreButton = document.getElementById("loadMore");
var accordWrap = document.querySelectorAll(".management-section .teaser-box");
var buttonText = loadMoreButton?.querySelector(".cmp-button-cta__text");
var initialDisplayCount = 8;

// Initially hide all accordions beyond the initialDisplayCount
if(accordWrap){
    for (var i = initialDisplayCount; i < accordWrap.length; i++) {
        accordWrap[i].style.display = "none";
    }
}

var isAllAccordionsDisplayed = false;

loadMoreButton?.addEventListener("click", function (event) {
    event.preventDefault();

    if (!isAllAccordionsDisplayed) {
        // Show all hidden accordions
        for (var i = initialDisplayCount; i < accordWrap.length; i++) {
            accordWrap[i].style.display = "flex";
        }
        isAllAccordionsDisplayed = true;

        // Hide the loadMoreButton as all accordions are displayed
        loadMoreButton.style.display = "none";
    } else {
        // Hide accordions beyond the initialDisplayCount
        for (var i = initialDisplayCount; i < accordWrap.length; i++) {
            accordWrap[i].style.display = "none";
        }
        isAllAccordionsDisplayed = false;

        // Show the loadMoreButton again
        loadMoreButton.style.display = "flex";
    }
})