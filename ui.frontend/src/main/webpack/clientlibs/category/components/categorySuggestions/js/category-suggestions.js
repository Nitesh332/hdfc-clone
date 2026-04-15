import { countCheckedCheckboxes } from "../../comparePopUp/js/biz";

var nextButton = document.querySelector(".swiper-button-next"),
    prevButton = document.querySelector(".swiper-button-prev");

function handleKeyPress(e) {
    if ("Enter" === e.key) {
        var t = document.querySelector(".swiper-button-next"),
            c = document.querySelector(".swiper-button-prev"),
            o = document.activeElement === t,
            r = document.activeElement === c;
        o ? t.click() : r && c.click()
    }
}
document.addEventListener("DOMContentLoaded", (function() {})), nextButton.addEventListener("keydown", handleKeyPress), prevButton.addEventListener("keydown", handleKeyPress);
let compareCheckboxes = document.querySelectorAll(".compareCheckbox"),
    compareCard = document.querySelector(".comparison-card")

var customCheckboxes = document.querySelectorAll(".custom-check");
customCheckboxes.forEach((function(e) {
    var t = e.querySelector(".compareCheckbox");
    e.addEventListener("keydown", (function(c) {
        "Enter" === c.key && (t.checked = !t.checked, e.setAttribute("aria-checked", t.checked), countCheckedCheckboxes())
    })), t.addEventListener("change", (function() {
        e.setAttribute("aria-checked", t.checked), countCheckedCheckboxes()
    }))
}));
document.addEventListener("DOMContentLoaded", (function() {
     document.querySelectorAll(".more-benefits").forEach((e => {
        e.addEventListener("click", (function(e) {
            this.classList.toggle("active")
        }))
    }))
}));