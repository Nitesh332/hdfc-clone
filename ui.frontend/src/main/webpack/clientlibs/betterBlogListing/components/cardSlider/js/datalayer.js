import { passDatalayerValue } from "../../../../adobeDatalayer/js/pageParams";
import { regex } from "../../../../global/js/global";


document.addEventListener('DOMContentLoaded', function () {

  // Money Choice Starts //
  let moneyChoices = document.querySelectorAll(".money-choices .btn-wrapper .cmp-button-cta");
  moneyChoices.forEach(function (link) {
    link.addEventListener('click', function () {
      let linkPosition = link.closest('.cmp-container')
        .querySelector('.section-title').innerText.trim().replace(regex, '').toLowerCase();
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
  // Money Choice Ends //

});
