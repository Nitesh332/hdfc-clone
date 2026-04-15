document.addEventListener("DOMContentLoaded", function () {

    try {
        const teaser = document.querySelectorAll(".docsNeededContainer");
    
        teaser.forEach((teaserEle) => {
            let cardsEle = teaserEle.querySelectorAll(".tab-content_wrap .extendedteaser");
            if (cardsEle && cardsEle.length <= 2) {
                if (window.innerWidth > 768) {
                    teaserEle.querySelector(".tab-content_wrap >.cmp-container").style.justifyContent = "center";
                    teaserEle.querySelector(".tab-content_wrap >.cmp-container").style.gap = "1.5rem";
                }
    
            }
    
        })

        function isAnyEdgeBrowser() {
            const ua = navigator.userAgent;
            return /Edge\/\d+/.test(ua) || /Edg\/\d+/.test(ua);
          }
          // usage
          if (isAnyEdgeBrowser()) {
            var elementCnt = document.querySelectorAll(".docsNeeded-sec.type-3.container>.cmp-container .container.tab-content_wrap>.cmp-container");

            if (elementCnt) {
                if (screen.width <= 1366) {
                    elementCnt.forEach((ele) => {
                        ele.style.gap = "0 4.35rem";
                    })
                }
                if (screen.width <= 1093) {
                    elementCnt.forEach((ele) => {
                        ele.style.gap = "0 16px";
                    })
                }
            }
  
          }
        
    } catch (error) {
        console.log(error)
    }
})