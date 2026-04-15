// For Category-Listing page - Quick link section scroll behaviour
document.addEventListener("DOMContentLoaded", function () {

  document
    .querySelectorAll(
      ".cl-quicklinks ul li a , .pd-millennia_cashbackList .view-more #list-c4be94eba2"
    )
    .forEach((anchor) => {
      const targetId = anchor.getAttribute("href");

      if (targetId && targetId.includes('#')) {
        const targetElement = document.querySelector(targetId);
  
        anchor.addEventListener("click", async function (e) {
          e.preventDefault();
  
          if (targetElement) {
            scrollToElement(targetElement); // First scroll
            await new Promise(resolve => setTimeout(resolve, 500)); // Wait for 500 ms
            scrollToElement(targetElement); // Second scroll
          }
        });
      }
    });
});

function scrollToElement(element){
    const offsetTop = 80; // Set the offset 
    
    element.offsetHeight;  // This triggers a reflow

    // Slight delay before calculating the position
    setTimeout(function() {
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offsetTop;

      window.scrollTo({
        top: offsetPosition, 
        behavior: "smooth"
      });
    }, 100);
}
