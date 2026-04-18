import { passDatalayerValue } from "../../../../adobeDatalayer/js/pageParams";
import { regex } from "../../../../global/js/global";


document.addEventListener('DOMContentLoaded', function () {

  // blogTypeWithSlider Starts //
  let blogTypeWithSlider = document.querySelectorAll(".bmc-blog .cmp-button-cta");
  blogTypeWithSlider.forEach(function (link) {
    link.addEventListener('click', function () {
      let linkPosition = link.closest('.bmc-blog')
        .querySelector('.text .section-title').innerText.trim().replace(regex, '').toLowerCase();
      let linkName = link.innerText.trim().replace(regex, '').toLowerCase();
      let linkType = link.getAttribute('href') ? 'link' : 'button';
      let icidValue = linkPosition + ":" + linkType + ":" + linkName;
      let datalayerParams = {
        "link": link ? link : '',
        "linkPosition": linkPosition ? linkPosition : '',
        "linkName": linkName ? linkName : '',
        "linkType": linkType ? linkType : '',
      };
      passDatalayerValue(datalayerParams, icidValue);
    });

  });
  // blogTypeWithSlider Ends //

});
