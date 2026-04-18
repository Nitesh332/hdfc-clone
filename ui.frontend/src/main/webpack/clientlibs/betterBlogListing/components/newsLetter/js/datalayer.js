import { passDatalayerValue } from "../../../../adobeDatalayer/js/pageParams";
import { regex } from "../../../../global/js/global";


document.addEventListener('DOMContentLoaded', function () {

  // newsLetter Starts //
  let newsLetter = document.querySelectorAll(".bmc-newsletter-sec .subscribe-btn");
  newsLetter.forEach(function (link) {
    link.addEventListener('click', function () {
      let linkPosition = link.closest('.teaser')
        .querySelector('.cp-content_title').innerText.trim().replace(regex, '').toLowerCase();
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
  // newsLetter Ends //

});
