export let headerOffset;
document.addEventListener("DOMContentLoaded", function () {
    headerOffset = parseInt(
        window.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop
    );
})