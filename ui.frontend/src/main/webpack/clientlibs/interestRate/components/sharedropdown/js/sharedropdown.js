import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

document.addEventListener("DOMContentLoaded", () => {
    const shareBtn = document.querySelectorAll(".share-btn");
    // const shareDropdown = document.querySelector(".sharedropdown");

    // if (shareBtn) {
    //     shareDropdown.classList.add("sharedropdown-hidden");

    //     shareBtn.addEventListener("click", (event) => {
    //         event.stopPropagation();
    //         shareDropdown.classList.toggle("sharedropdown-hidden");
    //     });

    //     document.addEventListener("click", (event) => {
    //         if (!shareDropdown.classList.contains("sharedropdown-hidden") && !shareDropdown.contains(event.target) && !shareBtn.contains(event.target)) {
    //             shareDropdown.classList.add("sharedropdown-hidden");
    //         }
    //     });
    // }
    if(shareBtn){
        shareBtn.forEach((ele)=>{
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

    //download pdf
    const downloadBtn = document.querySelectorAll(".download-btn");
    if (downloadBtn) {
        downloadBtn.forEach((ele)=>{
            ele.addEventListener("click", () => {
                const screenshotTarget = document.querySelector('#downloadWrap');
                const padding = 20; // Define your desired padding value
                html2canvas(screenshotTarget).then((canvas) => {
                    const imgData = canvas.toDataURL('image/png');
                    const pdf = new jsPDF({
                        unit: 'px',
                        format: [canvas.width + (padding * 2), canvas.height + (padding * 2)], // Adjust format with padding
                    });
    
                    pdf.addImage(imgData, 'PNG', padding, padding, canvas.width, canvas.height); // Add padding to x and y coordinates
                    pdf.save('downloadWrap.pdf');
                }).catch((error) => {
                    console.error('Error generating PDF:', error);
                });
            })
        })
    }
});