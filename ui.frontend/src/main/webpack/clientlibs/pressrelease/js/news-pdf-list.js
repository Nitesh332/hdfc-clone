export function createNewsPdfList (arr) {

  var ulStrObj = {}
  
  var htmlStr = ''
  var ulStr = ''

  var pdfObj = {}

  var pdfFolderTitles = {}

  arr.forEach(function(pdf) {
    pdfObj[pdf.category] = []
  })

  arr.forEach(function (item) {
    if (item.type === 'other-links') {
      pdfObj[item.category].push({
        category: item.category,
        name: item.name,
        pdfPath: item.ctaLink,
        title: item.ctaText,
        type: item.type
      })  
    } else {
      pdfObj[item.category].push({
        category: item.category,
        name: item.name,
        pdfPath: item.pdfPath,
        title: item.title,
        type: item.type
      })
    }

    pdfFolderTitles[item.category] = item.folderTitle
  })

  var pdfCategories = Object.keys(pdfObj)

  pdfCategories.forEach(function(cat) {
    var pdfs = pdfObj[cat]
    var str = ''

    pdfs.forEach(function(pdf) {
      str += '<li><a href="' + pdf.pdfPath + '" target="_blank">' + pdf.title + '</a></li>'
    })

    ulStrObj[cat] = '<ul>'+ str +'</ul>'
  })

  pdfCategories.forEach(function(cat, index) {

    if ((index + 1) % 3 === 0) {
      ulStr += '<li>'+ pdfFolderTitles[cat] + ulStrObj[cat] +'</li>'
      ulStr = '<ul>' + ulStr + '</ul>'
      htmlStr += ulStr
      ulStr = ''
    } else if (index === pdfCategories.length - 1) {
      ulStr += '<li>'+ pdfFolderTitles[cat] + ulStrObj[cat] + '</li>'
      htmlStr += '<ul>' + ulStr + '</ul>'
    } else {
      ulStr += '<li>'+ pdfFolderTitles[cat] + ulStrObj[cat] +'</li>'
    }
  })

  return htmlStr
}