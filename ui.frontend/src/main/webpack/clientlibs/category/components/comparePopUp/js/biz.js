import { getCardToCompareData } from "../../compare-product-common/js/biz";


export function countCheckedCheckboxes() {
  dataMapping.cardToCompare.length > 0 ? document.querySelector(".comparison-card").classList.add("show") : document.querySelector(".comparison-card").classList.remove("show")
}


export function addCardToPopUp() {
  var popUpCards = [];
  dataMapping.cardToCompare = dataMapping.cardToCompare.filter(function (eachCard) {
    var isCardFound = dataMapping.cardDetails.some(function (singleDetail) {
        return singleDetail.id == eachCard;
    });
    if (isCardFound) {
        popUpCards.push(dataMapping.cardDetails.find(function (singleDetail) {
            return singleDetail.id == eachCard;
        }));
        return true;
    }
    return false;
});
  document.querySelector('.popup-cards').innerHTML = "";
  var cardHtml = "";
  popUpCards.forEach(function (eachCard) {
    cardHtml += `<div class="card">
                    <div class="card-pic"> <img data-src="${eachCard.cardImage}" src="${eachCard.cardImage}"
                            alt="${eachCard.cardTitle}" width="111" height="69"></div>
                    <div class="card-desc">
                        <h2 class="card-title" data-labeltext="${eachCard.cardTitle}">${eachCard.cardTitle}</h2><a
                            href="javascript:void(0);" data-id="${eachCard.id}" tabindex="0" title="Remove this Category"
                            class="delete-category">Remove </a>
                    </div>
                </div>`
  })
  document.querySelector('.popup-cards').innerHTML += cardHtml;
  let deleteCategory = document.querySelectorAll('.delete-category');
  deleteCategory.forEach(function (link) {
    link.removeEventListener('click', function (event) { })
  })
  deleteCategory.forEach(function (link) {
    link.addEventListener('click', function (event) {
      let cardDiv = event.target.closest('.card');
      if (cardDiv) {
        cardDiv.parentNode.removeChild(cardDiv);
      }
      var idToRemove = this.getAttribute('data-id');
      uncheckCards(idToRemove);
    })
  })
  let categoryCards = document.querySelectorAll('.comparison-wrap .card');
  let compareCard = document.querySelector('.comparison-card');
  let compareClear = document.querySelector('.compare-clear');
  if (categoryCards.length == 1) {
    document.querySelector('.compare-redirection').classList.add('disabled');
  } else if (categoryCards.length == 0) {
    compareCard.classList.remove('show');
  }
  else {
    document.querySelector('.compare-redirection').classList.remove('disabled');
  }
  compareClear = document.querySelector(".compare-clear");
  compareClear.removeEventListener('click', function (event) { })
  compareClear.addEventListener("click", (function (e) {
    document.querySelector(".compare-redirection").classList.remove("disabled"),
      compareCard.classList.remove("show"),
      document.querySelector(".comparison-wrap").querySelectorAll(".card").forEach((function (e) {
        var idToRemove = e.querySelector('a').getAttribute('data-id')
        uncheckCards(idToRemove);
        e.remove()
      }))
    document.querySelectorAll('.custom-check').forEach(function (e) {
      e.querySelector('input').checked = false;
    })
  })), compareClear.addEventListener("keydown", (function (e) {
    "Enter" === e.key && (e.preventDefault(), compareClear.click())
  }))
  countCheckedCheckboxes();
}

function uncheckCards(idToRemove) {
  try {
    var indexToRemove, presentId=document.querySelectorAll(`input[data-choosencard="${idToRemove.replace(/([^\w\d])/g, '\\$1')}"]:checked`)
  if(presentId.length){
    presentId.forEach(function (e) {
      if (dataMapping.cardToCompare.includes(idToRemove)) {
        indexToRemove = dataMapping.cardToCompare.indexOf(idToRemove);
        if (indexToRemove !== -1) {
          dataMapping.cardToCompare.splice(indexToRemove, 1);
        }
        updateDataMapping();
        addCardToPopUp();
      }
      e.checked = false;
    })
  }else if(dataMapping.cardToCompare.includes(idToRemove)){
    indexToRemove = dataMapping.cardToCompare.indexOf(idToRemove);
        if (indexToRemove !== -1) {
          dataMapping.cardToCompare.splice(indexToRemove, 1);
        }
        updateDataMapping();
        addCardToPopUp();
  }
  } catch (error) {
    console.log(error);
  }
}
