import { videoModalRender } from "./audioscript";
import { audioModalRender } from "./audioscript";

export function getVideoAudio() {
  try {
    let videoFiles = Array.from(document.querySelectorAll('.video-file a'));
    let audioFiles = document.querySelectorAll('.audio-file a');

    let cfVideos = document.querySelectorAll('.other-links a');
    cfVideos.forEach(function (vid) {
      let vidHref = vid.getAttribute('href');
      if (vidHref && vidHref.includes('https://s7ap1.scene7.com/s7viewers')) {
        try {
          vid.closest('.other-links').classList.add('video-file');
        } catch (error) {
          console.warn(error);
        }
        videoFiles.push(vid);
      } else if (vidHref && vidHref.includes('youtube')) {
        vid.closest('.other-links').classList.add('video-file');
      }
    });

    videoModalRender(videoFiles);
    audioModalRender(audioFiles);
  } catch (error) {
    
  }
}
