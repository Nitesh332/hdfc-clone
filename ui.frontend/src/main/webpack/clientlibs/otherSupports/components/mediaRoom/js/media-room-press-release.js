document.addEventListener("DOMContentLoaded", function () {

    try {

        var newPDFSection = document.querySelectorAll(".news-pdf-section .btn-box");

        newPDFSection.forEach((pdfSec) => {
            var sharedropdownClone = pdfSec.closest(".news-pdf-section").querySelector(".sharedropdown");
            if (sharedropdownClone) {
                const dropdownClone = sharedropdownClone.cloneNode(true);
                pdfSec.appendChild(dropdownClone);
            }
        });

        const removeNextSiblings = (selector) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(row => {
                const nextSibling = row.nextElementSibling;
                if (nextSibling) {
                    nextSibling.remove();
                }
            });
        };

        removeNextSiblings(".news-pdf-section .pdf-board");
        removeNextSiblings(".news-pdf-section .state-report");
        removeNextSiblings(".news-pdf-section .report-swiper");


        var csrImactReport = document.querySelectorAll(".csr-projects .btn-box .social-share .icon-share");
        csrImactReport.forEach((impactReport) => {
            if (impactReport) {
                var sharedropdown = impactReport.closest(".csr-projects .btn-box").querySelector(".sharedropdown");
                impactReport.insertAdjacentElement("afterend", sharedropdown);
            }
        })


    } catch (error) {

    }

});


