document.addEventListener('DOMContentLoaded', function () {

    var renderContainer = document.querySelectorAll('.files-list-ul')
    var pdfPathAbout = document.querySelectorAll('[data-pdf-path]')
    var filterId = document.querySelectorAll('[data-filter-id]')
    var singleFilterData = document.querySelectorAll('.pdf-single-filter')
    var financialList = ''

    function createFileList(arr) {
        var htmlStr = '';

        arr.forEach(function (obj) {

            var name = obj.title ? obj.title : obj.name 
            var path = obj.dataPath
            var type = obj.type

            htmlStr += '<li class="' + type + '"><a href="' + path + '" target="_blank">' + name + '</a></li>'
        })

        return htmlStr
    }

    var apiUtility = window.apiUtility

    pdfPathAbout.forEach(function (singlepath) {
        var singlePath = singlepath.dataset.pdfPath
        var path = {
            "type": singlePath
        }

        apiUtility.relationsApiFn(path).then(function (res) {
            var responseData = JSON.parse(res).responseJson
            getPdfByYear(responseData[singlePath])
            function getPdfByYear(data) {

                var obj = {};
                var years = [];
                data.pdf.forEach(function (eachData) {

                    var isAvail = false;
                    years.forEach(function (eachYear) {
                        if (eachData.level1 == eachYear) {
                            isAvail = true;
                        }
                    })

                    if (!isAvail) {
                        obj[eachData.level1] = []
                        years.push(eachData.level1)
                    }
                    obj[eachData.level1].push(eachData)
                })
                years.sort(function(a,b){
                    return b - a
                })

                years.forEach(function (singleObj) {
                    var dropdownYear = singleObj
                    filterId.forEach(function (filId) {
                        var forFilter = filId.dataset.filterId
                        if (forFilter == "filter-" + Object.keys(responseData)[0].split('/')[1]) {
                            singleFilterData.forEach(function (single) {
                                // var pdfList = '';
                                // financialList = '';
                                if (single.closest('[data-filter-id=' + forFilter + ']')) {

                                    financialList += '<option value="' + dropdownYear + '">' + dropdownYear + '</option>'
                                    single.innerHTML = financialList
                                }
                            })
                        }
                    })
                })

                // Rendering data when slider tabs is selected
                financialList = '';

                singleFilterData.forEach(function (single) {
                    Object.keys(obj).forEach(function (yearObjKey) {
                        var onChangeFilter = single.parentElement.parentElement
                        var onChangeRender = single.closest('.filters-wrap').nextElementSibling.firstElementChild.firstElementChild.firstElementChild
                        if (onChangeFilter.dataset.filterId.split('filter-')[1] == obj[yearObjKey][0].level2) {
                            var data = single.value
                            if (data == yearObjKey) {
                                pdfList = createFileList(obj[yearObjKey])
                                onChangeRender.innerHTML = pdfList
                            }
                        }

                        single.addEventListener('change', function () {
                            var onChangeFilter = this.parentElement.parentElement
                            var onChangeRender = this.closest('.filters-wrap').nextElementSibling.firstElementChild.firstElementChild.firstElementChild
                            if (onChangeFilter.dataset.filterId.split('filter-')[1] == obj[yearObjKey][0].level2) {
                                var data = single.value
                                if (data == yearObjKey) {
                                    pdfList = createFileList(obj[yearObjKey])
                                    onChangeRender.innerHTML = pdfList
                                }
                            }
                        })
                    })
                })
            }
        })
    })
})