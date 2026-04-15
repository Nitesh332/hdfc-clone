import { shareWhatsApp,shareLinkedIn,shareTwitter,shareInstagram,isMobileDevice } from "../../../../global/js/global";

document.addEventListener("DOMContentLoaded", function () {
    var shareButtons = document.querySelectorAll(".social-share-links");
    // var shareButtons = document.querySelectorAll(".terms-of-appointment .social-share-links");
    var optionMenus = document.querySelectorAll(".option-box")
    var socialIconsButtons = document.querySelectorAll(".list-share li");

    // Add click event listener to each share button
    shareButtons.forEach(function (shareButton) {
        shareButton.removeEventListener("click", triggerShareDropdown);
        shareButton.addEventListener("click", triggerShareDropdown);
        function triggerShareDropdown(event)
        {
            event.preventDefault();
            var dropdown = shareButton.closest(".social-content-wrapper");
            if (dropdown) {
                dropdown = dropdown.querySelector(".sharedropdown");
                dropdown.classList.toggle("show");
            }
        }
    });

    // Close dropdown when clicking outside
    window.addEventListener("click", function (event) {
        shareButtons.forEach(function (shareButton) {
            var dropdown = shareButton.closest(".social-content-wrapper");
            if (dropdown) {
                dropdown = dropdown.querySelector(".sharedropdown");
                if (dropdown && dropdown.classList.contains("show") && !shareButton.contains(event.target) && !dropdown.contains(event.target)) {
                    dropdown.classList.remove("show");
                }
            };

        });
        try {
            optionMenus?.forEach((optionMenu) => {
              if (!optionMenu.contains(event.target)) {
                optionMenu.classList.remove("active");
              }
            });
          } catch (error) {
          }
    });
    
    socialIconsButtons?.forEach((ele)=>{
      ele.addEventListener("click",(e)=>{
        ele?.closest(".sharedropdown")?.classList.remove("show");
      })
    })
});




//Print Page functionality
function printPage() {
  const content = document.querySelector(
    ".fdAmtContent table"
  ).outerHTML;

  // Open a new window
  // const printWindow = window.open('', '_blank');
  const printWindow = window.open("", "_self");

  // Write the content to the new window
  printWindow.document.write("<html><head><title>Print</title>");
  // Include stylesheets
  printWindow.document.write(
    '<link rel="stylesheet" type="text/css" href="assets/css/interest-rates-print.css">'
  );
  // Additional styles for print
  printWindow.document.write(
    "<style>@media print { #content { background-color: transparent; border: none; }</style>"
  );
  printWindow.document.write("</head><body>");
  printWindow.document.write(content);
  printWindow.document.write("</body></html>");

  // Close the document
  // printWindow.document.close();

  // Print the content
  printWindow.print();
  setTimeout(function () {
    location.reload();
  }, 400);
}

document.querySelectorAll(".shareWhatsApp")?.forEach(function (selector) {
  if(window.innerWidth <= 768) {
    selector?.setAttribute("href", "https://wa.me/?text=");
  }
  else{
    selector?.setAttribute("href", "https://web.whatsapp.com/send?text=");
  }
  selector.addEventListener("click", function (e) {
      e.stopPropagation();
      shareWhatsApp(e);
      e.target.closest(".sharedropdown")?.classList?.remove("show");
    });
});
document.querySelectorAll(".shareLinkedIn")?.forEach(function (selector) {
  selector?.setAttribute("href", "https://www.linkedin.com/");
  selector.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      shareLinkedIn(e);
      e.target.closest(".sharedropdown")?.classList?.remove("show");

  });
});

document.querySelectorAll(".shareTwitter")?.forEach(function (selector) {
  selector?.setAttribute("href", "https://twitter.com");
  selector.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      shareTwitter(e);
      e.target.closest(".sharedropdown")?.classList?.remove("show");
  });
});
document.querySelectorAll(".shareInstagram")?.forEach(function (selector) {
  selector.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    shareInstagram();
    e.target.closest(".sharedropdown")?.classList?.remove("show");

  });
});
document.querySelectorAll(".handlePrint")?.forEach(function (selector) {
  selector.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();
    printPage();
    e.target.closest(".sharedropdown")?.classList?.remove("show");
  });
});


