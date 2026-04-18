import { createFileList } from "../html-strings/pdf-list"
import { createCustomRes } from "../res/custom-response"
import { getVideoAudio } from "../modals/get-video-audio"
import { investorPdfCommon} from "../data-layer-investor"

document.addEventListener('DOMContentLoaded', function () {

  var renderIds = document.querySelectorAll('[data-render-id].unfiltered-pdfs')

  var apiObj = []

  var apiUtility = window.apiUtility

  if (!renderIds.length > 0) return

  renderIds.forEach(function (id) {
    var renderId = id.closest('.pdf-data').querySelector('[data-render-id]').dataset.renderId
    var pdfPath = id.closest('.pdf-data').querySelector('[data-pdf-path]').dataset.pdfPath.replace('/content/dam/housingdevelopmentfinancecorp/pdf/', '')

    apiObj.push({
      dataPath: pdfPath,
      pdfData: null,
      renderId: renderId
    })
  })

  apiObj.forEach(function (api) {

    var pathObj = {
      "type": api.dataPath
    }

    apiUtility.relationsApiFn(pathObj).then(function (res) {

      var renderContainer = document.querySelector('[data-render-id=' + api.renderId + '] .files-list-ul')

      var responseData = JSON.parse(res).responseJson
      var pdfs = responseData[api.dataPath].pdf

      var customRes = createCustomRes(pdfs, null, 'flat').resArr

      var pdfList = createFileList(customRes)
      renderContainer.innerHTML = pdfList
      getVideoAudio()
      investorPdfCommon('[data-render-id=' + api.renderId + ']')
    })
  })

})