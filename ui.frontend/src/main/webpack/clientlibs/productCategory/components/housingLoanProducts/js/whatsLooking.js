import { addManualAnimation } from "../../../../category/components/whatsNewSwiper/js/ccWhatsNew";

document.addEventListener("DOMContentLoaded", function () {
  // var msmeLookingFor = document.getElementById("item-list-card");
  var msmeLookingFor = document.querySelector(".loan-card-wrap");
  if (msmeLookingFor) {
    if (window.innerWidth <= 768) {
      // const itemList = document.getElementById("item-list-card");
      let noHide = msmeLookingFor.closest(".noHide");
      if (!noHide){
      
        const itemList = document.querySelector(".loan-card-wrap");

        const viewAllBtn = document.getElementById("view_all_card");
        const listItems = itemList.querySelectorAll("li");
  
        // Initially hide items beyond the first 6
        for (let i = 6; i < listItems.length; i++) {
          listItems[i].style.display = "none";
        }
  
        // Show/hide items based on button click
          viewAllBtn.addEventListener("click", function () {
          for (let i = 6; i < listItems.length; i++) {
            listItems[i].style.display =
              listItems[i].style.display === "none" ? "block" : "none";
          }
          viewAllBtn.style.display = "none";
          // Update button text
          // const moreCountSpan = viewAllBtn.querySelector("span.more_count");
          // if (viewAllBtn.textContent.includes("+")) {
          //     viewAllBtn.textContent = "- LESS";
          // } else {
          //     viewAllBtn.textContent = "+ " + moreCountSpan.textContent + " MORE";
          // }
          });
        }
      }
    }
});

window.addEventListener("scroll", function () {
  try {
    addManualAnimation(
      document.querySelector(".needhelp-varient .service-right-wrap"),
      ".cmp-image__picture",
      1366,
      768
    );
    addManualAnimation(
      document.querySelector(".needhelp-varient .service-right-wrap"),
      ".cmp-image__picture-second",
      1366,
      768
    );
  } catch (error) {}
});
