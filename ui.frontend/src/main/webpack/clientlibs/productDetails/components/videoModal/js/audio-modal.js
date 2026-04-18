import { hideModal, showModal } from "./basic-modal";

export function audioModalRender(audioFiles) {
  try {
    var audioModal = document.querySelector('.audio-popup');
    // var backdrop = document.querySelector('.black-backdrop');
    var closeAudio = document.querySelector('.close-audio');

    if (audioModal) {
      audioModal.addEventListener('click', function (event) {
        if (event.target.closest('.audio-popup-wrap')) {
          return;
        } else {
          hideModal(audioModal, backdrop);
          audioModal.querySelector('audio').pause();
        }
      });
    }

    if (closeAudio) {
      closeAudio.addEventListener('click', function () {
        hideModal(audioModal, backdrop);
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
          showModal(audioModal, backdrop);
        });
      });
    }
  } catch (error) {

  }

}
