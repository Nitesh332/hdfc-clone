import { createAnnualReport } from "../html-strings/annual-report-item"
import { createSlickPdfList } from "../html-strings/pdf-list-slick"

export function renderAnnualReport(pdfObj, annualID, otherID, subsidiaryID) {
  if (pdfObj["Annual-Reports"].length > 0) {

    var pdfs = pdfObj["Annual-Reports"]
    annualID.style.display = 'block'

    var htmlStr = createAnnualReport(pdfs)

    annualID.querySelector('.cmp-container').innerHTML = htmlStr

  } else {
    annualID.style.display = 'none'
  }

  if (pdfObj["Other-Reports"].length > 0) {

    otherID.style.display = 'block'

    var pdfs = pdfObj["Other-Reports"]
    
    var htmlStr = createSlickPdfList(pdfs)

    otherID.querySelector('.cmp-text').innerHTML = htmlStr

  } else {
    otherID.style.display = 'none'
  }

  if (pdfObj["Subsidiaries-Annual-Report"].length > 0) {

    subsidiaryID.style.display = 'block'

    var pdfs = pdfObj["Subsidiaries-Annual-Report"]
    
    var htmlStr = createSlickPdfList(pdfs)

    subsidiaryID.querySelector('.cmp-text').innerHTML = htmlStr

  } else {
    subsidiaryID.style.display = 'none'
  }
} 