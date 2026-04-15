
const colorboxes = document.querySelectorAll(".colorbox");
const images = document.querySelectorAll(".image-wrap img");
//for image active

try {
    images[0].classList.add("active");
    colorboxes.forEach(function (item) {
        var onHoverBgColor = item.querySelector(".cmp-teaser").dataset.onhoverbgcolor;
        if (onHoverBgColor) {
            item.style.setProperty("--onhoverbgcolor", onHoverBgColor);
        } else {
            item.style.setProperty("--onhoverbgcolor", "#fdd775");
        }
        
    })
} catch (error) {
    console.warn("Error!!", error);
}
function updateActiveImage() {
    try {

        const viewportWidth = window.innerWidth;

        colorboxes.forEach((colorbox, index) => {
            if (viewportWidth < 992) {
                if (colorbox.parentElement.classList.contains("swiper-slide-active")) {
                    images.forEach((img, imgIndex) => {
                        if (index === imgIndex) {
                            // img.src = img.dataset.src; // Set the src attribute to data-src value
                            img.classList.add("active");
                        } else {
                            // img.src = ''; // Clear src attribute for other images
                            img.classList.remove("active");
                        }
                    });
                }
            }
        });
    } catch (error) {
        console.warn("Error!", error);

    }
}

function hoverActiveImage() {
    try {
        const viewportWidth = window.innerWidth;

        if (viewportWidth >= 992) {
            colorboxes.forEach((colorbox, index) => {
                colorbox.addEventListener("mouseover", () => {
                    images.forEach((img, imgIndex) => {
                        if (index === imgIndex) {
                            // img.src = img.dataset.src; // Set the src attribute to data-src value
                            img.classList.add("active");
                        } else {
                            // img.src = ''; // Clear src attribute for other images
                            img.classList.remove("active");
                        }
                    });
                });
            });
        }
    } catch (error) {
        console.warn("Error!!", error);
    }
}

// Update images on initial load
updateActiveImage();

// Add observer to watch for class changes in .colorbox elements
const observer = new MutationObserver(updateActiveImage);

colorboxes?.forEach((colorbox) => {
    observer.observe(colorbox, {
        attributes: true,
        attributeFilter: ["class"],
    });
});

// Add event listener to update images when colorbox is hovered over
hoverActiveImage();

// Optional: Add a swiper event listener if you're using Swiper JS to update the images when slides change
try {
setTimeout(() => {
    const swiperContainer = document.querySelector(".who-we-are-swiper .swiper-container");
    if (swiperContainer && swiperContainer.swiper) {
        swiperContainer.swiper.on('slideChangeTransitionEnd', updateActiveImage);
    }
}, 100);
} catch (error) {
    console.warn("Error!", error);
}

// Re-evaluate when the window is resized
window.addEventListener("resize", () => {
    updateActiveImage();
    hoverActiveImage();
});
// for colorbox active
try {
    var firstColorbox = document.querySelector(".colorbox:first-child"); // Selects the first child with class 'colorbox'
    var menuItems = document.querySelectorAll(".colorbox");
    if (firstColorbox) {
        firstColorbox.parentElement.classList.add("active"); // Adds 'active' class to the first child with class 'colorbox'
    }

    // Check if any .colorbox element already has 'active' class
    var anyActive = Array.from(menuItems).some(function (item) {
        return item.parentElement.classList.contains("active");
    });

    // If no .colorbox element has 'active' class, add it to the first one
    if (!anyActive && menuItems.length > 0) {
        menuItems[0].parentElement.classList.add("active");
    }
    menuItems.forEach(function (item) {
        item.addEventListener("mouseenter", function () {
            this.parentElement.classList.add("active");
            removeSiblingsClass(this.parentElement, "active");
        });

        item.addEventListener("mouseleave", function () {
            this.parentElement.classList.remove("active");
        });
    });
} catch (error) {
    console.warn("Error!", error);

}

function removeSiblingsClass(element, className) {
    var siblings = Array.from(element.parentNode.children).filter(function (
        child
    ) {
        return child !== element;
    });
    siblings.forEach(function (sibling) {
        sibling.classList.remove(className);
    });
}


