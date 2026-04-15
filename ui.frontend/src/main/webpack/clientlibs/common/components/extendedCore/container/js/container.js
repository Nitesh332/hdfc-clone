document.addEventListener("DOMContentLoaded", function () {
    try {
        var containers = document.querySelectorAll(".cmp-container");
        var isDarkMode = document.body.classList.contains('darkscreen');
        containers.forEach(function (ele) {
            var darkImage = ele.dataset.darkbackgroundimage;
            var lightImage = ele.dataset.lightbackgroundimage;
            if(lightImage || darkImage)
            {
                ele.style.backgroundSize='cover';
                ele.style.backgroundRepeat='no-repeat';
            }
            if (darkImage && isDarkMode) {
                ele.style.backgroundImage = `url(${darkImage})`;
            }
            if (lightImage && !isDarkMode) {
                ele.style.backgroundImage = `url(${lightImage})`;
            }

        })
    } catch (error) {
        console.warn("Error!!!");
        
    }
})