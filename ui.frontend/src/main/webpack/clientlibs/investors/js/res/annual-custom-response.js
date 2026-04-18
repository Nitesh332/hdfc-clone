export function genAnnualCustomRes(arr, pdfData) {
  var resObj = {}
  arr.forEach(function (item) {
    resObj[item] = {
      "Annual-Reports": [],
      "Other-Reports": [],
      "Subsidiaries-Annual-Report": [],
    }

    pdfData.forEach(function (pdf) {
      if (pdf.level2.includes('-')) {
        var invertArr = pdf.level2.split('-')
        var invertStr = invertArr[0] + '-' + invertArr[1]

        if (invertStr === item) {
          if (/subsidiaries/i.test(pdf.level1)) {

            resObj[item]["Subsidiaries-Annual-Report"].push({
              category: pdf.level1,
              pdfPath: pdf.dataPath,
              title: pdf.title,
              name: pdf.name,
              type: pdf.type,
            })

          } else if (/other/i.test(pdf.level1)) {

            resObj[item]["Other-Reports"].push({
              category: pdf.level1,
              pdfPath: pdf.dataPath,
              title: pdf.title,
              name: pdf.name,
              type: pdf.type,
            })

          } else {

            resObj[item]["Annual-Reports"].push({
              category: pdf.level1,
              pdfPath: pdf.dataPath,
              title: pdf.title,
              name: pdf.name,
              type: pdf.type,
              ctaText: pdf.ctaText,
              ctaLink: pdf.ctaLink,
            })
          }
        }
      }
    })
  })
  
  return resObj
}