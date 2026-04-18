import { hideModal, showModal } from "./basic-modal"

export function videoModalRender(videoFiles) {
  var videoModal = document.querySelector('.video-popup')
  var backdrop = document.querySelector('.black-backdrop')
  var closeVideo = document.querySelector('.close-video')

  if (videoModal) {
    videoModal.addEventListener('click', function (event) {
      if (event.target.closest('.video-popup-wrap')) {
        return
      } else {
        hideModal(videoModal, backdrop)
        videoModal.querySelector('video').pause()
      }
    })
  }

  if (closeVideo) {
    closeVideo.addEventListener('click', function (e) {
      hideModal(videoModal, backdrop)
      videoModal.querySelector('video').pause()
    })
  }

  if (videoFiles.length > 0) {
    videoFiles.forEach(function (video) {
      video.addEventListener('click', function (event) {
        event.preventDefault()

        var href = event.target.getAttribute('href')

        if (href && href.includes('https://s7ap1.scene7.com/s7viewers')) {
          videoModal.querySelector('#iframe-src').setAttribute('src', href)
          videoModal.classList.add('iframe-mode')
          setTimeout(function() {
            showModal(videoModal, backdrop)
          }, 500)
        } else {
          videoModal.classList.remove('iframe-mode')
          videoModal.querySelector('#iframe-src').setAttribute('src', '')
          videoModal.querySelector('#video-src').setAttribute('src', href)
          videoModal.querySelector('#video-src').setAttribute('type', 'video/mp4')
          videoModal.querySelector('video').load();
          showModal(videoModal, backdrop)
        }
      })
    })
  }
}