import { shareDrop } from "../../investor/js/regulatory-disclosure";
import { dateFormater, formatResponseData, sortAndFormatResponseData } from "../../investor/js/render";
import { shareWhatsApp, shareLinkedIn, shareTwitter } from "../../../../global/js/global";

export function renderQuarterlyTablePdf(data, triggeredBy) {
    var compData = JSON.parse(document.getElementById(triggeredBy).getAttribute('componentdata'));
    var result = formatResponseData(data);
    var tableData = sortAndFormatResponseData(result);
    var tableBody = document.getElementById('double-table-Body');

    tableBody.innerHTML = '';

    for (var year in tableData) {

        var yearData = tableData[year];
        for (var disclosure in yearData) {
            var disclosures = yearData[disclosure];
            var row = document.createElement('tr');
            var particularsCell = document.createElement('td');
            particularsCell.textContent = disclosure;
            row.appendChild(particularsCell);
            const quarters = ['q1-jan-mar', 'q2-apr-jun', 'q3-jul-sep', 'q4-oct-dec'];

            for (let i = 0; i < quarters.length; i++) {
                var cell = document.createElement('td');
                var currentDisclosure = Object.values(disclosures).flat().find(disclosure => disclosure.quarters === quarters[i]);
                if (currentDisclosure) {
                    if (currentDisclosure.pdfUrl) {
                        var link = document.createElement('a');
                        link.href = currentDisclosure.pdfUrl;
                        link.target = "_blank";
                        var ele;
                        if (currentDisclosure.pdfUrl.split('.')[1] == 'pdf') {
                            ele = document.createElement('img');
                            ele.src = currentDisclosure.pdfImage;
                            ele.alt = compData.pdfImageAltText;
                            ele.className = "pdf-icon";
                        } else {
                            ele = document.createElement('span');
                            ele.className = "icon-download2";
                        }
                        link.appendChild(ele);
                        cell.appendChild(link);
                    }
                } else {
                    cell.textContent = "-";
                }
                row.appendChild(cell);
            }
            tableBody.appendChild(row);
        }
    }
}

export function renderYearlyTablePdf(data, triggeredBy) {
    var compData = JSON.parse(document.getElementById(triggeredBy).getAttribute('componentdata'));
    var html = "";
    data.forEach(function (each) {
        var dateObj = dateFormater(each.date);
        var str = ` <div class="news-pdf-box">
                        <div class="date-box text-center">
                            <a href="${each.pdfUrl}"
                                target="${each.target ? '_blank' : '_self'}" class="fd-pdf-icon">
                                <img data-src="${each.pdfImage}" src="${each.pdfImage}"
                                    title="${compData.pdfImageAltText}"
                                    alt="${compData.pdfImageAltText}" loading="lazy"
                                    class="pdf-icon">
                                <span class="pdf-size">${each.pdfSize}</span>
                            </a>
                            <div class="pr-15">
                            ${each.pdfTitle ? `<p tabindex="0" class="news-text"> ${each.pdfTitle}</p> ` : ''}
                            </div>
                        </div>
                        <div class="news-content">
                        ${compData.social == 'false' ? `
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
                                <a href="${each.pdfUrl}"
                                    aria-label="${each.disablePdfDownload == 'true' ? 'View' : 'Download'} ${each.pdfTitle}, File Format: ${each.disablePdfDownload == 'true' ? 'Video' : 'PDF'} ${each.pdfSize ? ', File Size: ' + each.pdfSize : ''}"
                                    target="${compData.target == 'true' ? '_blank' : '_self'}"
                                    class="all-btn download-btn" ${each.disablePdfPreview == 'true' ? 'disabled' : ''}>
                                    <span class="report-icon icon-share-external"></span>
                                </a>
                                ` : ''}
                            </div>
                            ` : ''}
                        </div>
                        ${compData.social == 'true' ? `
                            <a href="${each.pdfUrl}" aria-label="${compData.ctaText}" download=""
                                target="_blank" class="btn btn-primary">${compData.ctaText}<span
                                    class="icon-right icon-arrow-right-bold"></span></a>
                    `: ''}
                    </div>`
        html += str;
    })
    document.getElementById(triggeredBy).closest(".investorTable").querySelector('.annualNewsRow').innerHTML = html;
    shareDrop(document.querySelector('#' + triggeredBy));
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
        document.querySelectorAll(".shareInstagram")?.forEach(function (selector) {
            selector?.setAttribute("href", "https://www.instagram.com");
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

    }, 200)
}

