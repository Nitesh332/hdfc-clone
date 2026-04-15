import { hideModal, showModal } from "./basic-modal";


document.addEventListener("DOMContentLoaded", function () {
  try {
    let videoWrap = document.getElementById('videoPopup');
  
    videoModalRender(videoWrap);
  
    window.addEventListener("click", function (e) {
      if (e.target === document.getElementById("videoPopup")) {
        hideModal(videoWrap);
        document.getElementById("videoPlayer").src = '';
      }
    });
  } catch (error) {
    
  }
});

export function videoModalRender(videoElement) {
  let videoModal = document.querySelectorAll(".videoSlider__playIcon");
  let closeVideo = document.querySelector('.popupContent__closeBtn');
  let isModalBrightcoveEnabled = videoElement && videoElement.dataset && videoElement.dataset.brightcove === 'true';


  if (closeVideo) {
    closeVideo.addEventListener('click', function () {
      hideModal(videoElement);
      document.getElementById("videoPlayer").src = '';
    });
  }

  if (videoModal.length > 0) {
    videoModal.forEach(function (video) {
      video.addEventListener('click', function (event) {
        event.preventDefault();

        let href = video.dataset.href;
        let isBrightcoveEnabled = video.dataset.brightcove === 'true' || isModalBrightcoveEnabled;

        if(href){
          let videoSrc = isBrightcoveEnabled ? href : href + '?autoplay=1';
          document.getElementById("videoPlayer").src = videoSrc;
          showModal(videoElement);
        }

      });
    });
  }
}
