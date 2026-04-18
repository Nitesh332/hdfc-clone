export function createSelectOpts(arr) {
  var htmlStr = '';

  arr.forEach(function (item) {
    htmlStr += '<option value="'+ item +'">'+ item +'</option>'
  })

  return htmlStr
}