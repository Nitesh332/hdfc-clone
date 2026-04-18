import { videoModalRender } from "./video-modal";
import { audioModalRender } from "./audio-modal";

export function getVideoAudio() {
  var videoFiles = Array.from(document.querySelectorAll('.video-file a'))
  var audioFiles = document.querySelectorAll('.audio-file a')

  var cfVideos = document.querySelectorAll('.other-links a')
  cfVideos.forEach(function(vid) {
    var vidHref = vid.getAttribute('href')
    if (vidHref && vidHref.includes('https://s7ap1.scene7.com/s7viewers')) {
      try {
        vid.closest('.other-links').classList.add('video-file')
      } catch (error) {
        console.warn(error)
      }
      videoFiles.push(vid)
    } else if (vidHref && vidHref.includes('youtube')) {
      vid.closest('.other-links').classList.add('video-file')
    }
  })

  videoModalRender(videoFiles)
  audioModalRender(audioFiles)
}