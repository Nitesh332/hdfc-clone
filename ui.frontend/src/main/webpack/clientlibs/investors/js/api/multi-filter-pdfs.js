import { createFileList } from "../html-strings/pdf-list"
import { createCustomRes } from "../res/custom-response"
import { createSelectOpts } from "../html-strings/normal-options"
import { createMonthOpts } from "../html-strings/month-options"
import { getVideoAudio } from "../modals/get-video-audio"
import { investorPdfCommon} from "../data-layer-investor"

document.addEventListener('DOMContentLoaded', function () {

  var filterIds = document.querySelectorAll('[data-filter-id].multi-filter')

  var apiObj = []

  var apiUtility = window.apiUtility

  if (!filterIds.length > 0) return

  filterIds.forEach(function (id) {
    var filterId = id.dataset.filterId
    var renderId = id.closest('.pdf-data').querySelector('[data-render-id]').dataset.renderId
    var pdfPath = id.closest('.pdf-data').querySelector('[data-pdf-path]').dataset.pdfPath.replace('/content/dam/housingdevelopmentfinancecorp/pdf/', '')

    apiObj.push({
      dataPath: pdfPath,
      filterId: filterId,
      pdfData: null,
      filterArr: null,
      renderId: renderId
    })
  })

  apiObj.forEach(function (api) {

    var pathObj = {
      "type": api.dataPath
    }

    apiUtility.relationsApiFn(pathObj).then(function (res) {

      var responseData = JSON.parse(res).responseJson
      var pdfs = responseData[api.dataPath].pdf

      var customRes = createCustomRes(pdfs, 'level1', 'keyVal')

      api.pdfData = customRes.resObj
      api.filterArr = customRes.filterArr

      var staticMonths = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
      var yearsArr = []

      api.filterArr.forEach(function (item) {
        var splitArr = item.split('-')
        yearsArr.push(splitArr[1])
      })

      var filteredYearsArr = yearsArr.filter(function (year, index) {
        return yearsArr.indexOf(year) === index
      }).sort(function (a, b) {
        return b - a
      })

      var yearDD = document.querySelector('#years-' + api.filterId)
      var monthDD = document.querySelector('#months-' + api.filterId)

      var yearStr = createSelectOpts(filteredYearsArr)
      yearDD.innerHTML = yearStr

      var currYear = yearDD.value
      var currMonths = api.filterArr.filter(function (item) {
        return item.includes(currYear)
      }).map(function (mon) {
        return mon.split('-')[0].toLowerCase()
      }).sort(function (a, b) {
        var aIndex = staticMonths.indexOf(a.toLowerCase())
        var bIndex = staticMonths.indexOf(b.toLowerCase())
        
        return bIndex - aIndex
      })

      var currMonthStr = createMonthOpts(currMonths)
      monthDD.innerHTML = currMonthStr

      var targetVal = monthDD.value + '-' + yearDD.value
      var renderContainer = document.querySelector('[data-render-id='+ api.renderId +'] .files-list-ul')

      var pdfStr = createFileList(api.pdfData[targetVal])
      renderContainer.innerHTML = pdfStr
      getVideoAudio()
      investorPdfCommon('[data-render-id=' + api.renderId + ']')
      
      yearDD.addEventListener('change', function (event) {
        var yearVal = yearDD.value
        var availMonths = api.filterArr.filter(function (item) {
          return item.includes(yearVal)
        }).map(function (mon) {
          return mon.split('-')[0]
        }).sort(function (a, b) {
          var aIndex = staticMonths.indexOf(a)
          var bIndex = staticMonths.indexOf(b)

          return bIndex - aIndex
        })

        var monthStr = createMonthOpts(availMonths)
        monthDD.innerHTML = monthStr

        var targetVal = monthDD.value + '-' + yearDD.value
        
        var pdfStr = createFileList(api.pdfData[targetVal])
        renderContainer.innerHTML = pdfStr
        getVideoAudio()
        investorPdfCommon('[data-render-id=' + api.renderId + ']')
      })

      monthDD.addEventListener('change', function(event) {
        var targetVal = monthDD.value + '-' + yearDD.value

        var pdfStr = createFileList(api.pdfData[targetVal])
        renderContainer.innerHTML = pdfStr
        getVideoAudio()
        investorPdfCommon('[data-render-id=' + api.renderId + ']')
      })
    })
  })

})