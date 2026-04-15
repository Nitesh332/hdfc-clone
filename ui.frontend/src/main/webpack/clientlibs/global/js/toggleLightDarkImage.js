// Image change on dark mode
export function toggleImageVisibility() {
    var isDarkScreen = document.body.classList.contains("darkscreen");
    var darkImages = document.querySelectorAll(".dark");
    var normalImages = document.querySelectorAll(".normal");

    if (isDarkScreen) {
        hideImages(normalImages);
        showImages(darkImages);
    } else {
        hideImages(darkImages);
        showImages(normalImages);
    }
}
function hideImages(images) {
    images.forEach(function (image) {
        image.style.display = "none";
    });
}

function showImages(images) {
    images.forEach(function (image) {
        image.style.display = "block";
    });
}