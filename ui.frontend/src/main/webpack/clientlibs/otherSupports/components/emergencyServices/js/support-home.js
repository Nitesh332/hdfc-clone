document.addEventListener("DOMContentLoaded", function () {
    try {
        const tabLinks = document.querySelectorAll(".services_left ul li");
        const tabContents = document.querySelectorAll(".tab-content");
      
        tabLinks.forEach(function (tabLink) {
          tabLink.addEventListener("click", function (e) {
            e.preventDefault();
            // Remove 'active' class from all tab links
            tabLinks.forEach(function (link) {
              link.classList.remove("active");
            });
      
            // Add 'active' class to the clicked tab link
            tabLink.classList.add("active");
      
            // Hide all tab contents
            tabContents.forEach(function (content) {
              content.classList.remove("active");
            });
      
            // Display the corresponding tab content
            const tabId = tabLink.querySelector("a").getAttribute("href").substr(1);
            const activeTabContent = document.getElementById(tabId);
            if (activeTabContent) {
              activeTabContent.parentElement.classList.add("active");
            }
          });
        });
      
        const options = document.querySelectorAll(".mobile-dropdown ul li a");
      
        if (window.innerWidth <= 991) {
          // Add click event listener to each option
          options.forEach((option) => {
            option.addEventListener("click", (event) => {
              event.preventDefault(); // Prevent default link behavior
      
              // Get the target section id from href
              const targetId = option.getAttribute("href").substring(1); // Remove '#'
              const targetSection = document.getElementById(targetId);
      
              // Remove 'active' class from all sections
              document.querySelectorAll(".services_wrap").forEach((section) => {
                section.classList.remove("active");
              });
      
              // Add 'active' class to the clicked section
              if (targetSection) {
                targetSection.classList.add("active");
              }
            });
          });
          const optionMenus=document.querySelectorAll(".mobile-dropdown");
          optionMenus.forEach((optionMenu) => {
              const selectBtn = optionMenu.querySelector(".quicktitle");
              const options = optionMenu.querySelectorAll("li");
              const sBtn_text = optionMenu.querySelector(".sub-sec-heading");
          
              selectBtn.addEventListener("click", () => {
                  optionMenus.forEach((menu) => {
                      if (menu !== optionMenu) {
                          menu.classList.remove("active");
                      }
                  });
                  optionMenu.classList.toggle("active");
              });
          
              options.forEach((option) => {
                  option.addEventListener("click", () => {
                      let selectedOption = option.querySelector("a").innerText;
                      sBtn_text.innerText = selectedOption;
                      optionMenu.classList.remove("active");
                  });
              });
          });
        }
    } catch (error) {
        console.warn("Warning!!")
    }
});
