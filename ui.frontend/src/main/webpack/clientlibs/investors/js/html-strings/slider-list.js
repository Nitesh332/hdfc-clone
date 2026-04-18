export function createSliderFilter(arr) {
  var htmlStr = '';

  arr.forEach(function (item, index) {
    if (index === 0) {
      htmlStr += '<li class="slider-tab tab-active" data-target="' + item + '"><a href="#" class="slider-tab-link">' + item + '</a></li>'
    } else {
      htmlStr += '<li class="slider-tab" data-target="' + item + '"><a href="#" class="slider-tab-link">' + item + '</a></li>'
    }
  })

  return htmlStr
}