import { createPressReport } from "./create-press-report"
import { createNewsPdfList } from "./news-pdf-list"

export function renderPressReport(pdfObj, annualID, newsId) {
  if (pdfObj["Annual-Reports"].length > 0) {

    var pdfs = pdfObj["Annual-Reports"]
    annualID.style.display = 'block'

    var htmlStr = createPressReport(pdfs)

    annualID.querySelector('.cmp-container').innerHTML = htmlStr

  } else {
    annualID.style.display = 'none'
  }

  if (pdfObj["News-and-Press"].length > 0) {

    newsId.style.display = 'block'

    var pdfs = pdfObj["News-and-Press"]
    
    var htmlStr = createNewsPdfList(pdfs)

    newsId.querySelector('.cmp-text').innerHTML = htmlStr

  } else {
    newsId.style.display = 'none'
  }
} 