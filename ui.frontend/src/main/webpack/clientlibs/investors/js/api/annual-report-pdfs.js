import { createSliderFilter } from "../html-strings/slider-list"
import { genAnnualCustomRes } from "../res/annual-custom-response"
import { renderAnnualReport } from "../render/render-annual-reports"
import { initAnnualSlider } from "../annual-report-slider"
import { initInvestorSlider } from "../investor-tabs";
import { annualReportPdf } from "../data-layer-investor";
import { annualReportButton } from "../data-layer-investor";

document.addEventListener('DOMContentLoaded', function () {

  if (document.querySelector('[data-render-id=annual-pdfs]')) {

    var renderContainer = document.querySelector('[data-render-id]')
    var sliderFilterData = document.querySelector('[data-filter-id] .investor-tab-list')

    var annualRender = renderContainer.querySelector('#annual-reports')
    var otherRender = renderContainer.querySelector('#other-reports')
    var subsidiaryRender = renderContainer.querySelector('#subsidiaries-reports')

    var pdfPath = document.querySelector('[data-pdf-path]').dataset.pdfPath.replace('/content/dam/housingdevelopmentfinancecorp/pdf/', '')

    var apiUtility = window.apiUtility

    var path = {
      "type": pdfPath
    }

    apiUtility.relationsApiFn(path).then(function (res) {

      var responseData = JSON.parse(res).responseJson
      var pdfs = responseData[pdfPath].pdf

      var yearsArr = []
      pdfs.forEach(function (pdf) {
        yearsArr.push(pdf.level2)
      })

      var filteredArray = yearsArr.filter(function (item, index) {
        return yearsArr.indexOf(item) === index
      }).map(function (year) {
        if (year.includes('-')) {
          var splitArr = year.split('-')
          var newYearStr = splitArr[0] + '-' + splitArr[1]
          return newYearStr
        } else {
          return year
        }
      })

      filteredArray.sort(function (a, b) {
        var aSplit = a.split('-')[1]
        var bSplit = b.split('-')[1]

        return bSplit - aSplit
      })

      var resObj = genAnnualCustomRes(filteredArray, pdfs)

      if (sliderFilterData) {

        var sliderStr = createSliderFilter(filteredArray)
        sliderFilterData.innerHTML = sliderStr

        initInvestorSlider()
        annualReportPdf()
        annualReportButton()

        var slickSlides = document.querySelectorAll(".investor-tabs-wrap > .investor-tab-list .slider-tab");

        var investorList = document.querySelector(".investor-tabs-wrap > .investor-tab-list");
        var slickNext = document.querySelector('.investor-tabs-wrap > .investor-tab-list .slick-next')
        var slickPrev = document.querySelector('.investor-tabs-wrap > .investor-tab-list .slick-prev')

        if (slickSlides.length > 0) {
          slickSlides.forEach(function (slide) {

            if (slide.classList.contains('tab-active')) {
              var targetData = slide.dataset.target
              var pdfData = resObj[targetData]

              renderAnnualReport(pdfData, annualRender, otherRender, subsidiaryRender)
              initAnnualSlider()
              annualReportPdf()
              annualReportButton()
            }

            slide.addEventListener('click', function (e) {
              e.preventDefault()

              slickSlides.forEach(function (ele) {
                ele.classList.remove('slick-current');
                ele.classList.remove('tab-active');
              })

              slide.classList.add('slick-current')
              slide.classList.add('tab-active')

              var targetData = slide.dataset.target
              var pdfData = resObj[targetData]
              $('.annual-report-slider > .cmp-container .cmp-text').slick('unslick')
              renderAnnualReport(pdfData, annualRender, otherRender, subsidiaryRender)
              initAnnualSlider()
              annualReportPdf()
              annualReportButton()
            })
          })

          if (slickNext) {
            slickNext.addEventListener('click', function (event) {
              var targetData = investorList.querySelector('.slider-tab.tab-active').dataset.target
              var pdfData = resObj[targetData]

              $('.annual-report-slider > .cmp-container .cmp-text').slick('unslick')
              renderAnnualReport(pdfData, annualRender, otherRender, subsidiaryRender)
              initAnnualSlider()
              annualReportPdf()
              annualReportButton()
            })
          }

          if (slickPrev) {
            slickPrev.addEventListener('click', function (event) {

              var targetData = investorList.querySelector('.slider-tab.tab-active').dataset.target
              var pdfData = resObj[targetData]

              $('.annual-report-slider > .cmp-container .cmp-text').slick('unslick')
              renderAnnualReport(pdfData, annualRender, otherRender, subsidiaryRender)
              initAnnualSlider()
              annualReportPdf()
              annualReportButton()
            })
          }
        }
      }
    })
  }
})