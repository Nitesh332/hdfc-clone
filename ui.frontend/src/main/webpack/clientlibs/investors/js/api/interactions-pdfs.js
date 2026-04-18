import { createSliderFilter } from "../html-strings/slider-list"
import { createFileList } from "../html-strings/pdf-list"
import { initInvestorSlider } from "../investor-tabs"
import { getVideoAudio } from "../modals/get-video-audio"
import { createCustomRes } from "../res/custom-response"
import { investorPdfCommon} from "../data-layer-investor"

document.addEventListener('DOMContentLoaded', function () {

  if (document.querySelector('[data-render-id=render-interactions-pdfs]')) {
    var renderContainer = document.querySelector('[data-render-id] .files-list-ul')
    var sliderFilterData = document.querySelector('[data-filter-id] .investor-tab-list')

    var pdfPath = document.querySelector('[data-pdf-path]').dataset.pdfPath.replace('/content/dam/housingdevelopmentfinancecorp/pdf/', '')

    var apiUtility = window.apiUtility

    var path = {
      "type": pdfPath
    }

    apiUtility.relationsApiFn(path).then(function (res) {

      var responseData = JSON.parse(res).responseJson
      var pdfs = responseData[pdfPath].pdf

      var customRes = createCustomRes(pdfs, 'level1', 'keyVal')
      var resObj = customRes.resObj
      var filterArr = customRes.filterArr.sort(function(a, b) {
        return Number(b) - Number(a)
      });

      // Filtering logic for financial pdfs
      if (sliderFilterData) {
        var sliderStr = createSliderFilter(filterArr)

        sliderFilterData.innerHTML = sliderStr
        initInvestorSlider()

        var slickSlides = document.querySelectorAll(".investor-tabs-wrap > .investor-tab-list .slider-tab");

        var investorList = document.querySelector(".investor-tabs-wrap > .investor-tab-list");
        var slickNext = document.querySelector('.investor-tabs-wrap > .investor-tab-list .slick-next')
        var slickPrev = document.querySelector('.investor-tabs-wrap > .investor-tab-list .slick-prev')

        if (slickSlides.length > 0) {
          slickSlides.forEach(function (slide) {

            if (slide.classList.contains('tab-active')) {
              var targetData = slide.dataset.target
              var pdfList = createFileList(resObj[targetData])
              renderContainer.innerHTML = pdfList

              getVideoAudio()
              investorPdfCommon(null)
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
              var pdfList = createFileList(resObj[targetData])

              renderContainer.innerHTML = pdfList

              getVideoAudio()
              investorPdfCommon(null)
            })
          })

          if (slickNext) {
            slickNext.addEventListener('click', function(event) {
            
              var targetData = investorList.querySelector('.slider-tab.tab-active').dataset.target
              var pdfList = createFileList(resObj[targetData])
              renderContainer.innerHTML = pdfList
  
              getVideoAudio()
              investorPdfCommon(null)
            })
          }

          if (slickPrev) {
            slickPrev.addEventListener('click', function(event) {
  
              var targetData = investorList.querySelector('.slider-tab.tab-active').dataset.target
              var pdfList = createFileList(resObj[targetData])
              renderContainer.innerHTML = pdfList
  
              getVideoAudio()
              investorPdfCommon(null)
            })
          }
        }
      }

    })
  }
})