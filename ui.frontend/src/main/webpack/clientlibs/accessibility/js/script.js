import { accessibilityMenu } from "./accessibility-menu.js";
import { run } from "./gemini.js";
let bodyElement = document.querySelector('body');
bodyElement.innerHTML += accessibilityMenu;

document.addEventListener('DOMContentLoaded', function () {

  let toggleButton = document.getElementById('toggleButton');
  let popup = document.getElementById('popup');
  let closePopup = document.getElementById('closePopup');
  const screenReadingClose = document.querySelector('.screen-reader-popup-wrapper .popup-content-close')
  const screenReadingBtn = document.querySelector('.tpaw-features-item.screen-reading')
  let upperBackdrop = document.querySelector('.upper-backdrop');
  let lowerBackdrop = document.querySelector('.lower-backdrop');
  const screenLineFeature = document.querySelector('.tpaw-features-item.btn-reading-line')
  const screenMaskFeature = document.querySelector('.tpaw-features-item.btn-reading-mode')
  const myTool = document.querySelector('.text-mag')
  const tpawFeatures = document.querySelectorAll('.tpaw-features');
  const tpawFeaturesColor = document.querySelectorAll('.tpaw-color');
  let clickCount = 0;
  const tpawName = document.querySelector('#tpaw-name');
  const svgAlign = document.querySelector('#svgAlign');
  const steps = document.querySelector('#steps');
  const anchors = document.querySelectorAll('body a');
  const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6'); // Target common text elements
  const Headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6'); // Target common text elements
  const spanElements = document.querySelectorAll('span')
  const buttonEle = document.querySelectorAll('button')
  const divElements = document.querySelectorAll('div')
  const stepsAll = document.querySelectorAll('.tpaw-features-item-steps-step');
  const imgs = document.querySelectorAll('img');
  const liElements = document.querySelectorAll('li')
  let htmlEle = document.querySelector('html');
  const backgroudEle = document.querySelectorAll('div,body,header,article,aside,details,figcaption,figure,footer,main,nav,section');
  const screenReaderPopup = document.querySelector('.screen-reader-popup-wrapper')
  const readingLineContainer = document.querySelector('.reading-line-container');
  const pageStructurePopup = document.querySelector('.page-structure-popup-wrapper')
  const pageStructureClose = pageStructurePopup.querySelector('.popup-content-close')
  const dictionaryPopup = document.querySelector('.dictionary-popup-wrapper')
  const dictionaryPopupClose = dictionaryPopup.querySelector('.popup-content-close')
  const virtualKeyboardEle = document.querySelector('.keyboard_wrapper')

  toggleButton.addEventListener('click', function (e) {
    e.preventDefault()
    popup.classList.toggle('active')
    readingLineContainer.style.display = 'none';
    upperBackdrop.style.display = 'none';
    lowerBackdrop.style.display = 'none';
    screenLineFeature.closest('.tpaw-features').classList.remove('active')
    screenMaskFeature.closest('.tpaw-features').classList.remove('active')
    virtualKeyboardEle.classList.remove('active')
  });

  closePopup.addEventListener('click', function (e) {
    e.preventDefault()
    popup.classList.toggle('active')
  });

  //close popup on Esc key 
  window.addEventListener('keydown', function (event) {
    let popupOpen = document.querySelector('.popup.active')
    if (event.key == 'Escape' && popupOpen) {
      popupOpen.classList.remove('active');
    }
  })

  // When the user presses Alt + A, open the modal
  document.addEventListener('keydown', function (event) {
    if (event.altKey && event.key === 'a') {
      popup.classList.add('active')
    }
  });

  // screen reader
  if (!('speechSynthesis' in window)) {
    alert('Your browser is not supported. If google chrome, please upgrade!!');
  }

  const myText = document.querySelector('body'),
    voiceOptions = document.getElementById('voiceOptions'),
    volumeSlider = document.getElementById('volumeSlider'),
    rateSlider = document.getElementById('rateSlider'),
    pitchSlider = document.getElementById('pitchSlider'),
    voiceMap = [],
    speakBtn = document.getElementById('speakBtn'),
    stopBtn = document.getElementById('stopBtn');

  let srBtns = document.querySelectorAll('.screen-reader-popup-wrapper .button')

  function loadVoices() {
    let voices = speechSynthesis.getVoices(), i, voice, option;
    for (i = 0; i < voices.length; i += 1) {

      if (voices[i].lang == 'en-US' || voices[i].lang == "en-GB") {
        voice = voices[i];
        option = document.createElement('option');
        option.value = voice.name;
        option.innerHTML = voice.name;
        voiceOptions.appendChild(option);
        voiceMap[voice.name] = voice;
      }
    }
  }

  window.speechSynthesis.onvoiceschanged = function (e) {
    loadVoices();
  };

  speakBtn.onclick = function (e) {
    srBtns.forEach(function (el) {
      el.classList.remove('active')
    })
    e.target.classList.add('active')
    let msg = new SpeechSynthesisUtterance();
    msg.volume = volumeSlider.value;
    msg.voice = voiceMap[voiceOptions.value];
    msg.rate = rateSlider.value;
    msg.pitch = pitchSlider.value;
    msg.text = myText.innerText;
    window.speechSynthesis.speak(msg);
  };
  stopBtn.onclick = function (e) {
    srBtns.forEach(function (el) {
      el.classList.remove('active')
    })
    e.target.classList.add('active')
    window.speechSynthesis.cancel();
  };
  pauseBtn.onclick = function (e) {
    srBtns.forEach(function (el) {
      el.classList.remove('active')
    })
    e.target.classList.add('active')
    window.speechSynthesis.pause();
  };
  resumeBtn.onclick = function (e) {
    srBtns.forEach(function (el) {
      el.classList.remove('active')
    })
    e.target.classList.add('active')
    window.speechSynthesis.resume();
  };
  screenReadingClose.addEventListener('click', function () {
    window.speechSynthesis.cancel();
    screenReaderPopup.classList.remove('active');
    screenReadingBtn.parentElement.classList.remove('active')
  })

  function selectAnchorItem(y) {
    window.open(
      y.value,
      '_blank' // <- This is what makes it open in a new window.
    );
  }

  let anchorHtml = "";
  let linkWrapper = document.getElementById('links-wrapper')

  anchors.forEach(function (el) {
    let hrefVal = el.getAttribute("href")
    if (hrefVal && !hrefVal.startsWith('#') && !hrefVal.startsWith('javascript') && el.innerText != "") {
      anchorHtml = '<a target="_blank" href=' + hrefVal + '>' + el.innerText + '</a>'
    }
    linkWrapper.innerHTML += anchorHtml;
  })

  pageStructureClose.addEventListener('click', function () {
    pageStructurePopup.classList.remove('active');
  })

  dictionaryPopupClose.addEventListener('click', function () {
    dictionaryPopup.classList.remove('active')
    document.removeEventListener("mouseup", debounce(getSelectedText, 800));
    document.removeEventListener("keyup", debounce(getSelectedText, 800));
  })

  function handleMouseOver(event) {
    const mouseX = event.clientX; // Mouse X position
    const mouseY = event.clientY; // Mouse Y position
    // Set my-tool div position to mouse position
    myTool.style.top = `${mouseY}px`;
    myTool.style.left = `${mouseX}px`;
    if (event.target.alt != undefined) {
      myTool.innerText = event.target.alt;
    } else {
      myTool.innerText = event.target.innerText;
    }
    myTool.style.display = 'block';
  }

  function handleMouseOut() {
    myTool.innerText = '';
    myTool.style.display = 'none';
  }

  function getSelectedText() {
    var selectedText = "";
    if (window.getSelection) {
      selectedText = window.getSelection().toString();
    }
    else if (document.selection) {
      selectedText = document.selection.createRange().text;
    } else return;
    console.log(selectedText);
    if (selectedText !== "") {
      run("Meaning of " + selectedText.trim());
    }
  }
  function debounce(func, delay) {
    let timeoutId;
    return () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(func, delay);
    };
  }

  tpawFeatures.forEach(feature => {

    feature.addEventListener('click', function (e) {
      const featureClass = this.querySelector('.tpaw-features-item').className;
      switch (featureClass) {

        case 'tpaw-features-item btn-text-align-center': {
          feature.classList.add('active')
          // Logic for text alignment
          clickCount++;

          switch (clickCount) {
            case 1:
              stepsAll[0].classList.add('active');
              break;
            case 2:
              stepsAll[0].classList.remove('active');
              stepsAll[1].classList.add('active');
              break;
            case 3:
              stepsAll[1].classList.remove('active')
              stepsAll[2].classList.add('active');
              break;
            case 4:
              stepsAll[2].classList.remove('active')
              stepsAll[3].classList.add('active');
              break;
            default:
              stepsAll.forEach(el => el.classList.remove('active'));
              clickCount = 0;
              feature.classList.remove('active')
              break;
          }

          textElements.forEach(element => {
            switch (clickCount % 5) {
              case 1:
                element.style.textAlign = 'left';
                svgAlign.className = "icon";
                tpawName.innerHTML = "Align left";
                steps.classList.add('visible');
                break;
              case 2:
                element.style.textAlign = 'right';
                svgAlign.className = "icon";
                tpawName.innerHTML = "Align right";
                break;
              case 3:
                element.style.textAlign = 'center';
                svgAlign.className = "icon";
                tpawName.innerHTML = "Align center";
                break;
              case 4:
                element.style.textAlign = 'justify';
                svgAlign.className = "icon";
                tpawName.innerHTML = "Align justify";
                break;
              case 0: // Back to normal state
                element.style.textAlign = ''; // Remove inline style
                tpawName.innerHTML = "Text Align";
                svgAlign.className = "icon";
                steps.classList.remove('visible');
                break;
            }
          });
          break;
        }
        case 'tpaw-features-item btn-anchor-highlight': {
          anchors.forEach(anchor => {
            if (anchor.getAttribute('data-anchor-highlight') === 'true') {
              anchor.removeAttribute('data-anchor-highlight');
              feature.classList.remove('active') // Remove attribute
            } else {
              anchor.setAttribute('data-anchor-highlight', 'true');
              feature.classList.add('active') // Add attribute
            }
          });


          break;
        }
        case 'tpaw-features-item btn-heading-highlight': {
          Headings.forEach(heads => {
            if (heads.getAttribute('data-heading-highlight') === 'true') {
              heads.removeAttribute('data-heading-highlight');
              feature.classList.remove('active') // Remove attribute
            } else {
              heads.setAttribute('data-heading-highlight', 'true');
              feature.classList.add('active') // Add attribute
            }
          });
          break;
        }
        case 'tpaw-features-item cursor': {

          if (!htmlEle.className.includes('big-cursor')) {
            htmlEle.classList.add('big-cursor')
            feature.classList.add('active')
          } else {
            htmlEle.classList.remove('big-cursor')
            feature.classList.remove('active')
          }
          break;
        }

        case 'tpaw-features-item btn-reading-mode': {

          feature.classList.toggle('active')
          if (feature.classList.contains('active')) {
            window.addEventListener('mousemove', handleMouseMove);
            lowerBackdrop.style.display = 'block';
            upperBackdrop.style.display = 'block';
            popup.classList.remove('active')
          } else {
            upperBackdrop.style.display = 'none';
            lowerBackdrop.style.display = 'none';
            window.removeEventListener('mousemove', rmvhandleMouseMove);
            // feature.classList.remove('active')
          }

          function handleMouseMove(event) {
            let mousePos = event.clientY;
            let windowHeight = window.innerHeight - 50;

            upperBackdrop.style.height = mousePos - 50 + 'px';

            lowerBackdrop.style.height = windowHeight - mousePos + 'px';
            // feature.classList.remove('active')
          }
          function rmvhandleMouseMove(event) {
            upperBackdrop.style.display = 'none';
            lowerBackdrop.style.display = 'none';

            // feature.classList.remove('active')
          }

          break;
        }
        case 'tpaw-features-item btn-Hide-image': {
          imgs.forEach(img => {
            if (img.getAttribute('data-img-dsp') === 'true') {
              img.removeAttribute('data-img-dsp');
              feature.classList.remove('active') // Remove attribute
            } else {
              img.setAttribute('data-img-dsp', 'true');
              feature.classList.add('active') // Add attribute
            }
          });

          break;
        }
        case 'tpaw-features-item btn-low-saturation': {

          feature.classList.toggle('active')
          if (feature.classList.contains('active')) {
            htmlEle.style.filter = 'saturate(0.5)';
          } else {
            htmlEle.style.filter = 'unset';
          }

          break;
        }
        case 'tpaw-features-item btn-high-saturation': {

          feature.classList.toggle('active')
          if (feature.classList.contains('active')) {
            htmlEle.style.filter = 'saturate(3)';
          } else {
            htmlEle.style.filter = 'unset';
          }

          break;
        }
        case 'tpaw-features-item btn-desaturation': {

          feature.classList.toggle('active')
          if (feature.classList.contains('active')) {
            htmlEle.style.filter = 'saturate(0)';
          } else {
            htmlEle.style.filter = 'unset';
          }
          break;
        }
        case 'tpaw-features-item btn-invert-color': {

          feature.classList.toggle('active')
          if (feature.classList.contains('active')) {
            htmlEle.style.filter = 'invert(100%)';
            popup.style.filter = 'invert(1)';
          } else {
            htmlEle.style.filter = 'unset';
            popup.style.filter = '';
          }
          break;
        }

        case 'tpaw-features-item btn-monochrome-color': {

          feature.classList.toggle('active')
          if (feature.classList.contains('active')) {
            htmlEle.style.filter = 'grayscale(1)';
          } else {
            htmlEle.style.filter = '';
          }

          break;
        }

        case 'tpaw-features-item screen-reading': {

          feature.classList.toggle('active');
          if (feature.classList.contains('active')) {
            screenReaderPopup.classList.add('active');
            popup.classList.remove('active');
          } else {
            speechSynthesis.cancel();
          }
          break;
        }

        case 'tpaw-features-item btn-reading-line': {

          feature.classList.toggle('active');
          if (feature.classList.contains('active')) {
            readingLineContainer.style.display = ''
            htmlEle.addEventListener('mousemove', function (e) {
              var mouseY = e.clientY;
              readingLineContainer.style.top = `${mouseY}px`;
            });
            popup.classList.remove('active');
          } else {
            readingLineContainer.style.display = 'none'
          }
          break;
        }

        case 'tpaw-features-item btn-pause-animation': {

          feature.classList.toggle('active')

          if (feature.classList.contains('active')) {
            htmlEle.classList.add("pause-animation")
            textElements.forEach((el) => {
              if (!el.closest('.popup')) {
                el.classList.add("pause-animation");
              }
            })
            anchors.forEach((el) => {
              if (!el.closest('.popup')) {
                el.classList.add("pause-animation");
              }
            })
            buttonEle.forEach((el) => {
              if (!el.closest('.popup')) {
                el.classList.add("pause-animation");
              }
            })
            spanElements.forEach((el) => {
              if (!el.closest('.popup')) {
                el.classList.add("pause-animation");
              }
            })
            imgs.forEach((el) => {
              if (!el.closest('.popup')) {
                el.classList.add("pause-animation");
              }
            })
            divElements.forEach((el) => {
              if (!el.closest('.popup')) {
                el.classList.add("pause-animation");
              }
            })
            liElements.forEach((el) => {
              if (!el.closest('.popup')) {
                el.classList.add("pause-animation");
              }
            })
          } else {
            htmlEle.classList.remove("pause-animation")
            textElements.forEach((el) => {
              el.classList.remove("pause-animation");
            })
            anchors.forEach((el) => {
              el.classList.remove("pause-animation");
            })
            buttonEle.forEach((el) => {
              el.classList.remove("pause-animation");
            })
            spanElements.forEach((el) => {
              el.classList.remove("pause-animation");
            })
            imgs.forEach((el) => {
              el.classList.remove("pause-animation");
            })
            divElements.forEach((el) => {
              el.classList.remove("pause-animation");
            })
            liElements.forEach((el) => {
              el.classList.remove("pause-animation");
            })
          }
          break;
        }

        case 'tpaw-features-item btn-clear-font': {

          feature.classList.toggle('active')
          textElements.forEach(txt => {
            if (!txt.closest('.popup')) {
              if (feature.classList.contains('active')) {
                txt.classList.add('clear-font')
              } else {
                txt.classList.remove('clear-font')
              }
            }
          });

          break;
        }

        case 'tpaw-features-item btn-text-magnifiers': {

          feature.classList.toggle('active')
          textElements.forEach((el) => {
            if (!el.closest('.popup')) {
              if (feature.classList.contains('active')) {
                el.addEventListener('mouseover', handleMouseOver)
                el.addEventListener('mouseout', handleMouseOut);
              } else {
                el.removeEventListener('mouseover', handleMouseOver)
              }
            }
          })
          anchors.forEach((el) => {
            if (!el.closest('.popup')) {
              if (feature.classList.contains('active')) {
                el.addEventListener('mouseover', handleMouseOver)
                el.addEventListener('mouseout', handleMouseOut);
              } else {
                el.removeEventListener('mouseover', handleMouseOver)
              }
            }
          })
          spanElements.forEach((el) => {
            if (!el.closest('.popup')) {
              if (feature.classList.contains('active')) {
                el.addEventListener('mouseover', handleMouseOver)
                el.addEventListener('mouseout', handleMouseOut);
              } else {
                el.removeEventListener('mouseover', handleMouseOver)
              }
            }
          })
          break;
        }

        case 'tpaw-features-item btn-image-description': {

          feature.classList.toggle('active')
          imgs.forEach((el) => {
            if (!el.closest('.popup')) {
              if (feature.classList.contains('active')) {
                el.addEventListener('mouseover', handleMouseOver)
                el.addEventListener('mouseout', handleMouseOut);
              } else {
                el.removeEventListener('mouseover', handleMouseOver)
              }
            }
          })
          break;
        }

        case 'tpaw-features-item btn-enlarge-buttons': {

          feature.classList.toggle('active');
          if (feature.classList.contains('active')) {
            anchors.forEach((el) => {
              el.style.display = 'inline-block'
              el.style.transform = 'scale(1.5)'
            })
            buttonEle.forEach((el) => {
              el.style.display = 'inline-block'
              el.style.transform = 'scale(1.5)'
            })
          } else {
            anchors.forEach((el) => {
              el.style.transform = ''
              el.style.display = ''
            })
            buttonEle.forEach((el) => {
              el.style.transform = ''
              el.style.display = ''
            })
          }
          break;
        }

        case 'tpaw-features-item btn-page-structure': {
          pageStructurePopup.classList.add('active');
          popup.classList.remove('active');
          break;
        }

        case 'tpaw-features-item btn-dictionary': {

          dictionaryPopup.classList.add('active');
          popup.classList.remove('active');
          document.addEventListener("mouseup", debounce(getSelectedText, 800));
          document.addEventListener("keyup", debounce(getSelectedText, 800));
          break;
        }
        case 'tpaw-features-item btn-virtual-keyboard': {

          virtualKeyboardEle.classList.add('active')
          popup.classList.remove('active');
          break;
        }

        default: {
          // Logic for other feature classes (add as needed)
          break;
        }
      }
    });
  });


  tpawFeaturesColor.forEach(colorTxt => {
    colorTxt.addEventListener('click', function (e) {

      if (e.target.tagName === "BUTTON") {

        const featureClass = this.querySelector('.tpaw-color-main').className;
        switch (featureClass) {
          case 'tpaw-color-main color-txt':
            textElements.forEach(txt => {
              const textColorButton = document.querySelectorAll('.tpaw-color-main.color-txt .color')
              textColorButton.forEach((e) => {
                e.classList.remove('selected')
              })
              e.target.classList.add('selected')
              if (!txt.closest('.popup')) {
                txt.style.setProperty('color', e.target.getAttribute('style').slice(18, 25), 'important')
              }
            })
            break;

          case 'tpaw-color-main bkc-color':
            backgroudEle.forEach(bkp => {
              const bgColorButton = document.querySelectorAll('.tpaw-color-main.bkc-color .color')
              bgColorButton.forEach((e) => {
                e.classList.remove('selected')
              })
              e.target.classList.add('selected')
              if (!bkp.closest('.popup')) {
                bkp.style.setProperty('background-color', e.target.getAttribute('style').slice(18, 25), 'important')
              }
            })
            break;

          default:
            break;
        }
      } else if (e.target.innerHTML == 'Reset') {

        const featureClass = e.target.previousElementSibling.className;
        switch (featureClass) {
          case 'tpaw-color-main color-txt':
            const textColorButton = document.querySelectorAll('.tpaw-color-main.color-txt .color')
            textColorButton.forEach((e) => {
              e.classList.remove('selected')
            })
            textElements.forEach(txt => {
              if (!txt.closest('.popup')) {
                txt.style.color = '';
              }
            })
            break;

          case 'tpaw-color-main bkc-color':
            const bgColorButton = document.querySelectorAll('.tpaw-color-main.bkc-color .color')
            bgColorButton.forEach((e) => {
              e.classList.remove('selected')
            })
            backgroudEle.forEach(bkp => {
              e.target.classList.add('selected')
              if (!bkp.closest('.popup')) {
                bkp.style.backgroundColor = '';
              }
            })
            break;

          default:
            break;
        }
      }
    })
  })

  // accordion
  const accordionHeaders = document.querySelectorAll('.tpaw-accordion-label');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', function () {
      const accordionItem = this.parentElement;
      this.classList.toggle('active')
      const accordionContent = accordionItem.querySelector('.tpaw-accordion-panel');
      accordionContent.classList.toggle('active');
    });
  });

  // accesibility profile ckick
  // const profiles = document.querySelectorAll('.tpaw-profile-main-wrap')
  // profiles.forEach(function (el) {
  //     el.addEventListener('click', function () {
  //         el.classList.remove('active');
  //         this.classList.toggle('active');
  //         switch (this.classList[1]) {
  //             case 'blind':
  //                 if (this.classList.contains('active')) {
  //                     screenReaderPopup.classList.add('active');
  //                     popup.classList.remove('active');
  //                 } else {
  //                     speechSynthesis.cancel();
  //                 }
  //                 break;

  //             case 'color-blind':
  //                 if (this.classList.contains('active')) {
  //                     htmlEle.style.filter = 'saturate(0.5)';
  //                     htmlEle.style.filter = 'saturate(3)';
  //                 } else {
  //                     htmlEle.style.filter = '';
  //                 }
  //                 break;

  //             default:
  //                 break;
  //         }
  //     })
  // })


  // virtual keyboard logic
  let keys = document.querySelectorAll(".keyboard_wrapper .key .row span"),
    keyPad = document.querySelector(".keyboard_wrapper .key"),
    display = document.querySelector(".keyboard_wrapper .display");
  let allKeys = keyPad.querySelectorAll('span')
  let inputElements = document.querySelectorAll('input')

  if (keys && keyPad && display) {
    let capsLockMode = false;
    let shiftMode = false;
    let focusedInput = null;
    document.addEventListener('focus', function (event) {
      if (event.target.tagName === 'INPUT') {
        focusedInput = event.target;
      }
    }, true);

    keys.forEach((key) => {
      key.addEventListener("click", function () {
        if (this.classList.contains("caps")) {
          this.classList.toggle("active");
          keyPad.classList.toggle("uppercase");
          capsLockMode ? (capsLockMode = false) : (capsLockMode = true);
        } else if (this.classList.contains("shift")) {
          this.classList.toggle("active");
          keyPad.classList.toggle("uppercase");
          allKeys.forEach((el) => {
            if (el.dataset.shiftkey) {
              el.innerText = el.dataset.shiftkey
            }
          })
          shiftMode ? (shiftMode = false) : (shiftMode = true);
        } else if (this.classList.contains("backspace")) {
          let str = display.innerText;
          display.innerText = str.substring(0, str.length - 1);
        } else {
          if (capsLockMode) {
            display.innerText += this.dataset.key.toUpperCase();
            focusedInput.value += this.dataset.key.toUpperCase();
          } else if (shiftMode) {
            if (this.dataset.shiftkey) {
              display.innerText += this.dataset.shiftkey;
              focusedInput.value += this.dataset.shiftkey;
            } else {
              display.innerText += this.dataset.key.toUpperCase();
              focusedInput.value += this.dataset.key.toUpperCase();
            }
            shiftMode = false;
            keyPad.classList.toggle("uppercase");
            allKeys.forEach((el) => {
              if (el.dataset.shiftkey) {
                el.innerText = el.dataset.key
              }
            })
          } else {
            display.innerText += this.dataset.key.toLowerCase();
            focusedInput.value += this.dataset.key.toUpperCase();
          }
        }
      });
    });
  }
});
