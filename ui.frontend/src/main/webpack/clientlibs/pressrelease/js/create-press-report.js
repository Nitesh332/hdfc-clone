export function createPressReport(arr) {
  var htmlStr = ''

  arr.forEach(function (pdf) {

    if (pdf.title.includes('Quarter')) {
      htmlStr += '<div class="container responsivegrid annual-report-item"><div class="cmp-container quarter-background"><div class="title"><div class="cmp-title"><h2 class="cmp-title__text">' + (pdf.title ? pdf.title : pdf.name) + '</h2></div></div><div class="anchor-btn"><div class="anchor-btn-wrap anchor-btn-row"><a href="' + pdf.pdfPath + '" class="anchor-btn-link white-border-download-btn" target="_blank" title="Download">Download</a></div></div></div></div>'
    } else {
      htmlStr += '<div class="container responsivegrid annual-report-item"><div class="cmp-container annual-background"><div class="title"><div class="cmp-title"><h2 class="cmp-title__text">' + (pdf.title ? pdf.title : pdf.name) + '</h2></div></div><div class="anchor-btn"><div class="anchor-btn-wrap anchor-btn-row"><a href="' + pdf.pdfPath + '" class="anchor-btn-link white-border-download-btn" target="_blank" title="Download">Download</a></div></div></div></div>'
    }
  })

  return htmlStr
}