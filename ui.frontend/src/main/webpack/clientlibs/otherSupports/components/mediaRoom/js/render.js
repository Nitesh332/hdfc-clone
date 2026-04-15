import { shareDrop } from "../../investor/js/regulatory-disclosure";
import { datalayerFunc } from "./datalayer";
import { shareWhatsApp, shareLinkedIn, shareTwitter } from "../../../../global/js/global";
export function renderPdf(data, triggeredBy) {
    var compData = JSON.parse(document.getElementById(triggeredBy).nextElementSibling.getAttribute('componentData'));

    var html = ""
    data.forEach(function (each) {
        var dateObj = dateFormater(each.date)
        var str = `<div class="news-pdf-box">
                                <div tabindex="0" class="date-box text-center">
                                ${compData.boxType == 'withIcon' || compData.boxType == 'withImg' ? `
                                    <img data-src="${compData.customPdfImage ? compData.pdfImageTest : each.pdfImage}" src="${compData.customPdfImage ? compData.pdfImageTest : each.pdfImage}"
                                         title="${compData.pdfImageAltText}" alt="${compData.pdfImageAltText}" 
                                         loading="lazy" class="pdf-icon">
                                ` : ''}
                                ${compData.boxType == 'withIcon' ? ` 
                                    <span class="pdf-size">${each.pdfSize}</span>
                                    ` : ''}
                                ${compData.boxType == 'withoutIcon' && dateObj.day && dateObj.month && dateObj.year ? `
                                        <p class="news-date">${dateObj.day}</p>
                                        <div><span class="news-month">${dateObj.month}</span><span
                                                class="news-year">${dateObj.year}</span>
                                        </div>
                                    ` : ''}
                                </div>
                                <div class="news-content">
                                    <div class="pr-15">
                                    ${compData.boxType == 'withIcon' && dateObj.day && dateObj.month && dateObj.year || compData.boxType == 'withImg' ? `
                                        <span tabindex="0" class="source">${dateObj.day} ${dateObj.month} ${dateObj.year}</span>
                                    ` : ''}
                                        <p tabindex="0" class="news-text">${each.pdfTitle}</p>
                                        ${compData.boxType == 'withoutIcon' ? `
                                            <span tabindex="0" class="source">${each.description}</span>
                                        ` : ''}
                                    </div>
                                    ${compData.socialShareBox == 'false' ? `
                                        <div class="btn-box social-content-wrapper">
                                             ${each.isPdfDowloadable == 'true' ? `
                                                <a href="${each.pdfUrl}"
                                                    aria-label="Download ${each.pdfTitle}, File Format: ${each.disablePdfDownload == 'true' ? 'Video' : 'PDF'} ${each.pdfSize ? ', File Size: ' + each.pdfSize : ''}"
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
                                                ` : ''}
                                        </div>
                                    ` : ''}
                                </div>
                                ${compData.socialShareBox == 'true' ? `
                                    <a href="${each.pdfUrl}" aria-label="${compData.ctaText}"
                                        target="_blank" class="btn btn-primary" data-labeltext="${compData.ctaText}">${compData.ctaText}<span
                                            class="icon-right icon-arrow-right-bold"></span></a>
                                ` : ''}
                            </div>`
        html += str;
    })
    if (data.length == 0) {
        html = `<p class="no-data">${compData.noDataMessage}</p>`
    }
    document.querySelector('#' + triggeredBy).nextElementSibling.innerHTML = html;
    shareDrop(document.querySelector('#' + triggeredBy));
    datalayerFunc(document.querySelector('#' + triggeredBy));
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

function dateFormater(date) {
    var [year, month, day] = date.split('-');
    month = parseInt(month, 10) - 1;
    var monthAbbrivations = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var monthAbr = monthAbbrivations[month];
    return {
        "year": year,
        "month": monthAbr,
        "day": day
    }
}