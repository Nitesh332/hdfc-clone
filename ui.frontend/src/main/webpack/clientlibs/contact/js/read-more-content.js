document.addEventListener("DOMContentLoaded",function()
{
    try {
        const readMoreButtons = document.querySelectorAll(".rm-link");
        readMoreButtons.forEach((button) => {
        button.addEventListener("click", toggleReadMore);
        });
    } catch (error) {
        void error
    }
       
})
function toggleReadMore(event) {
    try {
        event.preventDefault();
        const content = event.currentTarget.closest('.read-more-wrapper').querySelector(".main-content");
        content?.classList.toggle("expanded-content");
        event.target.textContent = content.classList.contains("expanded-content")
          ? "Read Less"
          : "Read More";
    } catch (error) {
        void error
    }
}   