import { hideModal, showModal,showModalNew } from "./basic-modal";

export function audioModalRender(audioFiles) {
  try {
    var audioModal = document.querySelector('.audiopopup');
    // var backdrop = document.querySelector('.black-backdrop');
    var closeAudio = document.querySelector('.close-audio');

    if (audioModal) {
      audioModal.addEventListener('click', function (event) {
        if (event.target.closest('.audio-popup-wrap')) {
          return;
        } else {
          hideModal(audioModal);
          audioModal.querySelector('audio').pause();
        }
      });
    }

    if (closeAudio) {
      closeAudio.addEventListener('click', function () {
        hideModal(audioModal);
        audioModal.querySelector('audio').pause();
      });
      
    }

    if (audioFiles.length > 0) {
      audioFiles.forEach(function (audio) {
        audio.addEventListener('click', function (event) {
          event.preventDefault();

          var href = event.target.getAttribute('href');
          audioModal.querySelector('#audio-src').setAttribute('src', href);
          audioModal.querySelector('#audio-src').setAttribute('type', 'audio/mp3');
          audioModal.querySelector('audio').load();
          showModal(audioModal);
        });
      });
    }
  } catch (error) {

  }

}

export function videoModalRender(videoFiles) {
  var videoModal = document.querySelector('.video-popup-with-controls')
  var popupBox = document.querySelector('.popupBox')
  // var backdrop = document.querySelector('.black-backdrop')
  var closeVideo = document.querySelector('.close-video')
  if (videoModal) {
    videoModal.addEventListener('click', function (event) {
      if (event.target.closest('.video-popup-wrap')) {
        return
      } else {
        hideModal(videoModal)
        videoModal.querySelector('video').pause()
      }
    })
  }
  if (closeVideo) {
    closeVideo.addEventListener('click', function (e) {
      hideModal(videoModal)
      videoModal.querySelector('video').pause()
    })
  }
  if (videoFiles.length > 0) {
    videoFiles.forEach(function (video) {
      video.addEventListener('click', function (event) {
        var popupCheck = event.currentTarget.getAttribute('data-popupBox')
        var popupCheckForYoutube = event.currentTarget.getAttribute('data-popupBoxYt')
        if (popupCheck=="true") {
          event.preventDefault();
          var href = event.currentTarget.getAttribute('href')
          if (href && href.includes('https://s7ap1.scene7.com/s7viewers')) {
            videoModal.querySelector('#iframe-src').setAttribute('src', href)
            videoModal.classList.add('iframe-mode')
            setTimeout(function() {
              showModalNew(videoModal) 
            }, 500)
          } else {
            videoModal.classList.remove('iframe-mode');
            videoModal.querySelector("video").style.display = "block";
            videoModal.querySelector('#iframe-src').setAttribute('src', '')
            videoModal.querySelector('#video-src').setAttribute('src', href)
            videoModal.querySelector('#video-src').setAttribute('type', 'video/mp4')
            videoModal.querySelector('video').load();
        
            showModalNew(videoModal)
          }
        }


        if (popupCheckForYoutube=="true") {
          event.preventDefault();
          var href = event.currentTarget.getAttribute('href')
          if (href && href.includes('https://s7ap1.scene7.com/s7viewers')) {
            videoModal.querySelector('#iframe-src').setAttribute('src', href)
            videoModal.classList.add('iframe-mode')
            setTimeout(function() {
              showModalNew(videoModal) 
            }, 500)
          } else {
            videoModal.classList.add('iframe-mode')
            videoModal.querySelector('#iframe-src').setAttribute('src', href)
            videoModal.querySelector("video").style.display = "none";
            // videoModal.querySelector('iframe').load();
        
            showModalNew(videoModal)
          }
        }
        // event.preventDefault()
        // var href = event.target.getAttribute('href')
        // if (href && href.includes('https://s7ap1.scene7.com/s7viewers')) {
        //   videoModal.querySelector('#iframe-src').setAttribute('src', href)
        //   videoModal.classList.add('iframe-mode')
        //   setTimeout(function() {
        //     showModal(videoModal)
        //   }, 500)
        // } else {
        //   videoModal.classList.remove('iframe-mode')
        //   videoModal.querySelector('#iframe-src').setAttribute('src', '')
        //   videoModal.querySelector('#video-src').setAttribute('src', href)
        //   videoModal.querySelector('#video-src').setAttribute('type', 'video/mp4')
        //   videoModal.querySelector('video').load();
        //   pop
        //   showModal(videoModal)
        // }
      })
    })
  }
}