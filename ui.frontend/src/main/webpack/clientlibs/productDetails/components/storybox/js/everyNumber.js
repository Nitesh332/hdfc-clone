document.addEventListener("DOMContentLoaded", function () {
    var actionContainer = document.querySelector('.storybox-wrap .cmp-teaser__action-container');
    var storyboxTnc = document.querySelector('.storybox-tnc');

    if (actionContainer && storyboxTnc) {
        storyboxTnc.parentNode.insertBefore(actionContainer, storyboxTnc.nextSibling);
    }
});