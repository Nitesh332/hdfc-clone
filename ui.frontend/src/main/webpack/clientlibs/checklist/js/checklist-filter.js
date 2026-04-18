import nestedAccordion from "../../products/js/nested-accordion";
import productAccord from "../../products/js/product-accord";
import { arrowAnchor } from "./data-layer";

var htmlFrag = document.getElementById('xf-data')
var clearFloat = document.createElement('div')
clearFloat.style.clear = 'both'
var residentDropdown = document.querySelector('#product-resident-dropdown-option select');

if (residentDropdown) {
  residentDropdown.addEventListener('change', function () {
    var htmlFragment = this.options[this.selectedIndex]
  })
}

export function fragmentCall() {
  var countryOptionsFrag = document.querySelector('#country-dropdown-option select')
  var countryHtmlFrag = countryOptionsFrag.options[countryOptionsFrag.selectedIndex]
  var productOptionFrag = document.querySelector('#product-dropdown-option select')
  var productHtmlFragment = productOptionFrag.options[productOptionFrag.selectedIndex]
  var optionsFrag = document.querySelector('#product-resident-dropdown-option select')
  var htmlFragment = optionsFrag.options[optionsFrag.selectedIndex]
  var activeTabs = document.querySelectorAll('.filterTabs.active')


  if (htmlFrag) {
    var activeTabArr = []
    activeTabs.forEach(function (isActiveTab) {
      activeTabArr.push(isActiveTab.dataset.target)
    })
    if (activeTabArr.includes('resident-indian')) {
      try {
        fragmentAppend(htmlFragment.dataset.genericXf)
      } catch {
        console.warn(error);
      }
    }
    else {
      var country = countryHtmlFrag.value;
      var product = productHtmlFragment.dataset.genericXf;
      var xfSplitCountry = product.split('/').slice(-2, -1)[0];
      var xf = product.replace(xfSplitCountry, country);
      fragmentAppend(xf);
    }
  }
}

if (htmlFrag) {
  fragmentCall()
}

function fragmentAppend(xf) {
  xfCall(xf + '.html').then(function (res) {
    var extract = document.createElement('html')
    extract.innerHTML = res
    var styleEle = extract.querySelectorAll('style')
    styleEle.forEach(function (style) {
      style.remove()
    })
    var data = extract.querySelector('.root.container.responsivegrid')
    htmlFrag.innerHTML = ''
    htmlFrag.appendChild(data)
    htmlFrag.appendChild(clearFloat)
    if (data.querySelector('.cmp-accordion')) {
      nestedAccordion();
      productAccord();
      var processLinks = document.querySelectorAll('span.charges-fees-scroll')
      if (processLinks.length > 0) {

        processLinks.forEach(function (link) {
          link.addEventListener('click', function (event) {
            var closestAccord = event.target.closest('.accordion-panel-heading-box')
            closestAccord.nextElementSibling.querySelector('.accordion-panel-heading').click()
          })
        })
      }
    }

    var tableData = document.querySelectorAll('td')

    if (tableData.length > 0) {
      tableData.forEach(function (td) {
        if (td.textContent.includes('<%y%>')) {
          var newInner = td.textContent
          var checkIcon = newInner.replace('<%y%>', '<span class="tick-icon"></span>')
          td.innerHTML = ''
          td.textContent = ''
          td.innerHTML = checkIcon
        }
      })
    }
    // Arrow anchor
    $('.arrow-anchor').on('click', function () {
      arrowAnchor($(this));
    })
  })

  return
}

function xfCall(url) {
  return new Promise(function (resolve, reject) {
    var xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function () {
      if (this.readyState == 4 && this.status == 200) {
        resolve(this.responseText);
      } else if (this.readyState == 4 && this.status != 200) {
        reject(JSON.parse(this.responseText));
      }
    };

    xhr.open('GET', url, true);
    xhr.setRequestHeader("Content-Type", "text/html");
    xhr.send();
  })
}