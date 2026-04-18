import AOS from 'aos';
import 'aos/dist/aos.css';
import { headerOffset } from '../../../../global/js/headerOffset';

document.addEventListener("DOMContentLoaded", () => {
  try {
    aosApply();

    AOS.init({
      once: true,
      delay: 0,
      offset: headerOffset,
      duration: 200,
      easing: "ease",
    });

  } catch (error) {
    console.error(error);
  }

});

export function aosApply() {
  var errorElement;
  try {
    document.querySelectorAll("[jsname='aosInit']").forEach((mainElement) => {

      errorElement = mainElement;

      let aosData = {
        aos: getValue(mainElement, "aos", "aos"),
        offset: getValue(mainElement, "aosOffset", "aos-offset"),
        duration: getValue(mainElement, "aosDuration", "aos-duration"),
        anchor: getValue(mainElement, "aosAnchor", "aos-anchor"),
        delay: getValue(mainElement, "aosDelay", "aos-delay"),
        'anchor-placement': getValue(mainElement, "aosAnchorPlacement", "aos-anchor-placement"),
      };

      // mainElement.querySelectorAll("[jsname='aosInit']")?.forEach(function (element) {

      //   element.querySelectorAll("[data-aoselements]").forEach(function (elem) {
      //     elem.remove();
      //   });

      //   element.removeAttribute("jsname");
      // });

      let delayCount = parseInt(mainElement.dataset.delaystep) || 0;

      let durationCount = parseInt(mainElement.dataset.durationstep) || 0;

      let delayInitial = delayCount;
      let durationInitial = durationCount;

      mainElement.querySelectorAll("[data-aoselements]").forEach((element, index) => {
        if (element.parentElement == mainElement) {
          let elementToApply = element.dataset.multiple == 'true' ?
            mainElement.querySelectorAll(`${element.dataset.aoselements}`) :
            mainElement.querySelector(`${element.dataset.aoselements}`);

          if (elementToApply) {

            for (let key in aosData) {

              if (aosData[key]) {

                switch (key) {
                  case 'aos':
                    setElementAttribute(elementToApply, `data-${key}`, aosData[key]);
                    break;
                  case 'delay':

                    let delayValue = parseInt(aosData[key]) + (index === 0 ? 0 : delayInitial);

                    let delayData =
                      setElementAttribute(elementToApply, `data-aos-${key}`, delayValue, delayCount, delayInitial);

                    delayInitial = delayCount + delayData - parseInt(aosData[key]);

                    break;
                  case 'duration':
                    let durationValue = parseInt(aosData[key]) + (index === 0 ? 0 : durationInitial);

                    let durationData =
                      setElementAttribute(elementToApply
                        , `data-aos-${key}`, durationValue, durationCount, durationInitial);

                    durationInitial = durationCount + durationData - parseInt(aosData[key]);

                    break;
                  case 'anchor':
                  case 'anchor-placement':
                    if (elementToApply.tagName === 'A') {
                      setElementAttribute(elementToApply, `data-aos-${key}`, aosData[key]);
                    }
                    break;
                  default:
                    setElementAttribute(elementToApply, `data-${key}`, aosData[key]);
                    break;
                }

              }

            }

          }

          element.remove();
        }
      });
    });
  } catch (error) {
    console.error({
      "Error": error,
      "MainElement": errorElement
    });
  }
}

function getValue(element, attributeName, datasetName) {
  let value = element.dataset[attributeName] || element.querySelector(`[data-${datasetName}]`)?.dataset[attributeName];
  if (element.getAttribute(`data-${datasetName}`) && element.dataset.onparent != 'true') {
    element.removeAttribute(`data-${datasetName}`);

  } else if (datasetName == 'aos-anchor' || datasetName == 'aos-anchor-placement' && element.tagName != 'A') {

    element.removeAttribute(`data-${datasetName}`);

  }
  return value;
}

function setElementAttribute(element, attribute, value, count, initialCount) {
  let delayValue;

  if (!element.children) {
    Array.from(element).forEach(function (child, index) {
      if (count || typeof count === 'number') {

        delayValue = value + (index === 0 ? 0 : count);

        child.setAttribute(attribute, delayValue);

        count += index === 0 ? 0 : initialCount;

      } else {
        child.setAttribute(attribute, value);
      }
    });

  } else {
    element.setAttribute(attribute, value);

    delayValue = value;
  }

  return delayValue;

}

window.addEventListener("scroll" , function () {
  try {
      document.querySelectorAll(".animateManual")?.forEach(function (element) {
        if (!element.classList.contains("animate")) {
          ManualAnimation(element);
        }
      });
    } catch (error) {}
});


export function ManualAnimation(element) {
  try {
    if (element && !element.classList.contains("animated")) {

      let innerElement = element.querySelector("[data-aoselements]");

      if (innerElement) {
        var position = element.querySelector(innerElement.dataset.aoselements).getBoundingClientRect();
      } else {
        var position = element.getBoundingClientRect();
      }

      if (position.top < window.innerHeight && position.bottom >= 0) {
      
        if (element.classList.contains("height") && element.querySelector(".cmp-container").dataset.delaystep){
          var height = element.querySelector(".cmp-container").dataset.delaystep;
        }

        if (element.classList.contains("height") && element.querySelector(".cmp-container").dataset.durationstep) {
          var width = element.querySelector(".cmp-container").dataset.durationstep;
        }
      
        if (width && height) {
          if (screen.width == width && screen.height == height) {

            element.querySelectorAll("[data-aos]").forEach(function (item) {
              if (!item.classList.contains("aos-animate")) {
                setTimeout(() => {
                  item.classList.add("aos-animate");
                }, item.dataset.aosDuration);
              }
            });

            element.classList.add("animated");
          }
        } else if (width && !height) {
          if (width >= screen.width) {

            element.querySelectorAll("[data-aos]").forEach(function (item) {
              if (!item.classList.contains("aos-animate")) {
                setTimeout(() => {
                  item.classList.add("aos-animate");
                }, item.dataset.aosDuration);
              }
            });

            element.classList.add("animated");
          }
        } else {
          element.querySelectorAll("[data-aos]").forEach(function (item) {
            if (!item.classList.contains("aos-animate")) {
              setTimeout(() => {
                item.classList.add("aos-animate");
              }, item.dataset.aosDuration);
            }
          });

          element.classList.add("animated");
        }
      }
    }
  } catch (e) {
  }
}
