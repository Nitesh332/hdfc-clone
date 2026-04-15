// Javascript for Stop, Play, Pause Videos in Swiper Carousel while playing video.

function swiperBrightCove() {

  const videoElement = document.querySelectorAll('.brightcove-swiper .brightcove-container video');
  var allBrightcoveSwiper = document.querySelectorAll(".brightcove-swiper .swiper-container");
  allBrightcoveSwiper.forEach(function (swiperContainer) {

    videoElement.forEach((videos) => {
      if (swiperContainer.swiper.autoplay) {

        videos.addEventListener('play', () => {
          if (swiperContainer.swiper) {
            swiperContainer.swiper.autoplay.stop(); // Stop the autoplay when the video plays
          }
        });
        videos.addEventListener('pause', () => {
          if (swiperContainer.swiper) {
            swiperContainer.swiper.autoplay.start(); // Start the autoplay when the video is paused
          }
        });
        videos.addEventListener('ended', () => {
          if (swiperContainer.swiper) {
            swiperContainer.swiper.autoplay.start(); // Resume autoplay when video ends
          }
        });
        videos.closest(".brightcove-container").querySelector(".vjs-big-play-button").addEventListener('click', () => {
          if (swiperContainer.swiper) {
            swiperContainer.swiper.autoplay.stop(); // Stop the autoplay when the video plays
          }
        });
      }
    });


    const paginationBullets = swiperContainer.querySelectorAll(".swiper-pagination .swiper-pagination-bullet");
    paginationBullets.forEach((bullet) => {
      bullet.addEventListener('click', function () {

        videoElement.forEach((videos) => {
          if (!videos.closest(".video-js ").classList.contains("vjs-picture-in-picture")) {

            videos.pause(); // Pause all videos when pagination is clicked
            // videos.currentTime = 0; // Reset video to the beginning
            videojs.getAllPlayers().forEach(function (player) {
              if (videos.id.split("_")[0] == player.id()) {
                player.load();
                // player.hasStarted(false);
              }
            });
          }
        });
        if (swiperContainer.swiper) {
          swiperContainer.swiper.autoplay.stop(); // Stop autoplay when pagination is clicked
        }
      });
    });
    // try code

    // Scroll video start
    // Add scroll event listener to check if the video is in view
    // window.addEventListener('scroll', checkVideoView);

    // function checkVideoView() {

    //   videoElement.forEach((video) => {
    //     if (!video.closest(".video-js ").classList.contains("vjs-picture-in-picture")) {

    //       if (isElementInViewport(video)) {
    //         // If the video is out of the viewport, pause it
    //         if (!video.paused && video.played.length > 0) {
    //           video.pause();
    //           // video.currentTime = 0; // Reset video to start when it's out of view
    //         }
    //       } 
    //     }
    //   });
    // }

    // // Function to check if the element is in the viewport
    // function isElementInViewport(el) {
    //   const rect = el.getBoundingClientRect();
    //   // Check if the element is in the viewport, including the case where the element is in the upper part of the screen
    //   return rect.top >= 0 && rect.bottom <= window.innerHeight;
    // }
    // Scroll video end

  });

}

document.addEventListener('DOMContentLoaded', () => {
  let brightCoveInterval = setInterval(() => {
    let vPlayers = document.querySelector(".video-js");

    if (vPlayers) {

      clearInterval(brightCoveInterval);

      swiperBrightCove();
      brightcoveGlobal();
      stopPlayer();

      let swiperContainerBrightcove = document.querySelectorAll('.brightcove-swipe-navigation');

      swiperContainerBrightcove.forEach(function (swiperElem) {
        brightCoveNavigations(swiperElem);
      });
    }
  }, 1000);
});

function brightCoveNavigations(element) {

  element.querySelectorAll(".swiper-pagination .swiper-pagination-bullet , .swiper-button-prev , .swiper-button-next")
    .forEach(function (bullet) {
      bullet.addEventListener('click', function () {

        setTimeout(() => {
          element.querySelectorAll(".brightcove-container video").forEach(function (video) {
            if (video.played.length > 0 && !video.closest(".video-js ").classList.contains("vjs-picture-in-picture")) {
              video.pause();
              // video.currentTime = 0;
              videojs.getAllPlayers().forEach(function (player) {
                if (video.id.split("_")[0] == player.id()) {
                  player.load();
                  // player.hasStarted(false);
                }
              });
            }
          });
        }, 500);

      });
    });
}

function stopPlayer() {
  videojs.getAllPlayers().forEach(function (elem) {

    elem.el().querySelector("video").addEventListener("seeking", function (event) {
      let swiperContainer = elem.el().closest(".swiper-container");
      if (swiperContainer && swiperContainer.swiper && swiperContainer.swiper.passedParams.autoplay.enabled) {
        swiperContainer.swiper.autoplay.stop();

        setTimeout(() => {
          if (event.target.paused) {
            swiperContainer.swiper.autoplay.start();
          }
        }, 500);
      }

    });

    setTimeout(() => {
      let data = ['.vjs-quality-menu-wrapper', '.vjs-playback-rate',
        '.vjs-audio-button', '.vjs-subs-caps-button', '.vjs-descriptions-button'];

      for (let i of data) {
        let filteredData = data.filter((singleData) => singleData !== i);
        removeVjsMenu(i, filteredData, elem.el());
      }
    }, 100);

    elem.el().querySelector("video").addEventListener("play", function () {

      videojs.getAllPlayers().forEach(function (player) {
        if (elem.id() != player.id() && player.played().length == 1) {
          player.pause();
        }
      });
    });

  });
}

function removeVjsMenu(mainElem, otherElem, element) {

  let isFound = setInterval(() => {
    if (element.querySelector(mainElem)) {

      clearInterval(isFound);

      element.querySelector(mainElem)?.addEventListener("mouseover", function () {
        otherElem.forEach(function (elem) {
          element.querySelector(`${elem} .vjs-menu`)?.classList.remove("vjs-lock-showing");
        });
      });
    }
  }, 500);

}

// For GLOBAL BRIGHTCOVE VIDEO SCROLL start
// function brightcoveGlobal () {

//       const brightcoveVdo = document.querySelectorAll('.brightcove-glob .brightcoveplayer video');

//       window.addEventListener('scroll', globVideoView);

//       function globVideoView() {

//         brightcoveVdo.forEach((video) => {
//               if (isElementInViewport(video)) {
//                   // If the video is in the viewport, play it
//                   if (video.paused && video.played.length > 0) {
//                       video.play();
//                   }
//               } else {
//                   // If the video is out of the viewport, pause it
//                   if (!video.paused) {
//                       video.pause();
//                       // video.currentTime = 0; // Reset video to start when it's out of view
//                   }
//               }
//           });
//       }

//       function isElementInViewport(el) {
//         const rect = el.getBoundingClientRect();
//         // Check if the element is in the viewport, including the case where the element is in the upper part of the screen
//         // return rect.top >= 0 && rect.bottom <= window.innerHeight;
//         return rect.top < window.innerHeight && rect.bottom > 0;
//     }
// }
// For GLOBAL BRIGHTCOVE VIDEO SCROLL end


function brightcoveGlobal() {

  const videoContainers = document.querySelectorAll('.brightcove-glob');

  videoContainers.forEach((container) => {
    const brightcoveVdo = container.querySelectorAll('.brightcoveplayer video');

    // Disable autoplay by removing autoplay attribute from each video
    // brightcoveVdo.forEach((video) => {
    //   video.removeAttribute('autoplay');  // Ensure autoplay is not set
    // });

    // Create a new IntersectionObserver for each container
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        const video = entry.target;

        if (!video.closest(".video-js ").classList.contains("vjs-picture-in-picture")) {

          if (entry.isIntersecting) {
            // If the video is in the viewport, play it
            // if (video.paused && video.played.length > 0) {
            //   video.play();
            // }
          } else {
            // If the video is out of the viewport, pause it
            if (!video.paused) {
              video.pause();
            }
          }
        }
      });
    }, { threshold: .7 }); // Trigger when 50% of the video is in the viewport

    // Observe each video inside the container
    brightcoveVdo.forEach((video) => {
      observer.observe(video);
    });
  });
}

// Initialize the function to handle video playback
// brightcoveGlobal();
