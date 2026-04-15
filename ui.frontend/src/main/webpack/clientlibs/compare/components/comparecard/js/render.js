import { countCheckedCheckboxes } from "../../../../category/components/comparePopUp/js/biz";
import { getCategoryData, getPopData, getSelectedCardDetails } from "./biz";

export function renderPopupCard(singleCardDetail) {
  var cardDetailObj = [], addPopBlankCard = 3;
  var prepopupcard = "", popupcard = "", blankPopupCard = "";
  document.querySelector('.cc-wrap').innerHTML = "";
  singleCardDetail.forEach(function (eachDetails) {
    popupcard += `<div class="teaser cc-block compare-card-block">
                        <div id="${eachDetails.id}" class="cmp-teaser">
                            <div class="cmp-teaser__image">
                                <div id="${eachDetails.id}-image" class="cmp-image cc-img-wrap">
                                <img src="${eachDetails.cardCompareImage}" title="${eachDetails.cardTitle}" alt="${eachDetails.cardTitle}" srcset="" itemprop="contentUrl" width="125" height="78" class="cmp-image__image">
                                    <meta itemprop="caption" content="${eachDetails.cardTitle}">
                                </div>
                            </div>
                            <div class="cmp-teaser__content">
                                <span class="icon-close ccclose"></span>
                                <h2 class="cmp-teaser__title cc-title"> ${eachDetails.cardTitle}</h2>
                                <div class="cmp-teaser__action-container cc-btn-wrap">
                                ${eachDetails.primaryButtonText ? `<a id="" data-cmp-clickable="" target="${eachDetails.openLinkInNewTabPrimary ? '_blank' : '_self'}" href="${eachDetails.primaryButtonLink}" aria-label="${eachDetails.cardTitle} ${eachDetails.primaryButtonText}" class="cmp-teaser__action-link btn btn-primary" data-labeltext="${eachDetails.primaryButtonText}">${eachDetails.primaryButtonText}</a>` : ''}
                                ${eachDetails.secondaryButtonText ? `<a id="" data-cmp-clickable="" target="${eachDetails.openLinkInNewTabSecondary  ? '_blank' : '_self'}" href="${eachDetails.secondaryButtonLink}" aria-label="${eachDetails.cardTitle} ${eachDetails.secondaryButtonText}" class="cmp-teaser__action-link btn" data-labeltext="${eachDetails.secondaryButtonText}">${eachDetails.secondaryButtonText}</a>` : ''}
                                </div>
                            </div>
                        </div>
                    </div>`
    addPopBlankCard--;
    if (Array.isArray(eachDetails['compareData']) || typeof eachDetails['compareData'] === 'object') {
      cardDetailObj.push(eachDetails['compareData']);
    } else {
      cardDetailObj.push([]);
    }
  })
  while (addPopBlankCard != 0) {
    blankPopupCard += `<div class="cc-block add-card-block""><a data-target="comparePopup" href="javascript:void(0);" title="Add Card" class="add-card-wrap popup-link" data-labeltext="Add Card"><span class="icon-plus"></span>
        <div class="cc-title">Add Card</div></a></div>`
    addPopBlankCard--;
  }

  prepopupcard = `<div class="cc-block mob-cc-block">
                    <div class="right-icon-section">
                      <div class="downPrint-wraper">
                      <a href="javascript:void(0);" id="mob-downloadcanvas" class="downloadBtn">
                      <span class="download-icon icon-download">
                      </span></a>
                        <button type="button" aria-label="print" class="printBtn icon-print printcanvas"></button>
                      </div>
                    </div>
                    <h1 tabindex="0" class="section-title" data-labeltext="${preCardObj.title}">${preCardObj.title}</h1>
                    <button type="button" aria-label="left arrow button" class="btn-primary-outline back-arrow"><span class="icon-arrow-left-big"></span></button>
                    </div>`;
  document.querySelector('.cc-wrap').innerHTML += prepopupcard + popupcard + blankPopupCard;
  document.querySelector('.back-arrow').addEventListener('click', function () { location.href = sessionStorage.getItem("compare-back-redirection"); });
  renderDetail(cardDetailObj);
}

function renderDetail(cardDetailObj) {
  var sectionWiseDetails = [];
  cardDetailObj.forEach(function (detail, index) {
    if (!sectionWiseDetails[index]) {
      sectionWiseDetails[index] = {};
    }
    detail.forEach(element => {
      var section = element.section;
      if (!sectionWiseDetails[index][section]) {
        sectionWiseDetails[index][section] = [];
      }
      sectionWiseDetails[index][section].push(element);
    });
    index++;
  });
  var section = sectionWiseDetails.map(function (ele) {
    return Object.keys(ele)
  }).flat().filter(function (item, i, ar) {
    return (ar.indexOf(item) === i);
  });

  var mainHtml = "";
  section.forEach(function (data) {
    var innersectiondata = sectionWiseDetails.map(function (ele) {
      if (jsHelper.isDef(ele[data])) {
        return ele[data];
      }
      return [];
    }).flat().map(function (data) {
      if (jsHelper.isNonNull(data) && jsHelper.isDef(data) && jsHelper.isDef(data.key)) {
        return data.key;
      }
    }).filter(function (item, i, ar) {
      return (ar.indexOf(item) === i);
    });
    var licombo = "", sectionli = `<ul class="cd-title_block"> 
                            <li tabindex="0" class="cd-title">${data}</li>
                            <li class="cd-title"> </li>
                            <li class="cd-title"> </li>
                            <li class="cd-title empty"></li>
                        </ul>`;
    innersectiondata.forEach(function (keys) {
      var keyli = `<li tabindex="0" class="cd-content mob-title">${keys}</li>`
      var liCollection = [];
      for (let index = 0; index < sectionWiseDetails.length; index++) {
        var obj = [];
        if (sectionWiseDetails[index].hasOwnProperty(data)) {
          obj = sectionWiseDetails[index][data].filter(function (innerObj) {
            if (innerObj["key"] == keys) {
              return true;
            }
            return false;
          })
        }
        liCollection.push(obj);
      }
      var blankLi = "";
      if (liCollection.length < 3) {
        var li = 3 - liCollection.length;
        while (li != 0) {
          blankLi += `<li tabindex="0" class="cd-content empty"></li>`;
          li--;
        }
      }
      var livalue = ""
      liCollection.forEach(function (each) {
        if (jsHelper.isDef(each[0]) && [each[0][each[0].contentType || each[0].contentType == 'ratings']]) {
          if (each[0].contentType == 'ratings') {
            livalue += `<li tabindex="0" class="cd-content text-center">${each[0]['richText']}</li>`;
          } else {
            if (each[0][each[0].contentType] != undefined) {
              livalue += `<li tabindex="0" class="cd-content">${each[0][each[0].contentType]}</li>`;
            } else {
              livalue += `<li tabindex="0" class="cd-content text-center"> <span class="notAplicable icon-close"/span></li>`;
            }
          }
        } else {
          livalue += `<li tabindex="0" class="cd-content text-center"> <span class="notAplicable icon-close"/span></li>`;
        }
      })
      var liblock = `<ul class="cd-content_block"> 
                                ${keyli}
                                ${livalue}
                                ${blankLi}
                            </ul>`
      licombo += liblock;
    })
    mainHtml += sectionli + licombo;
  })
  document.querySelector('.compare-details_wrap').innerHTML = mainHtml
}


export function renderMainPopup(segregatedData) {
  var mainHtml = "", filterTitle = "";
  document.querySelector('.comparison-container').innerHTML = "";
  Object.keys(segregatedData).forEach(function (eachSection, i) {
    var cardCollection = "";
    var title = eachSection?`<h3 class="title">${eachSection}</h3>`:'';
    segregatedData[eachSection].forEach(function (eachCard, index) {
      var card = `<div class="column"> 
                        <div class="card">
                            <div class="cmp-teaser__image">
                                <div  class="cmp-image cc-img-wrap">
                                    <img src="${eachCard.cardImage}" title="${eachCard.cardTitle}" alt="${eachCard.alt}"  width="189" height="110" class="cmp-image__image">
                                    <meta itemprop="caption" content="${eachCard.cardTitle}">
                                </div>
                                <div class="cmp-teaser__content">
                                    <h2 class="cmp-teaser__title cc-title" data-labeltext="${eachCard.cardTitle}"> ${eachCard.cardTitle}</h2>
                                    ${eachCard.disableCompare != 'true' ? `
                                      <div role="checkbox" aria-checked="false"  tabindex="-1" class="custom-check-comparepopup">
                                        <input id="compare${i}${index}" data-choosencard="${eachCard.id}" data-ispopup="true" name="compareCheckbox" type="checkbox" tabindex="0" class="compareCheckbox">
                                        <label for="compare${i}${index}" tabindex="0">Add to compare</label>
                                    </div>` : ''}
                                </div>
                            </div>
                        </div>
                    </div>`
      cardCollection += card;
    })
    var compareRow = `<div class="compare-row"> 
                            ${cardCollection}
                        </div>`
    mainHtml += title + compareRow
  })
  document.querySelector('.comparison-container').innerHTML = mainHtml;

  try {
    dataMapping.compareableCards.forEach(element => {
      document.querySelectorAll('input[data-choosencard="' + element + '"]').forEach(function (each) {
        each.checked = true
      })
    });
  } catch (e) {
    console.log(e);
  }
  document.querySelectorAll('.custom-check-comparepopup').forEach(function (each) {
    each.addEventListener('change', function () {
      collectMainPopUpCard(this);
    })
  })
}

export function renderpopUpList(filterObj) {
if(Object.keys(filterObj).length-1 !==0){
  document.querySelector('.selection-filter').innerHTML = "";
  var mainfilter = "", listcollection = "";
  filterObj.forEach(function (each) {
    listcollection += `<li> 
                            <div role="checkbox" aria-checked="false" data-choosencategory="${each}" tabindex="-1" class="custom-check-list">
                                <input id="${each.replace(/\s+/g, '-').toLowerCase()}" name="compareCheckbox" type="checkbox" tabindex="0" class="compareCheckbox">
                                <label for="${each.replace(/\s+/g, '-').toLowerCase()}"  tabindex="0">${each}</label>
                            </div>
                        </li>`
  })
  mainfilter = `<ul>
                    ${listcollection}
                  </ul>`
  document.querySelector('.selection-filter').innerHTML = mainfilter;
  document.querySelectorAll('.custom-check-list').forEach(function (eachlist) {
    eachlist.addEventListener('click', function (event) {
      var selectedCategory = [];
      document.querySelectorAll('.custom-check-list').forEach(function (eachcategory) {
        if(eachcategory.querySelector('input').checked){
          selectedCategory.push(eachcategory.getAttribute('data-choosencategory'));
        }
      });
      selectedCategory.length == 0 ? getPopData() : getCategoryData(selectedCategory);
    })
  })
}else{
  document.querySelector('.filter-container').remove();
}
}

export function collectMainPopUpCard(checkBoxData) {
  var cardId = checkBoxData.querySelector('input').getAttribute('data-choosencard');
  // if (dataMapping.cardDetails.some(data => data.id === cardId && data.hasOwnProperty('compareData') && data.compareData)) {
  var checkBox = checkBoxData.querySelector('input').checked;
  if (checkBox && cardId) {
    dataMapping.compareableCards.includes(cardId) ? updateDataMapping() : dataMapping.compareableCards.push(cardId);
    dataMapping.compareableCards.length == 3 ? updateDataMapping() : '';
    document.querySelectorAll('input[data-choosencard="' + cardId + '"]').forEach(function (each) {
      each.checked = true
    })
  } else if (checkBox == false && dataMapping.compareableCards.includes(cardId)) {
    dataMapping.compareableCards.splice(dataMapping.compareableCards.indexOf(cardId), 1);
    updateDataMapping();
    document.querySelectorAll('input[data-choosencard="' + cardId + '"]').forEach(function (each) {
      each.checked = false
    })
  }
  if (dataMapping.compareableCards.length <= 3) {
    document.querySelector('.compare_error_message').style.display = "none";
  }
  if (dataMapping.compareableCards.length > 1) {
    if (document.querySelector('.compare_error_message-zero-or-one').classList.contains("show")) {
      document.querySelector('.compare_error_message-zero-or-one').classList.remove("show");
    }
  }
  // } else {
  //   document.querySelectorAll('input[data-choosencard="' + cardId + '"]').forEach(function (each) {
  //     each.checked = false
  //   })
  //   window.alert("Unfortunately, the selected card does not have enough data for comparison. Please try selecting a different card.");
  //   return;
  // }
}

document.querySelector('.compare-proceed').addEventListener('click', function () {
  if (document.querySelector('.compare_error_message-zero-or-one').classList.contains("show")) {
    document.querySelector('.compare_error_message-zero-or-one').classList.remove("show");
  }

  if (dataMapping.compareableCards.length > 3) {
    document.querySelector('.compare_error_message').style.display = "block";
    return;
  } else if (dataMapping.compareableCards.length <= 1) {
    document.querySelector('.compare_error_message-zero-or-one').classList.add("show");
    // location.href=sessionStorage.getItem("compare-back-redirection");
  }
  else {
    dataMapping.cardToCompare = dataMapping.compareableCards;
    updateDataMapping();
    dataMapping.cardToCompare.length >= 1 ? getSelectedCardDetails() : '';
    if (document.querySelector(".popup-show")) {
      document.querySelector(".popup-show").classList.remove("popup-show");
      document.querySelector("#overlay-body").classList.add("hidden");
      document.querySelector("#overlay-body").classList.remove("show");
      document.body.classList.remove("noScroll");
      document.querySelector('.compare_error_message').style.display = "none";
    }
  }

});
