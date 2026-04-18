export function createAnnualReport(arr) {
  var htmlStr = ''
  arr.forEach(function (pdf) {
    var btnsStr = ''

    if (pdf.type !== 'other-links') {

      arr.forEach(function (item) {
        if (item.type === 'other-links' && item.category === pdf.category) {
          btnsStr += '<a href="' + item.ctaLink + '" class="anchor-btn-link white-border-arrow-btn" target="_blank" title="Digital Annual Report">' + item.ctaText + '</a>'
        }
      })

      htmlStr += '<div class="container responsivegrid annual-report-item"><div class="cmp-container" style="background-color:#00334e;"><div class="title"><div class="cmp-title"><h2 class="cmp-title__text">' + (pdf.title ? pdf.title : pdf.name) + '</h2></div></div><div class="anchor-btn"><div class="anchor-btn-wrap anchor-btn-row">' + btnsStr + '<a href="' + pdf.pdfPath + '" class="anchor-btn-link download-btn" target="_blank" title="Download">Download</a></div></div></div></div>'
    }
  })

  return htmlStr
}