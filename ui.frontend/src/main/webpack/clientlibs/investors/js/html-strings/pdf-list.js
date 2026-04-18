export function createFileList(arr) {
  var htmlStr = '';

  arr.forEach(function (obj) {
    var title = obj.title ? obj.title : obj.name
    var path = obj.pdfPath
    var type = obj.type

    htmlStr += '<li class="' + type + '"><a href="' + path + '" target="_blank">' + title + '</a></li>'
  })

  return htmlStr
}