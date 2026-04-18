import { genPressCustomRes } from "./press-custom-res";
import { createSelectOpts } from "../../investors/js/html-strings/normal-options";
import { renderPressReport } from "./render-press-report";
import { initAnnualSlider } from "../../investors/js/annual-report-slider";

document.addEventListener('DOMContentLoaded', function () {

  if (document.querySelector('[data-render-id=press-pdfs]')) {

    var filterId = document.querySelector('[data-filter-id]')

    var renderContainer = document.querySelector('[data-render-id]')

    var pressRender = renderContainer.querySelector('#press-reports')
    var newsRender = renderContainer.querySelector('#news-reports')

    var pdfPath = document.querySelector('[data-pdf-path]').dataset.pdfPath.replace('/content/dam/housingdevelopmentfinancecorp/pdf/', '')

    var apiUtility = window.apiUtility

    var path = {
      "type": pdfPath
    }

    apiUtility.relationsApiFn(path).then(function (res) {

      var responseData = JSON.parse(res).responseJson
      var pdfs = responseData[pdfPath].pdf

      var yearFilter = filterId.querySelector('.pdf-single-filter')

      var years = []
      pdfs.forEach(function(pdf) {
        if (Number(pdf.level2)) years.push(pdf.level2)
      })

      var filteredYears = years.filter(function (item, index) {
          return years.indexOf(item) === index
      }).sort(function(a, b) {
        return Number(b) - Number(a)
      })

      var resObj = genPressCustomRes(filteredYears, pdfs)

      if (yearFilter) {
        var yearStr = createSelectOpts(filteredYears)
        yearFilter.innerHTML = yearStr
      }

      var targetData = yearFilter.value
      var pdfData = resObj[targetData]

      renderPressReport(pdfData, pressRender, newsRender)
      initAnnualSlider()

      yearFilter.addEventListener('change', function(event) {
        var targetData = yearFilter.value
        var pdfData = resObj[targetData]

        $('.annual-report-slider > .cmp-container .cmp-text').slick('unslick')
        renderPressReport(pdfData, pressRender, newsRender)
        initAnnualSlider()
      })
    })
  }
})