import html2pdf from 'html2pdf.js';

import { shareLinkedIn, shareTwitter, shareWhatsApp } from '../../../../global/js/global';

let shareButtons = document.querySelectorAll(".social-share");
var isPaused;
const bdContainer = document.querySelector(".bd-container >.cmp-container")
const containerZoomLevel = window.getComputedStyle(bdContainer).zoom || 1;

shareButtons.forEach(function (shareButton) {
  shareButton.addEventListener("click", (e) => {
    e.preventDefault();
    if (shareButton.contains(e.target)) {
      if (
        shareButton.nextElementSibling &&
        shareButton.nextElementSibling.classList.contains("share-dropdown")
      ) {
        shareButton.nextElementSibling.classList.toggle("show");
      }
    }
  });
});

window.addEventListener("click", (e) => {
  document.querySelectorAll(".social-share-wrapper").forEach((shareMenu) => {
    if (!shareMenu.contains(e.target)) {
      shareMenu.children[1].classList.remove("show");
    }
  });
});

// document.querySelectorAll('.js_toc a[href^="#"]').forEach((anchor, index) => {
//   anchor.addEventListener("click", function (e) {
//     e.preventDefault();

//     const targetId = this.getAttribute("href");
//     const targetElement = document.querySelector(targetId);
//     const header = document.querySelector('.pageWrapper');
//     const headerHeight = parseInt(window.getComputedStyle(header).paddingTop);

//     if (targetElement) {
//       const offsetTop = targetElement.offsetTop - headerHeight;

//       window.scrollTo({
//         top: offsetTop,
//         behavior: "smooth",
//       });
//     }
//   });
// });

// document.querySelectorAll('.js_toc a[href^="#"]').forEa ch(((e, t) => {
//   e.addEventListener("click", (function (e) {
//     e.preventDefault();
//     const t = this.getAttribute("href")
//       , n = document.querySelector(t)
//       , o = document.querySelector(".pageWrapper");
//     parseInt(window.getComputedStyle(o).paddingTop);
//     if (n) {
//       let e = 0;
//       if (window.innerWidth > 768) {
//         e = n.offsetTop * containerZoomLevel + 40;
//       } else {
//         e = n.offsetTop * containerZoomLevel + 60;
//       }
//       window.scrollTo({
//         top: e,
//         behavior: "smooth"
//       });
//     }
//   }
//   ));
// }
// ));
function getOffsetTopRelativeTo(element, container) {
  let offsetTop = 0;
  let current = element;

  while (current && current !== container) {
    offsetTop += current.offsetTop;
    current = current.offsetParent;
  }

  if (current !== container) {
    console.warn('Container is not a positioned ancestor of the element.');
    return null;
  }

  return offsetTop;
}


document.querySelectorAll('.js_toc a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);
    const container = document.getElementById('invoice'); // your desired scroll container

    if (targetElement && container) {
      const offset = getOffsetTopRelativeTo(targetElement, container) * containerZoomLevel + 70;

      if (offset !== null) {
        window.scrollTo({
          top: offset,
          behavior: "smooth"
        });
      }
    } else {
      console.warn("Target or container element not found.");
    }
  });
});



// Function to add active class to link when corresponding section is in viewport
let sections = document.querySelectorAll(".bd-wrapper");
let links = document.querySelectorAll(".cmp-link__anchor");
 let userClicked = false;

// function activateLink(link) {
//   links.forEach((item) => item.classList.remove("sticky-active"));
//   link.classList.add("sticky-active");
// }

// Click link activation
links.forEach((link) => {
  link.addEventListener("click", function () {
    userClicked = true;
    links.forEach(item => item.classList.remove("sticky-active"));
    this.classList.add("sticky-active");

    // Allow scroll-based update after 1 second
    setTimeout(() => {
      userClicked = false;
    }, 1000);
  });
});

// links.forEach((link) =>
//   link.addEventListener("click", function () {
//     activateLink(this);
//   })
// );

// Function to activate link based on scroll position
function activateLink() {
  const headerHeight = parseInt(
    window.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop) + 70;

  sections.forEach((section) => {
    const id = section.getAttribute("id");
    const targetLinks = document.querySelectorAll(`[href='#${id}']`);
    const sectionTopOffset = section.getBoundingClientRect().top;
    const sectionBottomOffset = sectionTopOffset + section.clientHeight;

    if (sectionTopOffset <= headerHeight && sectionBottomOffset >= headerHeight) {
      // Deactivate all links
      document.querySelectorAll('.sticky-active').forEach(link => {
        link.classList.remove('sticky-active');
      });

      // Activate the links for the current section
      targetLinks.forEach((link) => {
        link.classList.add("sticky-active");
      });
    } else {
      // Remove sticky-active class from links when section is not intersecting
      targetLinks.forEach((link) => {
        link.classList.remove("sticky-active");
      });
    }
  });
}

// Call the function when the page loads and when it scrolls
// window.addEventListener('DOMContentLoaded', activateLink);
// window.addEventListener('scroll', () => {
//   clearTimeout(window.scrollTimeout);
//   window.scrollTimeout = setTimeout(activateLink, 100);
// });


window.addEventListener('DOMContentLoaded', activateLink);

window.addEventListener('scroll', () => {
  clearTimeout(window.scrollTimeout);
  window.scrollTimeout = setTimeout(() => {
    if (!userClicked) {
      activateLink();
    }
  }, 100);
});

const jsPrint = document.querySelectorAll('.printcmd');

jsPrint.forEach(element => {
  element.addEventListener("click", function () {
    const content = document.getElementById('invoice').outerHTML;
    const shareDrop = document.querySelectorAll('.share-dropdown');

    // Create hidden iframe
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    // Write content into iframe
    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(`
      <html>
      <head>
        <title>Blogs</title>
      <link rel="stylesheet" type="text/css" href="/etc.clientlibs/hdfcbankpws/clientlibs/clientlib-blogDetails.css">
        <link as="font" crossorigin href="/content/hdfcbankpws/resources/bank-fonts/icomoon.woff2" rel="preload" type="font/woff2"/>
        <link as="font" crossorigin href="/content/hdfcbankpws/resources/bank-fonts/OpenSans-ExtraBold.woff2" rel="preload" type="font/woff2"/>
        <link as="font" crossorigin href="/content/hdfcbankpws/resources/bank-fonts/OpenSans-Bold.woff2" rel="preload" type="font/woff2"/>
        <link as="font" crossorigin href="/content/hdfcbankpws/resources/bank-fonts/OpenSans-Regular.woff2" rel="preload" type="font/woff2"/>
        <link as="font" crossorigin href="/content/hdfcbankpws/resources/bank-fonts/OpenSans-SemiBold.woff2" rel="preload" type="font/woff2"/>
        <style>
          @font-face {
            font-family: "OpenSans_Regular";
            font-weight: 400;
            font-style: normal;
            font-display: swap;
            src: url("/content/hdfcbankpws/resources/bank-fonts/OpenSans-Regular.woff2") format("woff2");
          }
          @font-face {
            font-family: "OpenSans_Semibold";
            font-weight: 600;
            font-style: normal;
            font-display: swap;
            src: url("/content/hdfcbankpws/resources/bank-fonts/OpenSans-SemiBold.woff2") format("woff2");
          }
          @font-face {
            font-family: 'OpenSans_Bold';
            font-style: normal;
            font-weight: 700;
            font-display: swap;
            src: url('/content/hdfcbankpws/resources/bank-fonts/OpenSans-Bold.woff2') format('woff2');
          }
          @font-face {
            font-family: "OpenSans_Extrabold";
            font-weight: 300;
            font-style: normal;
            font-display: swap;
            src: url("/content/hdfcbankpws/resources/bank-fonts/OpenSans-ExtraBold.woff2") format("woff2");
          }
          @font-face {
            font-family: "icomoon";
            src: url("/content/hdfcbankpws/resources/bank-fonts/icomoon.woff2");
            font-weight: normal;
            font-display: swap;
            font-style: normal;
          }
          @media print {
            #content { background-color: transparent; border: none; }
          }
        </style>
      </head>
      <body>
        ${content}
      </body>
      </html>
    `);
    doc.close();

    // Wait for the content to load before printing
    iframe.onload = function () {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();

      // Clean up
      setTimeout(() => {
        document.body.removeChild(iframe);
      }, 1000);
      setTimeout(() => {
      shareDrop.forEach(drop => drop.classList.remove("show"));
      // location.reload();
    }, 500);
    };
  });
});

// new print funct

// // PRINT FUNCTIONALITY (iOS Safe)
// const jsPrint = document.querySelectorAll('.printcmd');
// jsPrint.forEach(element => {
//   element.onclick = function () {
//     const printWrap = document.getElementById('invoice');
//     printWrap.classList.add("active");
//     const content = printWrap.outerHTML;

//     const printWindow = window.open('', '_self');
//     const style = `
//  		            <style>
//  		                html, body {
//  		                    margin: 0 !important;
//  		                    padding: 0 !important;
//  		                    box-sizing: border-box;
//  		                }
 		 
//  		                @media print {
//  		                    @page { margin: 0; }
//  		                    body {
//  		                        margin: 0 !important;
//  		                        padding: 40px 20px !important;
//  		                        box-sizing: border-box;
//  		                    }
//  		                    #invoice {
//  		                        margin: 0 !important;
//  		                        padding: 0 !important;
//  		                        width: 100% !important;
//  		                    }
//  		                }
//  		            </style>
//  		        `;

//     printWindow.document.write(`
//  		            <html>
//  		                <head>
//  		                    <title>Print</title>
//  		                    <link rel="stylesheet" type="text/css" href="assets/css/blog-details-print.css">
//  		                    ${style}
//  		                </head>
//  		                <body>
//  		                    ${content}
//  		                    <script>
//  		                        window.onload = function() {
//  		                            setTimeout(function() {
//  		                                window.print();
//  		                            }, 300);
//  		                        };
//  		                    <\/script>
//  		                </body>
//  		            </html>
//  		        `);
//     printWindow.document.close();

//     setTimeout(() => {
//       printWrap.classList.remove("active");
//       location.reload();
//     }, 500);
//   };
// });


// 
document.querySelectorAll(".shareWhatsApp")?.forEach(function (selector) {
  selector.addEventListener("click", function (e) {
    let url = e.currentTarget.dataset.href;
    if(url && url.trim() !== "javascript:void(0);")
    {
      let isSameHost = url.includes(window.location.host);
      window.open(url, isSameHost ? "_self" : "_blank");
    }else{
      shareWhatsApp(e);
    }
  });
});

document.querySelectorAll(".shareLinkedIn")?.forEach(function (selector) {
  selector.addEventListener("click", function (e) {
    let url = e.currentTarget.dataset.href;
    if(url && url.trim() !== "javascript:void(0);")
    {
      let isSameHost = url.includes(window.location.host);
      window.open(url, isSameHost ? "_self" : "_blank");
    }else{
      shareLinkedIn(e);
    }
   
  });
});

document.querySelectorAll(".shareTwitter")?.forEach(function (selector) {
  selector.addEventListener("click", function (e) {
    let url = e.currentTarget.dataset.href;
    if(url && url.trim() !== "javascript:void(0);")
    {
      let isSameHost = url.includes(window.location.host);
      window.open(url, isSameHost ? "_self" : "_blank");
    }else{
      shareTwitter(e);
    }
  });
});

document.querySelectorAll(".download-pdf")?.forEach(function (e) {
  e.addEventListener("click", downloadPDF);
});

document.querySelectorAll(".pause")?.forEach(function (e) {
  e.addEventListener("click", pause);
});

document.querySelectorAll(".resume")?.forEach(function (e) {
  e.addEventListener("click", resume);
});

document.querySelectorAll(".cancel")?.forEach(function (e) {
  e.addEventListener("click", cancel);
});

// PDF download logic
function isIOSOrMacSafari() {
  const ua = navigator.userAgent || navigator.vendor || window.opera;

  return /iPad|iPhone|iPod|Macintosh/.test(ua) ||
         navigator.platform === "MacIntel" ||
         navigator.platform === "iPhone" ||
         navigator.platform === "iPad" ||
         navigator.platform === "iPod";
}

function downloadPDF() {
  const element = document.getElementById("invoice");
  const shareDrop = document.querySelectorAll(".share-dropdown");

  if (!element) return;
  element.classList.add("active");

  const clone = element.cloneNode(true);

  // Remove unwanted elements from the cloned node
  clone.querySelectorAll(".bd-right, .meta-right .btn, .bd-bestThingSlider, .social-share-wrapper, .share-dropdown.show, .author").forEach(el => {
    el.remove();
  });

  // Adjust spacing in clone
  clone.querySelectorAll(".bd-right, .summary").forEach(el => {
    el.style.margin = "30px 0px";
  });

  // PDF options
  const options = {
    margin: 0.5,
    filename: "Blog-details.pdf",
    image: { type: "jpeg", quality: 1 },
    pagebreak: { mode: ['avoid-all'] },
    html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
    jsPDF: { unit: "in", format: "letter", orientation: "P" }
  };

  function cleanupAfterDownload() {
    element.classList.remove("active");
    shareDrop.forEach(drop => drop.classList.remove("show"));
  }

  setTimeout(() => {
    if (typeof html2pdf === "undefined") {
      console.error("html2pdf is not defined.");
      cleanupAfterDownload();
      return;
    }

    if (isIOSOrMacSafari()) {
      // iOS/macOS Safari: use blob + popup download
      html2pdf().set(options).from(clone).outputPdf("blob").then((pdfBlob) => {
        const pdfUrl = URL.createObjectURL(pdfBlob);

        const popup = document.createElement("div");
        popup.id = "pdfPreviewOverlay";
        popup.innerHTML = `
          <div class="pdf-popup no-iframe">
            <div class="message-box">
              <p class="info-text">Your PDF is ready.</p>
              <p class="subtext">To continue, please click the download button</p>
            </div>
            <div class="download-bar">
              <a href="${pdfUrl}" class="download-btn" download="Blog-details.pdf">Download PDF</a>
              <button class="close-btn">Close</button>
            </div>
          </div>
        `;

        document.body.appendChild(popup);
        document.body.style.overflow = "hidden";

        const closeBtn = popup.querySelector(".close-btn");
        const downloadBtn = popup.querySelector(".download-btn");

        const removePopup = () => {
          popup.remove();
          document.body.style.overflow = "";
          cleanupAfterDownload();
        };

        closeBtn?.addEventListener("click", removePopup);
        downloadBtn?.addEventListener("click", removePopup);
      }).catch((err) => {
        console.error("PDF generation failed", err);
        cleanupAfterDownload();
      });
    } else {
      // All other browsers: direct download
      html2pdf().from(clone).set(options).save().then(() => {
        cleanupAfterDownload();
      }).catch((err) => {
        console.error("PDF generation failed", err);
        cleanupAfterDownload();
      });
    }
  }, 300);
}

  // 

  document.querySelectorAll("[data-aos]").forEach((e) => {
    e.classList.add("aos-animate");
  });
  // const original = document.getElementById("invoice");
  // const clone = original.cloneNode(true);

  // clone.querySelectorAll(".blog-details-head, .bd-right, .meta-right .btn, .bd-bestThingSlider, .social-share-wrapper, .share-dropdown.show").forEach(el => {
  //   el.remove(); 
  // });

//   document.body.appendChild(clone);
//     html2pdf(clone, {
//       margin: 0.5,
//       padding: 0,
//       filename: "Blog-details.pdf",
//       image: { type: "jpeg", quality: 1 },
//       html2canvas: { scale: 2, logging: true ,useCORS: true, scrollY: 0},
//       jsPDF: { unit: "in", format: "letter", orientation: "P" }
//     }).then(() => {
//       clone.remove(); // Clean up
//     });
//     setTimeout(function () {
//       element.classList.remove("active");
//     }, 300); 
// }

// responsive js plugin for text to speech
let speaknow = document.querySelectorAll('.lines');
const texts = [];
speaknow.forEach(element => {
  if (element.tagName.toLowerCase() === 'img') {
    texts.push(element.alt);
  } else {
    texts.push(element.innerText);
  }
});

const concatenatedString = texts.join(' ');

function speak() {
  responsiveVoice.speak(concatenatedString, "UK English Male", { rate: 1.2 }, { volume: 1 }, { pitch: 2 });
}
// we set the pitch, rate and volume all in one line with the speak function. They can be written separately. 
function pause() {
  responsiveVoice.pause();
}
function resume() {
  responsiveVoice.resume();
}
function cancel() {
  responsiveVoice.cancel();
}

/// js for text to speech
document.addEventListener('DOMContentLoaded', function () {

  var speechSynthesis = window.speechSynthesis;
  var utterance = new SpeechSynthesisUtterance();
  isPaused = false;

  function readText(text) {
    utterance.text = text;
    speechSynthesis.speak(utterance);
  }

  document.getElementById('play-button')?.addEventListener('click', function () {
    // var elements = document.querySelectorAll('.readtext');
    // var textToRead = Array.from(elements).map(element => element.textContent).join(' ');

    // // Read alt text from images
    // var images = document.querySelectorAll('.readtext');
    // var altTexts = Array.from(images).map(image => image.alt).join(' ');
    // textToRead += ' ' + altTexts;

    readText(concatenatedString);
  });

  document.querySelector(".speak-btn")?.addEventListener("click", function (e) {
    speak();
  });

  document.getElementById('pause-button')?.addEventListener('click', function () {
    if (speechSynthesis.speaking && !isPaused) {
      speechSynthesis.pause();
      isPaused = true;
    }
  });

  document.getElementById('resume-button')?.addEventListener('click', function () {
    if (isPaused) {
      speechSynthesis.resume();
      isPaused = false;
    }
  });

  document.getElementById('stop-button')?.addEventListener('click', function () {
    speechSynthesis.cancel();
    isPaused = false; // Reset paused state
  });
});

window.addEventListener('load', function () {
  speechSynthesis.cancel();
  isPaused = false; // Reset paused state
})

function fixAOSOnTablet() {
  if (window.innerWidth <= 1366) {
    // AOS.refresh();
    document.querySelectorAll('[data-aos]').forEach(el => {
      // el.style.opacity = '1';
      el.classList.add("aos-animate");
    });
  }
}
document.addEventListener("DOMContentLoaded",function()
{
  fixAOSOnTablet();
})

var socialIconsButtons = document.querySelectorAll(".list-share li");
socialIconsButtons?.forEach((ele)=>{
    ele.addEventListener("click",(e)=>{
        ele?.closest(".share-dropdown")?.classList.remove("show");
    });
});

