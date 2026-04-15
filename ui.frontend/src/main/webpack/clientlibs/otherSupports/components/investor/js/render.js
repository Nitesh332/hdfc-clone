import { shareDrop } from "./regulatory-disclosure";
import { shareWhatsApp, shareLinkedIn, shareTwitter } from "../../../../global/js/global";
export function renderYearlyPdf(data, triggeredBy) {
    var compData = JSON.parse(document.getElementById(triggeredBy).getAttribute('componentData'));
    var html = ""
    if (compData.pdfType == 'blueBoxPdf') {
        data.forEach(function (each) {
            var dateObj = dateFormater(each.date);
            var str = `<div class="news-pdf-box">
            <div class="date-box text-center">
                <p class="news-date">${dateObj.day}</p>
                <div><span class="news-month">${dateObj.month}</span>
                    <span class="news-year">${dateObj.year}</span>
                </div>
            </div>
            <div class="news-content">
                <div class="pr-15">
                    ${each.pdfTitle ? `<p tabindex="0" class="news-text">${each.pdfTitle}</p></span>` : ''}
                </div>
                <div class="btn-box social-content-wrapper">
                ${each.isPdfDowloadable ? `
                    <a href="${each.pdfUrl}" class="all-btn download-btn"
                       aria-label="Download ${each.pdfTitle}, File Format: ${each.disablePdfDownload == 'true' ? 'Video' : 'PDF'} ${each.pdfSize ? ', File Size: ' + each.pdfSize : ''}"
                       ${each.isPdfDowloadable ? 'download' : ''}
                       ${each.disablePdfDownload == 'true' ? 'disabled' : ''}>
                        <span class="icon-download2"></span>
                    </a>
                    ` : ''}
                    ${each.isSocialShareable ? `
                    <a class="all-btn share-box social-share social-share-links" ${each.disableSocialShare == 'true' ? 'disabled' : ''}
                       aria-label="Share ${each.pdfTitle}, File Format: ${each.disablePdfDownload == 'true' ? 'Video' : 'PDF'} ${each.pdfSize ? ', File Size: ' + each.pdfSize : ''}">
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
                    ${each.isPreviewAvaliable ? `
                    <a aria-label="${each.disablePdfDownload == 'true' ? 'View' : 'Download'} ${each.pdfTitle}, File Format: ${each.disablePdfDownload == 'true' ? 'Video' : 'PDF'} ${each.pdfSize ? ', File Size: ' + each.pdfSize : ''}" href="${each.pdfUrl}" target="${compData.target == 'true' ? '_blank' : '_self'}"
                        class="all-btn download-btn" ${each.disablePdfPreview == 'true' ? 'disabled' : ''}>
                        <span class="report-icon icon-share-external"></span>
                    </a>
                    ` : ''}
                </div>
            </div>
            </div>`;

            html += str;
        })

        document.querySelector('#' + triggeredBy).nextElementSibling.innerHTML = html;
        // document.querySelector('.blue-box-news').innerHTML = html;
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
            document.querySelectorAll(".handlePrint")?.forEach(function (selector) {
                selector.addEventListener("click", function (e) {
                    e.preventDefault();
                    e.stopPropagation();
                    printPage();
                    e.target.closest(".sharedropdown")?.classList?.remove("show");
                });
            });
        }, 200)

    } else if (compData.pdfType == 'table') {
        var result = formatResponseData(data);
        var tableData = sortAndFormatResponseData(result);
        var tableBody = document.getElementById('table-body');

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
    } else if (compData.pdfType == 'pdflist') {
        data.forEach(function (each) {
            var dateObj = dateFormater(each.date);
            var str = ` <div class="news-pdf-box">
                        <div class="date-box text-center">
                            <img data-src="${each.pdfImage}"
                                src="${each.pdfImage}"
                                title="${compData.pdfImageAltText}"
                                alt="${compData.pdfImageAltText}"
                                loading="lazy"
                                class="lazy pdf-icon">
                            <span
                                class="pdf-size">${each.pdfSize}</span>
                        </div>


                        <div class="news-content">
                            <div class="pr-15">
                            ${each.pdfTitle ? `
                                <span class="news-text">${each.pdfTitle}</span>
                            ` : ''}
                            </div>
                            <div
                                class="btn-box social-content-wrapper">
                                ${each.isPdfDowloadable == 'true' ? `
                                <a href="${each.pdfUrl}"
                                    aria-label="Download ${each.pdfTitle}, File Format: ${each.disablePdfDownload == 'true' ? 'Video' : 'PDF'} ${each.pdfSize ? ', File Size: ' + each.pdfSize : ''}"
                                    class="all-btn download-btn" ${each.isPdfDowloadable ? 'download' : ''} ${each.disablePdfDownload == 'true' ? 'disabled' : ''}>
                                    <span class="icon-download2"></span>
                                </a>
                                ` : ''}
                                ${each.isSocialShareable == 'true' ? `
                                <a class="all-btn share-box social-share social-share-links" ${each.disableSocialShare == 'true' ? 'disabled' : ''}
                                    aria-label="Share ${each.pdfTitle}, File Format: ${each.disablePdfDownload == 'true' ? 'Video' : 'PDF'} ${each.pdfSize ? ', File Size: ' + each.pdfSize : ''}">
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
                                <a "${each.disablePdfDownload == 'true' ? 'View' : 'Download'} ${each.pdfTitle}, File Format: ${each.disablePdfDownload == 'true' ? 'Video' : 'PDF'} ${each.pdfSize ? ', File Size: ' + each.pdfSize : ''}" 
                                    href="${each.pdfUrl}"
                                    target="${compData.target == 'true' ? '_blank' : '_self'}"
                                    class="all-btn download-btn" ${each.disablePdfPreview == 'true' ? 'disabled' : ''}>
                                    <span class="report-icon icon-share-external"></span>
                                </a>
                                ` : ''}
                            </div>
                        </div>
                    </div>`
            html += str;
        })
        document.querySelector('.news-pdfList').innerHTML = html;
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
}


export var formatResponseData = (data) => {
    var formattedData = {};
    data.forEach(item => {
        var year = item.years;
        var quarter = item.quarters.replace(/-/g, ' ').toUpperCase();
        var particularTile = item.particularTile
        if (!formattedData[year]) {
            formattedData[year] = {};
        }
        if (!formattedData[year][particularTile]) {
            formattedData[year][particularTile] = [];
        }
        if (!formattedData[year][particularTile][quarter]) {
            formattedData[year][particularTile][quarter] = [];
        }
        formattedData[year][particularTile][quarter].push({
            months: item.months,
            date: item.date,
            pdfUrl: item.pdfUrl,
            pdfSize: item.pdfSize,
            description: item.description,
            ctaText: item.ctaText,
            dateFormatType: item.dateFormatType,
            description: item.description,
            disablePdfDownload: item.disablePdfDownload,
            disablePdfPreview: item.disablePdfPreview,
            disableSocialShare: item.disableSocialShare,
            isPdfDowloadable: item.isPdfDowloadable,
            isPreviewAvaliable: item.isPreviewAvaliable,
            isSocialShareable: item.isSocialShareable,
            pdfImage: item.pdfImage,
            pdfImageAltText: item.pdfImageAltText,
            pdfTitle: item.pdfTitle,
            quarters: item.quarters,
            target: item.target,
            years: item.years,
            particularTile: item.particularTile,
            particulars: item.particulars

        });
    });

    return formattedData;
};
export var sortAndFormatResponseData = (data) => {
    var quarterOrder = {
        "q1-jan-mar": 1,
        "q2-apr-jun": 2,
        "q3-jul-sep": 3,
        "q4-oct-dec": 4
    };
    var formattedData = {};
    for (var year in data) {
        formattedData[year] = {};
        for (var particular in data[year]) {
            formattedData[year][particular] = data[year][particular].sort((a, b) => {
                return quarterOrder[a.months] - quarterOrder[b.months];
            });
        }
    }
    return formattedData;
};
export function dateFormater(date) {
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