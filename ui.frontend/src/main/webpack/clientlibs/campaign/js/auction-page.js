function toTitleCase(str) {
  return str.replace(
    /\w\S*/g,
    function(txt) {
      return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    }
  );
}

function xhrCall(url) {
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
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send();
  })
}

document.addEventListener('DOMContentLoaded', function () {
  var accordBtns = document.querySelectorAll('.auction-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__header > .cmp-accordion__button')
  var accordPanels = document.querySelectorAll('.auction-accordion > .cmp-accordion > .cmp-accordion__item > .cmp-accordion__panel')

  if (accordPanels.length > 0) {
    accordPanels.forEach(function (panel) {
      panel.style.display = 'none'
    })
  }

  if (accordBtns.length > 0) {
    accordBtns.forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault()
        
        var panelId = btn.getAttribute('aria-controls')

        if (!btn.classList.contains('cmp-accordion__active')) {

          accordBtns.forEach(function (btn) {
            btn.classList.remove('cmp-accordion__active')
          })
          accordPanels.forEach(function (panel) {
            $(panel).slideUp()
          })

          $('#' + panelId).slideDown()
          btn.classList.add('cmp-accordion__active')

        } else {
          $('#' + panelId).slideUp()
          btn.classList.remove('cmp-accordion__active')
        }
      })
    })
  }

  if ($(".chosen-input").chosen) {
    $(".chosen-input").chosen({
      no_results_text: "No results match",
      max_selected_options: 5
    })
  } else {
    console.warn( "Not found " , $(".chosen-input") , $(".chosen-input").chosen);
  }

  var auctionCities = document.getElementById('auction-cities')
  var auctionProperties = document.getElementById('auction-properties')

  if (auctionCities && auctionProperties) {

    var jsonPath = auctionCities.dataset.jsonPath

    xhrCall(jsonPath).then(function(res) {
      var jsonData = JSON.parse(res)
      var auctionArr = jsonData.List
      var auctionObj = {}

      auctionArr.forEach(function(item) {
        auctionObj[item["CITY/REGION"]] = []
      })

      Object.keys(auctionObj).sort().forEach(function(city) {
        auctionArr.forEach(function(item) {
          if (city == item["CITY/REGION"]) {
            auctionObj[city].push(item["PROPERTY LOCATION"])
          }
        })

        var optTag = document.createElement('option')
        optTag.textContent = toTitleCase(city)
        optTag.value = city
        auctionCities.appendChild(optTag)
      })

      auctionCities.addEventListener('change', function(e) {
        if (auctionCities.value == 'NA') return
        var propArr = auctionObj[auctionCities.value]
        var htmlStr = ''

        propArr.forEach(function(prop) {
          htmlStr += '<option value='+ prop +'>'+ prop +'</option>'
        })
        auctionProperties.innerHTML = htmlStr

        $(".chosen-input").chosen('destroy')
        $(".chosen-input").chosen({
          no_results_text: "No results match",
        })
      })
    })
  } 

  try {
    var toggletrigger=document.querySelector("[name='employeeReferral']");
    if(toggletrigger)
    {
      // var toggleContainer=document.querySelector(".toggle-container");
      // var toggleButton=document.querySelector(".toggle-button");
      // toggleButton.style.display="none"
      var toggleInput=document.querySelector("[name='employeeID']").closest(".form-text-extended");
      toggleInput.style.display="none"
      toggletrigger.addEventListener("input",function()
      {
          if(toggletrigger.checked)
          {
            toggleInput.style.display = "block";
            // toggleContainer.style.display="none"
            // toggleButton.style.display="block"
  
          }else{
            toggleInput.style.display = "none";
            // toggleContainer.style.display="block"
            // toggleButton.style.display="none"
          }
      })
    }

  } catch (error) {
    console.log("Warning!!");
  }
})