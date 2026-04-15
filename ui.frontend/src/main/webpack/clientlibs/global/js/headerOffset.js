export let headerOffset;
document.addEventListener("DOMContentLoaded", function () {
    try {
        headerOffset = parseInt(
            window?.getComputedStyle(document?.querySelector(".pageWrapper")).paddingTop
        );
    } catch (error) {
        console.log(error);
    }
    
})