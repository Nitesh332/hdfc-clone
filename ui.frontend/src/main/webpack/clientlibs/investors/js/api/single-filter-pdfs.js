import { createFileList } from "../html-strings/pdf-list"
import { createCustomRes } from "../res/custom-response"
import { createSelectOpts } from "../html-strings/normal-options"
import { getVideoAudio } from "../modals/get-video-audio"
import { investorPdfCommon} from "../data-layer-investor"

document.addEventListener('DOMContentLoaded', function () {

  var filterIds = document.querySelectorAll('[data-filter-id].single-filter')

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

      var filteredYearsArr = api.filterArr.filter(function (year, index) {
        return api.filterArr.indexOf(year) === index
      }).sort(function (a, b) {
        return b - a
      })

      var filterDD = document.querySelector('#' + api.filterId)

      var filterStr = createSelectOpts(filteredYearsArr)
      filterDD.innerHTML = filterStr

      var currYear = filterDD.value

      var renderContainer = document.querySelector('[data-render-id='+ api.renderId +'] .files-list-ul')

      var pdfStr = createFileList(api.pdfData[currYear])
      renderContainer.innerHTML = pdfStr
      getVideoAudio()
      investorPdfCommon('[data-render-id=' + api.renderId + ']')
      
      filterDD.addEventListener('change', function (event) {
        var yearVal = filterDD.value

        var pdfStr = createFileList(api.pdfData[yearVal])
        renderContainer.innerHTML = pdfStr
        getVideoAudio()
        investorPdfCommon('[data-render-id=' + api.renderId + ']')
      })
    })
  })

})