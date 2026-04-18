document.addEventListener('DOMContentLoaded', function () {
    try {
        const readMoreButtons = document.querySelectorAll('.carreers-our-employees .csr-teaser-card .cmp-teaser__action-link.read-more-btn');
        // JS Changes
        const imageVisible = document.querySelectorAll(".csr-teaser-card .cmp-teaser__description p:first-child");
        const textVisible = document.querySelectorAll(".csr-teaser-card .cmp-teaser__description .slide-card-title");
        document.querySelectorAll(".icon").forEach(function (eachEle) {
            eachEle.textContent = "";
        })
        imageVisible.forEach(function (eachEle) {
            eachEle.classList.add("image-visible");
        })
        textVisible.forEach(function (eachEle) {
            eachEle.classList.add("text-hidden");
        })
        readMoreButtons?.forEach(button => {
            button.addEventListener('click', () => {
                const teaser = button.closest('.csr-teaser-card');
                const hiddenTextElements = teaser.querySelector('.pd-loveoffer-title');
                const imageContainer = teaser.querySelector('p:first-child');
                hiddenTextElements.classList.toggle('active');
                if (imageContainer.classList.contains('image-visible')) {

                    // imageContainer.style.maxHeight = 0;
                    imageContainer.classList.remove('image-visible');
                    imageContainer.classList.add('image-hidden');
                    button.firstChild.textContent = 'Read Less';
                } else {

                    // imageContainer.style.maxHeight = imageContainer.scrollHeight + 'px';
                    imageContainer.classList.remove('image-hidden');
                    imageContainer.classList.add('image-visible');
                    button.firstChild.textContent = 'Read More';
                }
            });
        });
        document.querySelectorAll(".csr-teaser-card .cmp-teaser")?.forEach(function(element)
        {
            var iconBgColor=element.dataset.iconbgcolor;
            var iconColor=element.dataset.iconcolor;
            if(!iconColor)
            {
                iconColor="";
            }
            if(!iconBgColor)
            {
                iconBgColor="";
            }else{
                var applyOnElement = element.querySelector(".vigil-subtitle");
                var applyColor= element.querySelector(".icon")
                if (applyOnElement) {
                    applyOnElement.style.setProperty("--iconbgcolor", iconBgColor);
                }
                if (applyColor)
                {
                    applyColor.style.color=iconColor;
                }
            }
            
        })
    } catch (error) {
        console.warn("Warning!");
    }
});