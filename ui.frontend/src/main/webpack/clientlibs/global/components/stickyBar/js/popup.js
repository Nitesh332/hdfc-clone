let popupTrigger = document.querySelectorAll(".popup-link");
let popupClose = document.querySelectorAll(".popup-close , .close-popup-btn");
let popupOverlay = document.querySelector("#overlay-body");

//Loading first popup 
document.addEventListener("DOMContentLoaded",()=>{
  let myContainer = document.querySelector(".onLoadPopup");
  if(myContainer){
    myContainer?.classList.add("popup-show");
    popupOverlay.classList.remove("hidden");
    popupOverlay.classList.add("show");
    document.body.classList.add("noScroll");
  }
})

popupTrigger?.forEach((trigger) => {
  trigger.addEventListener("click", function (e) {
    e.preventDefault();
    let targetPopup = Array.from(e.target.closest(".cmp-button-cta") ?
      e.target.closest(".cmp-button-cta").classList : e.target.classList)
      .filter(className => className.startsWith('_'));
    targetPopup = targetPopup[0].split("_")[1];
    let myContainer = document.getElementById(targetPopup)?.closest(".popup-container");
    myContainer?.classList.add("popup-show");
    popupOverlay.classList.remove("hidden");
    popupOverlay.classList.add("show");
    document.body.classList.add("noScroll");

    let btnHref = e.target.closest(".cmp-button-cta") ? e.target.closest(".cmp-button-cta").href : e.target.href;

    if (myContainer.classList.contains("visit-link-container") && btnHref && (btnHref != ""
      || btnHref != "#" || myContainer.querySelector(".cmp-teaser__action-link").href == "#")) {
      myContainer.querySelector(".cmp-teaser__action-link").href = btnHref;
    }
  });
});

popupClose?.forEach((trigger) => {
  trigger.addEventListener("click", function () {
    if (document.querySelector(".popup-show")) {
      document.querySelector(".popup-show").classList.remove("popup-show");
      popupOverlay.classList.add("hidden");
      popupOverlay.classList.remove("show");
      document.body.classList.remove("noScroll");
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  try {
    let popupDefault = document.querySelector(".onload-popup");
    let container = document.querySelector(".visit-link-container");
    
    if(popupDefault) {
      let time = popupDefault.closest(".cmp-container").dataset.settimeout;
      setTimeout(() => {
        popupDefault.closest(".popup-container")?.classList.add("popup-show");
        popupOverlay.classList.remove("hidden");
        document.body.classList.add("noScroll");
        popupOverlay.classList.add("show");
      }, time || 1000);
    }


    // Array.from(document.querySelectorAll('a')).forEach(function (link) {
    //   const href = link.getAttribute("href");

    //   if (!href) return;

    //   try {
    //     const url = new URL(href, window.location.origin);

    //     if (url && url.hostname !== window.location.host &&
    //       !url.href.startsWith("javascript") &&
    //       !url.pathname.startsWith("#")
    //     ) {
    //       link.addEventListener("click", function (event) {
    //         try {
    //           if (container) {
  
    //             event.preventDefault();
  
    //             popupOverlay.classList.remove("hidden");
    //             popupOverlay.classList.add("show");
    //             document.body.classList.add("noScroll");
    //             container?.classList.add("popup-show");
    //             if (container.querySelector(".visit-link .cmp-teaser__action-container .cmp-teaser__action-link")) {
    //               container.querySelector(".visit-link .cmp-teaser__action-container .cmp-teaser__action-link").href
    //                 = url.href;
    //             }
    //           }
    //         } catch (error) {
    //           console.error(error);
    //         }
    //       });
    //     }
    //   } catch (error) {
    //     console.warn("Invalid URL detected:", href); // Handle bad URLs gracefully
    //   }
    // });

    
      // .filter(link => 
      //   link.getAttribute('href') && 
      //   !link.getAttribute('href')?.startsWith('/content') &&
      //   !link.classList.contains('popup-link') &&
      //   !link.getAttribute('href')?.startsWith('#') && 
      //   !link.getAttribute('href')?.startsWith('javascript') &&
      //   !link.getAttribute('href').startsWith(window.location.host) &&
      //   !link.closest(".popup-container")
      // );
     
      // .map(link => link.getAttribute('href'));

    // links.forEach(function (element) {
    //   element.addEventListener("click" , (e) => {
    //     e.preventDefault();

    //     popupOverlay.classList.remove("hidden");
    //     popupOverlay.classList.add("show");
    //     document.body.classList.add("noScroll");
    //     container?.classList.add("popup-show");
    //     if(container) {
    //       container.querySelector(".visit-link .cmp-teaser__action-container .cmp-teaser__action-link").href = e.currentTarget.href;
    //     }
    //   });
    // });

  } catch (error) {}
  
});
