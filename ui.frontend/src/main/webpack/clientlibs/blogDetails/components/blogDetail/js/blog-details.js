import html2pdf from 'html2pdf.js';
// import responsiveVoice from 'responsivevoice';
import { shareLinkedIn, shareTwitter, shareWhatsApp } from '../../../../global/js/global';

var shareButtons = document.querySelectorAll(".social-share");
var isPaused;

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

document.querySelectorAll('.js_toc a[href^="#"]').forEach((anchor, index) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);
    const header = document.querySelector('.pageWrapper');
    const headerHeight = parseInt(window.getComputedStyle(header).paddingTop);

    if (targetElement) {
      const offsetTop = targetElement.offsetTop - headerHeight;

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  });
});

// Function to add active class to link when corresponding section is in viewport
let sections = document.querySelectorAll(".bd-wrapper");
let links = document.querySelectorAll(".cmp-link__anchor");

// function activateLink(link) {
//   links.forEach((item) => item.classList.remove("sticky-active"));
//   link.classList.add("sticky-active");
// }

links.forEach((link) =>
  link.addEventListener("click", function () {
    activateLink(this);
  })
);

// Function to activate link based on scroll position
function activateLink() {
  const headerHeight = parseInt(
    window.getComputedStyle(document.querySelector(".pageWrapper")).paddingTop);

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
window.addEventListener('DOMContentLoaded', activateLink);
window.addEventListener('scroll', activateLink);


const jsPrint = document.querySelectorAll('.printcmd');

jsPrint.forEach(element => {
  element.addEventListener("click" , function (e) {
    const content = document.getElementById('invoice').outerHTML;

    // Open a new window
    // const printWindow = window.open('', '_blank');
    const printWindow = window.open('', '_self');

    // Write the content to the new window
    printWindow.document.write('<html><head><title>Print</title>');
    // Include stylesheets
    printWindow.document.write('<link rel="stylesheet" type="text/css" href="/etc.clientlibs/hdfcbankpws/clientlibs/clientlib-blogDetailsPrint.css">');
    // Additional styles for print
    printWindow.document.write('<style>@media print { #content { background-color: transparent; border: none; }</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write(content);
    printWindow.document.write('</body></html>');

    // Close the document
    // printWindow.document.close();

    // Print the content
    printWindow.print();
    setTimeout(function () {
      location.reload();
    }, 100);
  });
});


document.querySelectorAll(".shareWhatsApp")?.forEach(function (selector) {
  selector.addEventListener("click", function (e) {
    shareWhatsApp();
  });
});

document.querySelectorAll(".shareLinkedIn")?.forEach(function (selector) {
  selector.addEventListener("click", function (e) {
    shareLinkedIn();
  });
});

document.querySelectorAll(".shareTwitter")?.forEach(function (selector) {
  selector.addEventListener("click", function (e) {
    shareTwitter();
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

function downloadPDF() {
  var element = document.getElementById("invoice");
  element.classList.add("active");
  
  html2pdf(element, {
    margin: 0.5,
    padding: 0,
    filename: "BLog-details.pdf",
    image: { type: "jpeg", quality: 1 },
    html2canvas: { scale: 2, logging: true },
    jsPDF: { unit: "in", format: "letter", orientation: "P" },
    // class: createPDF,

  });

  setTimeout(function () {
    element.classList.remove("active");
  }, 5000);

}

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

  document.querySelector(".speak-btn")?.addEventListener("click" , function (e) {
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
