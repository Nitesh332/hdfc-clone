/**
 * swperpublish-mode.js
 * Adds custom styling only in AEM Publisher mode (not Author mode)
 */
// Utility function to detect AEM Author mode
document.addEventListener('DOMContentLoaded', function () {
    function isAemAuthorMode() {
      try {
        if (authoringMode == "true") {
          return true;
        } else {
          return false;
        }
      } catch (error) {
        console.log('Error in isAemAuthorMode function:', error);
        return false;
      }
    }

    try {
      if (isAemAuthorMode()) {
        var style = document.createElement('style');

        if (document.head) {
          style.innerHTML = `
          .swiper-wrapper {
            display: flex;
            flex-wrap: wrap;
            transition: none !important;
            transform: none !important;
          }
          .swiper-container {
            overflow: hidden;
          }
          .swiper-slide {
            pointer-events: none;
            transform: none !important;
          }
          .cmp-swiper--edit .swiper-wrapper {
            display: flex;
          }
          .cardSwiper .cmp-tabs__tabpanel .swiper-wrapper {
            display: flex;
            flex-wrap: wrap;
          }
          .d-none{
          display: block !important;
          }
        `;
          document.head.appendChild(style);
        } else {
          console.log('Document head not found. Cannot append styles.');
        }
      }
    } catch (error) {
      console.log('Error in applying styles in AEM Author mode:', error);
    }
});



