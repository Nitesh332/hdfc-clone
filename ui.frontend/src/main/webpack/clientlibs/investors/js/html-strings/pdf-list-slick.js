export function createSlickPdfList(arr) {
  var htmlStr = ''
  var ulStr = ''

  arr.forEach(function (pdf, index) {

    if ((index + 1) % 3 === 0) {
      ulStr += '<li class="' + pdf.type + '"><a href="' + pdf.pdfPath + '" target="_blank">' + pdf.title + '</a></li>'
      ulStr = '<ul>' + ulStr + '</ul>'
      htmlStr += ulStr
      ulStr = ''
    } else if (index === arr.length - 1) {
      ulStr += '<li class="' + pdf.type + '"><a href="' + pdf.pdfPath + '" target="_blank">' + pdf.title + '</a></li>'
      htmlStr += '<ul>' + ulStr + '</ul>'
    } else {
      ulStr += '<li class="' + pdf.type + '"><a href="' + pdf.pdfPath + '" target="_blank">' + pdf.title + '</a></li>'
    }
  })

  return htmlStr
}