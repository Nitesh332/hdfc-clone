import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

document.addEventListener("DOMContentLoaded", () => {
    const shareBtn = document.querySelectorAll(".share-btn");

    if (shareBtn) {
        shareBtn.forEach((ele) => {
            const shareDropdown = ele.nextElementSibling;
            shareDropdown.classList.add("sharedropdown-hidden");
            ele.addEventListener("click", (event) => {
                event.stopPropagation();
                shareDropdown.classList.toggle("sharedropdown-hidden");
            });
            document.addEventListener("click", (event) => {
                if (!shareDropdown.classList.contains("sharedropdown-hidden") && !shareDropdown.contains(event.target) && !ele.contains(event.target)) {
                    shareDropdown.classList.add("sharedropdown-hidden");
                }
            });
        })
    }
    function forceLoadLozadImages(callback) {
        const lozadImages = document.querySelectorAll('.interestRate img.lozad');
        lozadImages.forEach(img => {
            const dataSrc = img.getAttribute('data-src');
            if (dataSrc && !img.src) {
                img.src = dataSrc;
                img.onload = () => {
                    img.setAttribute('data-loaded', 'true');
                    if (typeof callback === 'function') callback();
                };
            } else {
                if (typeof callback === 'function') callback();
            }
        });
    }
    //download pdf
    const downloadBtn = document.querySelectorAll(".download-btn");
    if (downloadBtn) {
        downloadBtn.forEach((ele) => {
            ele.addEventListener("click", () => {
                forceLoadLozadImages(() => {

                    const aosElements = document.querySelectorAll("[data-aos]");
                    aosElements.forEach((element) => {
                        element.removeAttribute("data-aos");
                        element.removeAttribute("data-aos-duration");
                        element.removeAttribute("data-aos-delay");
                        element.removeAttribute("data-aos-offset");
                        element.removeAttribute("data-aos-once");
                        element.style.opacity = ""; // Reset opacity
                        element.style.transform = ""; // Reset transformations
                        // Reset any other styles as needed
                    });
                    const screenshotTarget = document.querySelector('#downloadWrap');
                    const padding = 20;

                    // Slight delay to ensure image is loaded
                    setTimeout(() => {
                        html2canvas(screenshotTarget, { useCORS: true }).then((canvas) => {
                            const imgData = canvas.toDataURL('image/png');
                            const pdf = new jsPDF({
                                unit: 'px',
                                format: [canvas.width + (padding * 2), canvas.height + (padding * 2)],
                            });

                            pdf.addImage(imgData, 'PNG', padding, padding, canvas.width, canvas.height);
                            pdf.save('downloadWrap.pdf');
                        }).catch((error) => {
                            console.error('Error generating PDF:', error);
                        });
                    }, 50); // adjust if needed
                });
            });
        });
    }
});
