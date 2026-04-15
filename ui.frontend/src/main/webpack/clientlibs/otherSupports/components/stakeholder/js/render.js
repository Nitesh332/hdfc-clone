import { dateFormater } from "../../investor/js/render";
import { shareWhatsApp, shareLinkedIn, shareTwitter } from "../../../../global/js/global";

export function renderPdfBoard(mainData, triggeredBy) {
    var html = "", data = [];
    var compData = JSON.parse(triggeredBy.parentElement.previousElementSibling.getAttribute('compData'));
    if (triggeredBy.classList.contains('loaded')) {
        triggeredBy.classList.remove('loaded');
        triggeredBy.classList.add('not-loaded');
        triggeredBy.firstChild.textContent = compData.viewLessCta;
        data = mainData;
    } else {
        triggeredBy.classList.add('loaded');
        triggeredBy.classList.remove('not-loaded');
        triggeredBy.firstChild.textContent = compData.viewMoreCta;
        data = mainData.slice(0, compData.numberOfPdf)
    }
    triggeredBy.parentElement.previousElementSibling.innerHTML = '';
    data.forEach(function (each) {
        var dateObj = dateFormater(each.date)
        var str = `<div class="news-pdf-box">
                    ${each.pdfImage && compData.blueBoxCnt == 'false' ? `
                        <div tabindex="0" class="date-box text-center">
                            ${compData.blueBoxCnt == 'false' && each.pdfImage ? `
                                <img ${each.pdfImage ? `data-src="${each.pdfImage}"` : ''}  ${each.pdfImage ? `src="${each.pdfImage}"` : ''}
                                        ${compData.pdfImageAltText ? `title="${compData.pdfImageAltText}"` : ''} ${compData.pdfImageAltText ? `alt="${compData.pdfImageAltText}" ` : ''}
                                        loading="lazy" class="pdf-icon">
                            ` : ''}
                            ${compData.blueBoxCnt == 'false' && each.pdfSize ? ` 
                                <span class="pdf-size">${each.pdfSize}</span>
                                ` : ''}
                            </div>
                    ` : ''}

                        ${compData.blueBoxCnt == 'true' ? `
                            <div tabindex="0" class="date-box text-center">
                                ${dateObj.day ? `<p class="news-date">${dateObj.day}</p>` : ''}
                                <div>${dateObj.month ? `<span class="news-month">${dateObj.month}</span>` : ''}
                                ${dateObj.year ? `<span class="news-year">${dateObj.year}</span>` : ''}
                                </div>
                            </div>
                                ` : "" }

                        <div class="news-content">
                            <div class="pr-15">
                            ${compData.blueBoxCnt == 'false' || compData.blueBoxCnt == 'false' ? `
                                <span tabindex="0" class="source">${dateObj.day ? dateObj.day : ''} ${dateObj.month ? dateObj.month : ''} ${dateObj.year ? dateObj.year : ''}</span>
                            ` : ''}
                                ${each.pdfTitle ? `<p tabindex="0" class="news-text">${each.pdfTitle}</p>` : ''}
                                ${compData.blueBoxCnt == 'true' && each.description ? `
                                    <span tabindex="0" class="source">${each.description}</span>
                                `
                                    : ""
                                }
                            </div>
                            ${
                              compData.socialShareBox == "false"
                                ? `
                                <div class="btn-box social-content-wrapper">
                                        ${each.isPdfDowloadable == 'true' ? `
                                        <a  aria-label="Download ${each.pdfTitle}, File Format: ${each.disablePdfDownload == 'true' ? 'Video' : 'PDF'} ${each.pdfSize ? ', File Size: ' + each.pdfSize : ''}"
                                            href="${each.pdfUrl}"
                                            class="all-btn download-btn" ${each.isPdfDowloadable ? 'download' : ''} ${each.disablePdfDownload == 'true' ? 'disabled' : ''}>
                                            <span class="icon-download2"></span>
                                        </a>
                                        ` : ''}
                                        ${each.isSocialShareable == 'true' ? `
                                    <a aria-label="Share ${each.pdfTitle}, File Format: ${each.disablePdfDownload == 'true' ? 'Video' : 'PDF'} ${each.pdfSize ? ', File Size: ' + each.pdfSize : ''}"
                                        class="all-btn share-box social-share media-social-share-links social-share-links" ${each.disableSocialShare == 'true' ? 'disabled' : ''}>
                                        <span class="icon-share"></span>
                                    </a>
                                    <div class="sharedropdown">
                                        <ul class="list-share">
                                        ${compData.whatsappUrl ? `
                                        <li>
                                            <a aria-label="whatsapp link" class=" ${compData.whatsappUrl}" href="">
                                                <span class="icon icon-whatsapp-filled"></span>
                                            </a>
                                        </li>
                                        ` : ''}
                                        ${compData.linkedinUrl ? `
                                        <li>
                                            <a aria-label="linkedin link" class=" ${compData.linkedinUrl}" href="">
                                                <span class="icon icon-linkedin"></span>
                                            </a>
                                        </li>
                                        ` : ''}
                                        ${compData.twitterXUrl ? `
                                        <li>
                                            <a aria-label="twitterX link" class="${compData.twitterXUrl}">
                                                <span class="icon icon-twitter-square"></span>
                                            </a>
                                        </li>
                                        ` : ''}
                                        ${compData.printUrl ? `
                                        <li>
                                            <a aria-label="print" class="${compData.printUrl}" >
                                                <span class="icon icon-print"></span>
                                            </a>
                                        </li>
                                        ` : ''}
                        
                                        </ul>
                                    </div>
                                        ` : ''}
                                        ${each.isPreviewAvaliable == 'true' ? `
                                        <a aria-label="${each.disablePdfDownload == 'true' ? 'View' : 'Download'} ${each.pdfTitle}, File Format: ${each.disablePdfDownload == 'true' ? 'Video' : 'PDF'} ${each.pdfSize ? ', File Size: ' + each.pdfSize : ''}" 
                                            href="${each.pdfUrl}"
                                            target="${compData.target == 'true' ? '_blank' : '_self'}"
                                            class="all-btn download-btn" ${each.disablePdfPreview == 'true' ? 'disabled' : ''}>
                                            <span class="report-icon icon-share-external"></span>
                                        </a>
                                        `
                                            : ""
                                        }
                                </div>
                            `
                                : ""
                            }
                        </div>
                        ${compData.socialShareBox == 'true' ? `
                            <a ${each.pdfUrl ? `href="${each.pdfUrl}"` : ''} ${compData.ctaText ? `aria-label="${compData.ctaText}"` : ''}
                                target="_blank" class="btn btn-primary pdf-board-viewall" ${compData.ctaText ? `data-labeltext="${compData.ctaText}"` : ''}>${compData.ctaText ? `${compData.ctaText}` : ''}<span
                                    class="icon-right icon-arrow-right-bold"></span></a>
                        ` : ''}
                        </div>`;
        html += str;
    })
    triggeredBy.parentElement.previousElementSibling.innerHTML = html;
    var shareButtons = triggeredBy.parentElement.previousElementSibling.querySelectorAll('.social-share-links');
    shareButtons.forEach(function (shareButton) {
        shareButton.removeEventListener("click", triggerShareDropdown);
        shareButton.addEventListener("click", triggerShareDropdown);
        function triggerShareDropdown(event) {
            event.preventDefault();
            var dropdown = shareButton.closest(".social-content-wrapper");
            if (dropdown) {
                dropdown = dropdown.querySelector(".sharedropdown");
                dropdown.classList.toggle("show");
            }
        }
      });
    window.addEventListener("click", function (event) {
        var shareButtons = document.querySelectorAll('.social-share-links');
        shareButtons.forEach(function (shareButton) {
            var dropdown = shareButton.parentElement.closest(".social-content-wrapper");
            if (dropdown) {
                dropdown = dropdown.querySelector(".sharedropdown");
                if (dropdown && dropdown.classList.contains("show") && !shareButton.contains(event.target) && !dropdown.contains(event.target)) {
                    dropdown.classList.remove("show");
                }
            };

        });
    });
    setTimeout(() => {
        document.querySelectorAll(".shareWhatsApp")?.forEach(function (selector) {
            if (window.innerWidth <= 768) {
                selector?.setAttribute("href", "https://wa.me/?text=");
            }
            else {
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
        document.querySelectorAll(".handlePrint")?.forEach(function (selector) {
            selector.addEventListener("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                printPage();
                e.target.closest(".sharedropdown")?.classList?.remove("show");
            });
        });

    }, 200)
}
