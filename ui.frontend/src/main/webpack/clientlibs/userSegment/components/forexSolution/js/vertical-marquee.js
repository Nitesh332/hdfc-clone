if (window.innerWidth > 768) {
    // Define a function liScroll
    function liScroll(selector, settings) {
      try {
        
        // Set default settings and merge with user-provided settings
        settings = Object.assign({
            travelocity: 0.03,
            cloneContent: true // Add a setting to determine whether to clone the content or not
        }, settings);

        // Get the strip element
        var strip = document.querySelector(selector);
        strip.classList.add("newsticker"); // Add the class "newsticker" to the strip element

        // Calculate the total height of the strip by summing up the outer heights of its child elements
        var stripHeight = 1;
        strip.querySelectorAll(".swiper-slide").forEach(function (item) {
            stripHeight = item.offsetHeight;
        });

        // Wrap the strip element with a div element having class "mask" and wrap it again with another div having class "tickercontainer"
        var mask = document.createElement("div");
        mask.className = "mask";
        var tickerContainer = document.createElement("div");
        tickerContainer.className = "tickercontainer";
        strip.parentNode.insertBefore(tickerContainer, strip);
        mask.appendChild(strip);
        tickerContainer.appendChild(mask);

        // Calculate container height
        var containerHeight = tickerContainer.offsetHeight;

        // Set the height of the strip element
        strip.style.height = stripHeight + "px";

        // Calculate total travel distance and default timing
        var totalTravel = stripHeight;
        var defTiming = totalTravel / settings.travelocity;

        // Clone the content if required
        if (settings.cloneContent) {
            var clonedContent = strip.innerHTML;
            strip.innerHTML += clonedContent;
        }

        // Define the scrollnews function
        var animationRunning = true;
        var animationPaused = false;
        var animationPausedPosition = 0; // Store the position where the animation was paused
        function scrollnews(spazio, tempo) {
            if (!animationRunning) return; // Stop scrolling if animation is paused
            var startTop = parseFloat(strip.style.top) || 0;
            function step(timestamp) {
                if (animationPaused) {
                    animationPausedPosition = startTop; // Store the current position when the animation is paused
                    return; // Pause the animation loop
                }
                var progress = timestamp - startTime;
                var distance = spazio * (progress / tempo);
                strip.style.top = (startTop - distance) % stripHeight + "px";
                if (strip.style.top === "") strip.style.top = -stripHeight + "px"; // Reset the position once it reaches the top
                requestAnimationFrame(step);
            }
            var startTime = performance.now();
            requestAnimationFrame(step);
        }

        // Call scrollnews to start the animation
        scrollnews(totalTravel, defTiming);

        // Add hover functionality
        strip.addEventListener("mouseenter", function () {
            console.log("Hovered over the strip");
            animationPaused = true; // Pause the animation
            strip.style.animationPlayState = "paused";
        });

        strip.addEventListener("mouseleave", function () {
            console.log("Left the strip");
            animationPaused = false; // Resume the animation
            var offset = strip.getBoundingClientRect();
            var residualSpace = offset.top + stripHeight;
            var residualTime = residualSpace / settings.travelocity;
            strip.style.animationPlayState = "running";
            scrollnews(residualSpace, residualTime);
        });
      } catch (error) { }

    }

    // Call liScroll on ul#ticker01 when the document is ready
    document.addEventListener("DOMContentLoaded", function () {
      try {
        liScroll(".forex-slider .swiper-wrapper", { cloneContent: true });
      } catch (error) { }
    });
}

else {
  try {
    const forexRemitSlider = new Swiper('.forex-slider .swiper-wrapper', {
        slidesPerView: 1.5,
        spaceBetween: 16,

        // If we need pagination
        pagination: {
            el: '.forex-pagination',
            clickable: true,
        },

        breakpoints: {
            320:{
                slidesPerView: 1.5,
            },
            540:{
                slidesPerView: 2,  
            }
        }
    });
  } catch (error) {
    
  }
}


