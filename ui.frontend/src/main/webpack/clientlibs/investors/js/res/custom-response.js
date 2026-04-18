export function createCustomRes(arr, levelKey, type) {

  if (type === 'keyVal') {
    var resObj = {}
    var levelOneKeys = []

    arr.forEach(function (item) {
      var keyItem = item[levelKey]
      var lowerKey = keyItem.toLowerCase()
      levelOneKeys.push(lowerKey)
    })

    var uniqueKeys = levelOneKeys.filter(function (item, index) {
      return levelOneKeys.indexOf(item) === index
    })

    // Creating Dynamic key value structure for easy filtering
    uniqueKeys.forEach(function (item) {
      resObj[item] = []

      arr.forEach(function (pdf) {
        if (pdf[levelKey] === item.charAt(0).toUpperCase() + item.slice(1) || pdf[levelKey] === item) {
          if (pdf.type === 'other-links') {
            resObj[item].push({
              pdfPath: pdf.ctaLink,
              title: pdf.ctaText,
              name: pdf.name,
              type: pdf.type,
            })
          } else {
            resObj[item].push({
              pdfPath: pdf.dataPath,
              title: pdf.title,
              name: pdf.name,
              type: pdf.type,
            })
          }
        }
      })
    })

    return {
      resObj,
      filterArr: uniqueKeys
    }
  } else if (type === 'flat') {
    var resArr = []

    arr.forEach(function (pdf) {
      if (pdf.type === 'other-links') {
        resArr.push({
          pdfPath: pdf.ctaLink,
          title: pdf.ctaText,
          name: pdf.name,
          type: pdf.type,
        })
      } else {
        resArr.push({
          pdfPath: pdf.dataPath,
          title: pdf.title,
          name: pdf.name,
          type: pdf.type,
        })
      }
    })

    return { resArr }
  }
}