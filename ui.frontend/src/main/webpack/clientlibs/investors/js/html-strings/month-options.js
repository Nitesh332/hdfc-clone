var monthObj = {
  "jan": 'january',
  "feb": 'february',
  "mar": 'march',
  "apr": 'april',
  "may": 'may',
  "jun": 'june',
  "jul": 'july',
  "aug": 'august',
  "sep": 'september',
  "oct": 'october',
  "nov": 'november',
  "dec": 'december',
}

export function createMonthOpts(arr) {
  var htmlStr = '';

  arr.forEach(function (item) {
    htmlStr += '<option value="'+ item +'">'+ monthObj[item] +'</option>'
  })

  return htmlStr
}