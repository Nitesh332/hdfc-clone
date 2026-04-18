
document.addEventListener("DOMContentLoaded", function() {
    var shareButtons = document.querySelectorAll(".social-share-links");
  
    // Add click event listener to each share button
    shareButtons.forEach(function(shareButton) {
        shareButton.addEventListener("click", function(event) {
            event.preventDefault(); 
            var dropdown = shareButton.closest(".social-content-wrapper").querySelector(".sharedropdown");
            if (dropdown && dropdown.classList.contains("sharedropdown")) {
                dropdown.classList.toggle("show");
            }
        });
    });
  
    // Close dropdown when clicking outside
    window.addEventListener("click", function(event) {
        shareButtons.forEach(function(shareButton) {
            var dropdown = shareButton.nextElementSibling;
            if (dropdown && dropdown.classList.contains("show") && !shareButton.contains(event.target) && !dropdown.contains(event.target)) {
                dropdown.classList.remove("show");
            }
        });
    });
  });
  