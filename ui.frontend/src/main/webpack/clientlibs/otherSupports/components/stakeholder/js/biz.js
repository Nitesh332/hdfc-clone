import { getPdfBoardPdf } from "./api";
import { shareWhatsApp,shareLinkedIn,shareTwitter } from "../../../../global/js/global";

document.querySelectorAll('.pdf-board-viewall').forEach(function (each) {
  each.addEventListener('click', function (e) {
    e.preventDefault();
    try {
      var href = e.target.getAttribute('href');
      if (!href || href === '#') {
        getPdfBoardPdf(e.target.parentElement.previousElementSibling.getAttribute('rootPath'), e.target)
        if(each.classList.contains("not-loaded")){
          setTimeout(() => {
        const faqSection = each.closest('.news-pdf-section'); // adjust selector
        if (faqSection) {
          const faqTop = faqSection.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: faqTop - 20, // adjust offset if you have sticky header
            behavior: 'smooth'
          });
        }
      }, 300);
        }
      }
    } catch (error) {
      console.log(error)
    }
  });
}); 
