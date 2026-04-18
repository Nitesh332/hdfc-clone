import { getUniqueBlankCardHtml, processCashbackList, processFeatureList, processToString } from "../../compare-product-common/js/biz";
import { reRegisterEvent } from "./biz";

export function renderUniqueCards(segregatedData) {
  Object.keys(segregatedData).forEach(function (eachkey, index) {
    var categoryWiseData = "";
    segregatedData[eachkey]?.forEach(function (eachCard, i) {
      if (eachCard.primaryCardCategory.includes(eachkey)) {
        categoryWiseData += `<div class="swiper-slide">
                <div class="ourcardSuits-sec">
                    <div class="card-wrap"> 
                        <div class="header-card">
                            <div class="leftcard-area"><img data-src="${eachCard.cardImage}" src="${eachCard.cardImage}" alt="${eachCard.alt}" width="220" height="137" class="card-pic lazy"></div>
                            <div class="rightcard-area">
                                <ul class="badge-cont">
                                    <li> <a href="" title="${eachCard.badgeText}" class="badge ${eachCard.badgeStyle}" style="background:${eachCard.badgeBgColor};color:${eachCard.badgeColor}">${eachCard.badgeText}</a></li>
                                </ul>
                                <h3 class="card-Title">${eachCard.cardTitle}</h3>
                                <p class="card-desc">${eachCard.cardDescription}</p>
                            </div>
                        </div>
                        <div class="body-card">
                            <div class="features-card">
                                <div class="addtoCOmpare"> 
                                    <div tabindex="-1" role="checkbox"  aria-checked="false" class="custom-check">
                                        <input id="compareCheckbox${index}${i}" data-choosencard="${eachCard.id}" name="compareCheckbox" type="checkbox" tabindex="0" class="compareCheckbox">
                                        <label for="compareCheckbox${index}${i}" tabindex="0">Add to compare</label>
                                    </div>
                                </div>
                                <div class="features-wrap"> 
                                    <div class="title-wrap"> <span class="${eachCard.featureIconName}"></span>
                                        <h4 class="feature-title">${eachCard.featureTitle}</h4>
                                    </div>
                                    <ul class="features-box"> 
                                    ${processFeatureList(eachCard.featureList, eachCard.featureListIcon)}
                                    </ul>
                                </div>
                                <div class="cashback-wrap">
                                    <div class="title-wrap"> <span class="${eachCard.cashBackTitleIcon}"></span>
                                        <h4 class="feature-title">${eachCard.cashBackTitle} On</h4>
                                    </div>
                                    <p class="cashBack-text">${processToString(eachCard.cashbackCardText)}<a href="#" class="link-more">many more </a></p>
                                </div>
                                <div class="benefits-wrap"> 
                                    <div class="title-wrap"> <span class="${eachCard.benefitTitleIcon}"></span>
                                        <h4 class="feature-title">${eachCard.benefitTitle}</h4>
                                    </div>
                                    <ul class="badge-cont">
                                    ${processCashbackList(eachCard.benefitList, eachCard.benefitColorList, eachCard.benefitBgColorList, 1)}
                                    ${eachCard.benefitList.length > 4
            ? `<li class="more-benefits"> 
                                                <a href="javascript:void(0);" title="+${eachCard.benefitList.length - 4}" class="badge style-6">+${eachCard.benefitList.length - 4}</a>
                                                <div class="benefits-tooltip"> 
                                                    <ul class="badge-cont">
                                                        ${processCashbackList(eachCard.benefitList, eachCard.benefitColorList, eachCard.benefitBgColorList, 0)}
                                                    </ul>
                                                </div>
                                            </li>`
            : ''
          }
                                    </ul>
                                </div>
                                <div class="btn_wrap"><a href="${eachCard.primaryButtonLink}" title="${eachCard.primaryButtonText}" class="btn btn-primary"> <span class="cmp-button__text">${eachCard.primaryButtonText}</span></a><a href="${eachCard.secondaryButtonLink}" title="${eachCard.secondaryButtonText}" class="btn btn-primary-outline"> <span class="cmp-button__text">${eachCard.secondaryButtonText}</span></a></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`;
      }
    })
    var root = '.content' + index;
    var rootDom = document.querySelector(root);
    rootDom.querySelector('.swiper-wrapper').innerHTML = '';
    rootDom.querySelector('.swiper-wrapper').innerHTML = categoryWiseData + getUniqueBlankCardHtml();

  })
  reRegisterEvent();
  document.querySelectorAll("[data-disableblankcard]")?.forEach(function (each) {

    if (each.querySelector(".uniqueCardemptyCard")) {
      if (each.dataset.disableblankcard == 'true') {
        each.querySelector(".uniqueCardemptyCard").style.display = "none";
      } else {
        each.querySelector(".uniqueCardemptyCard").style.display = "block";
      }
    }
  });
}


export function renderUniqueFilterCards(segregatedData) {
  return new Promise(function (resolve, reject) {
    if (!jsHelper.isEmpObj(segregatedData)) {
      Object.keys(segregatedData).forEach(function (eachkey, index) {
        var categoryWiseData = "";
        segregatedData[eachkey].forEach(function (eachCard, i) {
          if (eachCard.primaryCardCategory.includes(eachkey)) {
            categoryWiseData += `<div class="swiper-slide">
                        <div class="ourcardSuits-sec">
                            <div class="card-wrap"> 
                                <div class="header-card">
                                    <div class="leftcard-area"><img data-src="${eachCard.cardImage}" src="${eachCard.cardImage}" alt="${eachCard.alt}" width="220" height="137" class="card-pic lazy"></div>
                                    <div class="rightcard-area">
                                        <ul class="badge-cont">
                                            <li> <a href="index.html" title="${eachCard.badgeText}" class="badge ${eachCard.badgeStyle}" style="background:${eachCard.badgeBgColor};color:${eachCard.badgeColor}">${eachCard.badgeText}</a></li>
                                        </ul>
                                        <h3 class="card-Title">${eachCard.cardTitle}</h3>
                                        <p class="card-desc">${eachCard.cardDescription}</p>
                                    </div>
                                </div>
                                <div class="body-card">
                                    <div class="features-card">
                                        <div class="addtoCOmpare"> 
                                            <div tabindex="-1" role="checkbox"  aria-checked="false" class="custom-check">
                                                <input id="compareCheckbox${index}${i}" data-choosencard="${eachCard.id}" name="compareCheckbox" type="checkbox" tabindex="0" class="compareCheckbox">
                                                <label for="compareCheckbox${index}${i}" tabindex="0">Add to compare</label>
                                            </div>
                                        </div>
                                        <div class="features-wrap"> 
                                            <div class="title-wrap"> <span class="${eachCard.featureIconName}"></span>
                                                <h4 class="feature-title">${eachCard.featureTitle}</h4>
                                            </div>
                                            <ul class="features-box"> 
                                            ${processFeatureList(eachCard.featureList, eachCard.featureListIcon)}
                                            </ul>
                                        </div>
                                        <div class="cashback-wrap">
                                            <div class="title-wrap"> <span class="${eachCard.cashBackTitleIcon}"></span>
                                                <h4 class="feature-title">${eachCard.cashBackTitle} On</h4>
                                            </div>
                                            <p class="cashBack-text">${processToString(eachCard.cashbackCardText)}<a href="#" class="link-more">many more </a></p>
                                        </div>
                                        <div class="benefits-wrap"> 
                                            <div class="title-wrap"> <span class="${eachCard.benefitTitleIcon}"></span>
                                                <h4 class="feature-title">${eachCard.benefitTitle}</h4>
                                            </div>
                                            <ul class="badge-cont">
                                            ${processCashbackList(eachCard.benefitList, eachCard.benefitColorList, eachCard.benefitBgColorList, 1)}
                                            ${eachCard.benefitList.length > 4
                ? `<li class="more-benefits"> 
                                                                <a href="javascript:void(0);" title="+${eachCard.benefitList.length - 4}" class="badge style-6">+${eachCard.benefitList.length - 4}</a>
                                                                <div class="benefits-tooltip"> 
                                                                    <ul class="badge-cont">
                                                                        ${processCashbackList(eachCard.benefitList, eachCard.benefitColorList, eachCard.benefitBgColorList, 0)}
                                                                    </ul>
                                                                </div>
                                                            </li>`
                : ''
              }
                                            </ul>
                                        </div>
                                        <div class="btn_wrap"><a href="${eachCard.primaryButtonLink}" title="${eachCard.primaryButtonText}" class="btn btn-primary"> <span class="cmp-button__text">${eachCard.primaryButtonText}</span></a><a href="${eachCard.secondaryButtonLink}" title="${eachCard.secondaryButtonText}" class="btn btn-primary-outline"> <span class="cmp-button__text">${eachCard.secondaryButtonText}</span></a></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>`;
          }
        })
        document.querySelector('.' + document.querySelector('.unique-tabs .active').getAttribute('data-id')).querySelector('.swiper-wrapper').innerHTML = categoryWiseData + getUniqueBlankCardHtml();
      })

    } else {
      document.querySelector('.' + document.querySelector('.unique-tabs .active').getAttribute('data-id')).querySelector('.swiper-wrapper').innerHTML = getUniqueBlankCardHtml();
    }
    reRegisterEvent();
    resolve();

    document.querySelectorAll("[data-disableblankcard]")?.forEach(function (each) {

      if (each.querySelector(".uniqueCardemptyCard")) {
        if (each.dataset.disableblankcard == 'true') {
          each.querySelector(".uniqueCardemptyCard").style.display = "none";
        } else {
          each.querySelector(".uniqueCardemptyCard").style.display = "block";
        }
      }
    });
    
  }).catch(function (e) { console.log(e) })
}
