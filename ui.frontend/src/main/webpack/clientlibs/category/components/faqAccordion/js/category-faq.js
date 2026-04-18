var heightHeader = parseInt(
  window?.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop
);

var loadMoreButton = document.querySelector(".loadmore");
var accordWrap = document.querySelectorAll(
  ".faq-accordion .accordion .cmp-accordion__item"
);
if (loadMoreButton) {
  var buttonText = loadMoreButton.querySelector(
    ".loadmore .cmp-button-cta__text"
  );
}
var accordWrap = document.querySelectorAll(
  ".faq-accordion .accordion .cmp-accordion__item"
);
var buttonText = loadMoreButton?.querySelector(
  ".loadmore .cmp-button-cta__text"
);
var initialDisplayCount = 6;
for (var i = initialDisplayCount; i < accordWrap.length; i++) {
  accordWrap[i].style.display = "none";
}
var isAllAccordionsDisplayed = false;

loadMoreButton?.addEventListener("click", function (event) {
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
  }
});
