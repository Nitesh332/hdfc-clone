import { getCardToCompareData } from "../../../../category/components/compare-product-common/js/biz";
import { compareDataLayer } from "./datalayer";
import { renderMainPopup, renderPopupCard, renderpopUpList } from "./render";
import html2pdf from 'html2pdf.js';

export function getSelectedCardDetails() {
  getCardToCompareData(compareObj.rootPathParam).then(function (popUpCards) {
    renderPopupCard(popUpCards);
    let popupTrigger = document.querySelectorAll(".popup-link");
    let popupClose = document.querySelector(".popup-close");
    let popupOverlay = document.querySelector("#overlay-body");

    popupTrigger?.forEach((trigger) => {
      trigger?.addEventListener("click", function (e) {
        var targetPopup = this.getAttribute("data-target");
        document.getElementById(targetPopup).classList.add("popup-show");
        popupOverlay.classList.remove("hidden");
        popupOverlay.classList.add("show");
        document.body.classList.add("noScroll");
        document.querySelector(".compare_error_message-zero-or-one").classList.contains('show') ? document.querySelector(".compare_error_message-zero-or-one")?.classList.remove("show") : "";
        document.querySelector(".compare_error_message").style.display=='block'?document.querySelector(".compare_error_message").style.display='none':""
        dataMapping.compareableCards = [];
        getPopData();
        document.querySelectorAll('.custom-check-comparepopup').forEach(function (each) {
          var cardId = each.querySelector('input').getAttribute('data-choosencard');
          if (dataMapping.cardToCompare.includes(cardId)) {
            each.querySelector('input').checked = true
            !dataMapping.compareableCards.includes(cardId) ? dataMapping.compareableCards.push(cardId) : '';
            updateDataMapping();
          } else {
            each.querySelector('input').checked = false
          }
        })
        document.querySelectorAll('.custom-check-list input').forEach(function (each) {
          each.checked = false
        })
        document.querySelector('.compare_error_message').style.display = "none";
      });
    });

    popupClose?.addEventListener("click", function (e) {
      if (document.querySelector(".popup-show")) {
        document.querySelector(".popup-show").classList.remove("popup-show");
        popupOverlay.classList.add("hidden");
        popupOverlay.classList.remove("show");
        document.body.classList.remove("noScroll");
      }
      document.querySelector('.compare_error_message-zero-or-one')?.classList.remove('show')
    });

    popupOverlay?.addEventListener("click", function (e) {
      if (document.querySelector(".popup-show")) {
        document.querySelector(".popup-show").classList.remove("popup-show");
        popupOverlay.classList.add("hidden");
        popupOverlay.classList.remove("show");
      }
      document.body.classList.remove("noScroll");
    });

    document.querySelectorAll('.icon-close.ccclose').forEach(function (each) {
      each.addEventListener('click', function () {
        var idToRemove = each.closest(".cmp-teaser").id;
        var indexToRemove = dataMapping.cardToCompare.indexOf(idToRemove);
        if (indexToRemove !== -1) {
          dataMapping.cardToCompare.splice(indexToRemove, 1);
        }
        updateDataMapping();
        if (dataMapping.cardToCompare.length <= 1) {
          location.href = sessionStorage.getItem("compare-back-redirection");
        }
        dataMapping.cardToCompare.length < 3 ? document.querySelector('.compare_error_message').style.display = "none" : '';
        getSelectedCardDetails();
      })
    })
  }).catch(function (e) { console.log(e) })
}

export function getPopData() {
  var segregatedData = []
  var categoryList = dataMapping.cardDetails.map(function (current, index, arr) {
    return current.primaryCardCategory
  }).flat().filter((value, index, self) => self.indexOf(value) === index)
  categoryList.forEach(function (each) {
    segregatedData[each] = dataMapping.cardDetails.filter(function (current, index, arr) {
      return current.primaryCardCategory.includes(each);
    });
  });
  renderMainPopup(segregatedData);
}

export function getCategoryData(selectedCategory) {
  var segregatedData = [];
  selectedCategory.forEach(function (each) {
    segregatedData[each] = dataMapping.cardDetails.filter(function (current, index, arr) {
      return current.primaryCardCategory.includes(each);
    });
  });
  renderMainPopup(segregatedData);
}

export function getFilterList() {
  var categoryList = dataMapping.cardDetails.map(function (current, index, arr) {
    return current.primaryCardCategory
  }).flat().filter((value, index, self) => self.indexOf(value) === index)
  renderpopUpList(categoryList);
}

document.getElementById("downloadcanvas").onclick = function (e) {
  compareDataLayer(e.currentTarget)
  createPDF();
};

function delegateEvent(element, callFunction, event) {
  document.addEventListener(event, function (e) {
    if (e.target.closest(element)) {
      callFunction(e.target.closest(element), e);
    }
  });
}

delegateEvent("#mob-downloadcanvas" , (e) => {
  // compareDataLayer(e.currentTarget);
  createPDF();
} , "click");

// Truncate text for UI
function applyTextTruncation() {
  document.querySelectorAll(".compare-card-block .cc-title").forEach((el) => {
    let fullText = el.textContent.trim();

    if (!el.getAttribute("data-full-text")) {
      el.setAttribute("data-full-text", fullText);
    } else {
      fullText = el.getAttribute("data-full-text");
    }

    if (fullText.length > 100) {
      el.textContent = fullText.substring(0, 100) + "...";
    }
  });
}

// Restore full text (for PDF/print)
function restoreFullText() {
  document.querySelectorAll(".compare-card-block .cc-title").forEach((el) => {
    if (el.getAttribute("data-full-text")) {
      el.textContent = el.getAttribute("data-full-text");
    }
  });
}

// Hide zoomed-home.css
function disableZoomCSS() {
  const zoomCSS = document.querySelector("link[href*='clientlib-compareZoom'][href$='.css']");
  if (zoomCSS) zoomCSS.disabled = true;
}

// Re-enable zoomed-home.css
function enableZoomCSS() {
  const zoomCSS = document.querySelector("link[href*='clientlib-compareZoom'][href$='.css']");
  if (zoomCSS) zoomCSS.disabled = false;
}

// Prepare UI for download/print
function prepareCompareCards() {
  document.querySelectorAll(".mob-cc-block").forEach((el) => {
    el.style.display = "none";
  });

  document.querySelectorAll(".customPrint .compare-card .box-container >.cmp-container").forEach((card) => {
    if (!card.querySelector(".compare-heading")) {
      const para = document.createElement("p");
      para.textContent = "You are comparing";
      para.classList.add("compare-heading");
      card.insertBefore(para, card.firstChild);
    }
  });
}

// Restore UI after download/print
function restoreCompareCards() {
  document.querySelectorAll(".mob-cc-block").forEach((el) => {
    el.style.display = "flex";
  });

  document.querySelectorAll(".customPrint .compare-card .box-container >.cmp-container .compare-heading").forEach((el) => {
    el.remove();
  });
}

// PDF download logic
function isIOSOrMacSafari() {
    const ua = navigator.userAgent || navigator.vendor || window.opera;

  return /iPad|iPhone|iPod|Macintosh/.test(ua) ||
         navigator.platform === "MacIntel" ||
         navigator.platform === "iPhone" ||
         navigator.platform === "iPad" ||
         navigator.platform === "iPod";
}

function createPDF() {
  const element = document.getElementById("downloadWrap");
  const rightIconSection = document.querySelector(".right-icon-section");

  if (!element) return;

  element.classList.add("active");

  if (element.querySelectorAll("#printableArea .compare-card-block").length === 3) {
    element.querySelectorAll(".compare-details_wrap .cd-title_block")?.forEach((elem) => {
      const title = elem.querySelector(".cd-title.empty");
      if (title) title.classList.remove("empty");
    });
  } else {
    element.querySelectorAll(".compare-details_wrap .cd-title_block")?.forEach((elem) => {
      const title = elem.querySelector(".cd-title.empty");
      if (title) title.classList.add("empty");
    });
  }

  element.querySelector(".compare-down-img")?.classList.add("show");

  disableZoomCSS();
  if (rightIconSection) rightIconSection.style.display = "none";

  restoreFullText();
  prepareCompareCards();

  const wasDarkModeEnabled = document.body.classList.contains("darkscreen");
  if (wasDarkModeEnabled) document.body.classList.remove("darkscreen");

  function cleanupAfterPDF() {
    if (wasDarkModeEnabled) document.body.classList.add("darkscreen");

    element.querySelector(".compare-down-img")?.classList.remove("show");
    element.classList.remove("active");

    element.querySelectorAll(".compare-details_wrap .cd-title_block .cd-title")?.forEach((title) => {
      title.classList.add("empty");
      title.style.display = "block";
    });

    if (rightIconSection) rightIconSection.style.display = "";

    restoreCompareCards();
    enableZoomCSS();
    applyTextTruncation();
  }

  setTimeout(() => {
    if (typeof html2pdf === "undefined") {
      console.error("html2pdf is not defined.");
      return;
    }

    const opt = {
      margin: 0.8,
      filename: "compare-cards.pdf",
      image: { type: "jpeg", quality: 1 },
      // pagebreak: { mode: ['avoid-all']}, // you can enable if needed
      html2canvas: { scale: 1, useCORS: true, backgroundColor: "#ffffff", logging: true },
      jsPDF: { unit: "in", format: "A4", orientation: "P" },
    };

    if (isIOSOrMacSafari()) {
      // iOS/Mac Safari workaround: show popup for download
      html2pdf().set(opt).from(element).outputPdf("blob").then((pdfBlob) => {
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
              <a href="${pdfUrl}" class="download-btn" download="compare-cards.pdf">Download PDF</a>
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
          cleanupAfterPDF();
        };

        closeBtn?.addEventListener("click", removePopup);
        downloadBtn?.addEventListener("click", removePopup);
      });
    } else {
      // Normal browsers: trigger direct download + cleanup
      html2pdf()
        .from(element)
        .set(opt)
        .save()
        .then(() => {
          cleanupAfterPDF();
        });
    }
  }, 300);
}


// Print button logic
delegateEvent(".printcanvas" , () => {
    restoreFullText();
    prepareCompareCards();
    document.querySelector(".compare-down-img")?.classList.add("show");

    setTimeout(() => {
      window.print();
    }, 300);

    setTimeout(() => {
      document.querySelector(".compare-down-img")?.classList.remove("show");
      restoreCompareCards(); // ✅ cleanup added text
      applyTextTruncation();
    }, 2000);
} , "click");

// Handle Ctrl+P
window.matchMedia("print").addEventListener("change", (mql) => {
  if (mql.matches) {
    restoreFullText();
    prepareCompareCards();
  } else {
    setTimeout(() => {
      restoreCompareCards(); // ✅ cleanup added text
      applyTextTruncation();
    }, 2000);
  }
});

// Init
document.addEventListener("DOMContentLoaded", applyTextTruncation);

// Firefox-specific tweak
if (navigator.userAgent.toLowerCase().includes("firefox")) {
  document.body.classList.add("firefox-browser");
}


// document.getElementById("printcanvas").onclick = function (event) {
//   compareDataLayer(event.currentTarget);
//   let logoImage = document.getElementById("comparePopup").dataset.logo;
//   const e = document.getElementById("downloadWrap").outerHTML,
//     t = window.open("", "_self");
//   t.document.write("<html><head><title>Print</title>"),
//     t.document.write(`
//           <link as="font" crossorigin="" href="/content/hdfcbankpws/resources/bank-fonts/icomoon.woff2" rel="preload" type="font/woff2"/>
//           <link as="font" crossorigin="" href="/content/hdfcbankpws/resources/bank-fonts/OpenSans-ExtraBold.woff2" rel="preload" type="font/woff2"/>
//           <link as="font" crossorigin="" href="/content/hdfcbankpws/resources/bank-fonts/OpenSans-Bold.woff2" rel="preload" type="font/woff2"/>
//           <link as="font" crossorigin="" href="/content/hdfcbankpws/resources/bank-fonts/OpenSans-Regular.woff2" rel="preload" type="font/woff2"/>
//           <link as="font" crossorigin="" href="/content/hdfcbankpws/resources/bank-fonts/OpenSans-SemiBold.woff2" rel="preload" type="font/woff2"/>
//           <style>
//         @font-face {
//           font-family: "OpenSans_Regular";
//           font-weight: 400;
//           font-style: normal;
//           font-display: swap;
//           src: url("/content/hdfcbankpws/resources/bank-fonts/OpenSans-Regular.woff2") format("woff2");
//         }

//         @font-face {
//           font-family: "OpenSans_Semibold";
//           font-weight: 600;
//           font-style: normal;
//           font-display: swap;
//           src: url("/content/hdfcbankpws/resources/bank-fonts/OpenSans-SemiBold.woff2") format("woff2");
//         }

//         @font-face {
//           font-family: 'OpenSans_Bold';
//           font-style: normal;
//           font-weight: 700;
//           font-display: swap;
//           src: url('/content/hdfcbankpws/resources/bank-fonts/OpenSans-Bold.woff2') format('woff2');
//         }

//         @font-face {
//           font-family: "OpenSans_Extrabold";
//           font-weight: 300;
//           font-style: normal;
//           font-display: swap;
//           src: url("/content/hdfcbankpws/resources/bank-fonts/OpenSans-ExtraBold.woff2") format("woff2");
//         }

//         @font-face {
//           font-family: "icomoon";
//           src: url("/content/hdfcbankpws/resources/bank-fonts/icomoon.woff2");
//           font-weight: normal;
//           font-display: swap;
//           font-style: normal;
//         }
//       </style>

//       <link rel="stylesheet" type="text/css" href="/etc.clientlibs/hdfcbankpws/clientlibs/clientlib-compareCardPrint.css">`),

//     t.document.write("<style>@media print { #content { background-color: transparent; border: none; }</style>"),
//     t.document.write(`</head><body><div class='print-logoImage'><img src=${logoImage} alt="bank-logo" /> </img>`),
//     t.document.write(e),
//     t.document.write("</body></html>"),
//     // t.document.close(),
//     setTimeout((function () {
//       t.print(),
//         location.reload()
//     }), 100)
// };


