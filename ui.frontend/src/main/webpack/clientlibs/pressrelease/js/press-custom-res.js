export function genPressCustomRes(arr, pdfData) {
  var resObj = {}
  arr.forEach(function (item) {
    resObj[item] = {
      "Annual-Reports": [],
      "News-and-Press": [],
    }

    pdfData.forEach(function (pdf) {

      if (pdf.level1.includes('annual-report') && pdf.level2 === item) {

        resObj[item]["Annual-Reports"].push({
          category: pdf.level1,
          pdfPath: pdf.dataPath,
          title: pdf.title,
          name: pdf.name,
          type: pdf.type,
        })

      } else if (pdf.level2.includes('news-and-press') && pdf.level3 === item) {

        resObj[item]["News-and-Press"].push({
          category: pdf.level1,
          pdfPath: pdf.dataPath,
          title: pdf.title,
          name: pdf.name,
          type: pdf.type,
          ctaText: pdf.ctaText,
          ctaLink: pdf.ctaLink,
          folderTitle: pdf.folderTitle
        })
      }
    })
  })

  return resObj
}