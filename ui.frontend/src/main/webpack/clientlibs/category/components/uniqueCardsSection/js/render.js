import { initializeSwiper } from "../../../../common/components/swiper/js/swiper-init";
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
                            ${eachCard.badgeText ? `
                                <ul class="badge-cont">
                                    <li> <a href="" title="${eachCard.badgeText}" class="badge ${eachCard.badgeStyle}" style="background:${eachCard.badgeBgColor};color:${eachCard.badgeColor}">${eachCard.badgeText}</a></li>
                                </ul>
                                `: ''}
                                <h3 class="card-Title">${eachCard.cardTitle}</h3>
                                <p class="card-desc">${eachCard.cardDescription}</p>
                            </div>
                        </div>
                        <div class="body-card">
                            <div class="features-card">
                            ${eachCard.disableCompare != 'true' ? `
                              <div class="addtoCOmpare">
                                    <div tabindex="-1" role="checkbox"  aria-checked="false" class="custom-check">
                                        <input id="compareCheckbox${index}${i}" data-choosencard="${eachCard.id}" name="compareCheckbox" type="checkbox" tabindex="0" class="compareCheckbox">
                                        <label for="compareCheckbox${index}${i}" tabindex="0">Add to compare</label>
                                    </div>
                                </div>
                                ` : ''}
                                ${eachCard.featureList ? `
                                <div class="features-wrap">
                                    <div class="title-wrap"> <span class="${eachCard.featureIconName}"></span>
                                        <h4 class="feature-title">${eachCard.featureTitle}</h4>
                                    </div>
                                    <ul class="features-box"> 
                                    ${processFeatureList(eachCard.featureList, eachCard.featureListIcon)}
                                    </ul>
                                </div>
                                ` : ''}
                                ${eachCard.cashbackCardText ? `
                                <div class="cashback-wrap">
                                    <div class="title-wrap"> <span class="${eachCard.cashBackTitleIcon}"></span>
                                        <h4 class="feature-title">${eachCard.cashBackTitle}</h4>
                                    </div>
                                    <p class="cashBack-text">${processToString(eachCard.cashbackCardText)}
                                    ${eachCard.disableManyMoreOption != 'true'
              ? `<a href="${eachCard.manyMoreOptionLink}" 
                                       rel=${eachCard.noFollowManyMoreOption == 'true' ? 'nofollow' : undefined}
                                       target="${eachCard.openInNewTabManyMoreOption == 'true' ? '_blank' : '_self'}"
                                       class="link-more">${eachCard.manyMoreText ? eachCard.manyMoreText : 'many more'} </a>`
              : ''}
                                    </p>
                                </div>
                                ` : ''}
                                ${eachCard.benefitList ? `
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
                                ` : ''}
                                <div class="btn_wrap">${eachCard.primaryButtonText ? `<a href="${eachCard.primaryButtonLink}" target="${eachCard.openLinkInNewTabPrimary == 'true' ? '_blank' : '_self'}" title="${eachCard.primaryButtonText}" class="btn btn-primary" data-labeltext="${eachCard.primaryButtonText}"> <span class="cmp-button__text">${eachCard.primaryButtonText}</span></a>` : ''}${eachCard.secondaryButtonText ? `<a href="${eachCard.secondaryButtonLink}" target="${eachCard.openLinkInNewTabSecondary == 'true' ? '_blank' : '_self'}" title="${eachCard.secondaryButtonText}" class="btn btn-primary-outline" data-labeltext="${eachCard.secondaryButtonText}"> <span class="cmp-button__text">${eachCard.secondaryButtonText}</span></a>` : ''}</div>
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
    let swiperContainer = rootDom.querySelector(".swiper-container");
    if (swiperContainer) {
      swiperContainer.swiper.destroy(true, true);
      initializeSwiper(swiperContainer);
    } else {
      initializeSwiper(swiperContainer);
    }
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
          let filterKey = eachkey.split(",")
          if (eachCard?.benefitList && Array.isArray(eachCard.benefitList) && eachCard.benefitList.some(item => filterKey.includes(item))) {
            categoryWiseData += `<div class="swiper-slide">
                        <div class="ourcardSuits-sec">
                            <div class="card-wrap"> 
                                <div class="header-card">
                                    <div class="leftcard-area"><img data-src="${eachCard.cardImage}" src="${eachCard.cardImage}" alt="${eachCard.alt}" width="220" height="137" class="card-pic lazy"></div>
                                    <div class="rightcard-area">
                                    ${eachCard.badgeText ? `
                                        <ul class="badge-cont">
                                            <li> <a href="index.html" title="${eachCard.badgeText}" class="badge ${eachCard.badgeStyle}" style="background:${eachCard.badgeBgColor};color:${eachCard.badgeColor}">${eachCard.badgeText}</a></li>
                                        </ul>
                                        `: ''}
                                        <h3 class="card-Title">${eachCard.cardTitle}</h3>
                                        <p class="card-desc">${eachCard.cardDescription}</p>
                                    </div>
                                </div>
                                <div class="body-card">
                                    <div class="features-card">
                                    ${eachCard.disableCompare != 'true' ? `
                                      <div class="addtoCOmpare">
                                            <div tabindex="-1" role="checkbox"  aria-checked="false" class="custom-check">
                                                <input id="compareFilterCheckbox${index}${i}" data-choosencard="${eachCard.id}" name="compareCheckbox" type="checkbox" tabindex="0" class="compareCheckbox">
                                                <label for="compareFilterCheckbox${index}${i}" tabindex="0">Add to compare</label>
                                            </div>
                                        </div>
                                        ` : ''}
                                        ${eachCard.featureList ? `
                                          <div class="features-wrap">
                                              <div class="title-wrap">
                                                  <span class="${eachCard.featureIconName}"></span>
                                                  <h4 class="feature-title">${eachCard.featureTitle}</h4>
                                              </div>
                                              <ul class="features-box">
                                                  ${processFeatureList(eachCard.featureList, eachCard.featureListIcon)}
                                              </ul>
                                          </div>
                                      ` : ''}
                                        ${eachCard.cashbackCardText ? `
                                          <div class="cashback-wrap">
                                              <div class="title-wrap">
                                                  <span class="${eachCard.cashBackTitleIcon}"></span>
                                                  <h4 class="feature-title">${eachCard.cashBackTitle}</h4>
                                              </div>
                                              <p class="cashBack-text">
                                                  ${processToString(eachCard.cashbackCardText)}
                                                   ${eachCard.disableManyMoreOption != 'true'
                  ? `<a href="${eachCard.manyMoreOptionLink}" 
                                                    rel="${eachCard.noFollowManyMoreOption == 'true' ? 'nofollow' : undefined}"
                                                    target="${eachCard.openInNewTabManyMoreOption == 'true' ? '_blank' : '_self'}"
                                                    class="link-more">${eachCard.manyMoreText ? eachCard.manyMoreText : 'many more'} </a>`
                  : ''}
                                              </p>
                                          </div>
                                      ` : ''}

                                        ${eachCard.benefitList ? `
                                          <div class="benefits-wrap">
                                              <div class="title-wrap">
                                                  <span class="${eachCard.benefitTitleIcon}"></span>
                                                  <h4 class="feature-title">${eachCard.benefitTitle}</h4>
                                              </div>

                                              <ul class="badge-cont">
                                                  ${processCashbackList(eachCard.benefitList, eachCard.benefitColorList, eachCard.benefitBgColorList, 1)}

                                                  ${eachCard.benefitList.length > 4 ? `
                                                      <li class="more-benefits">
                                                          <a href="javascript:void(0);" title="+${eachCard.benefitList.length - 4}" class="badge style-6">
                                                              +${eachCard.benefitList.length - 4}
                                                          </a>
                                                          <div class="benefits-tooltip">
                                                              <ul class="badge-cont">
                                                                  ${processCashbackList(eachCard.benefitList, eachCard.benefitColorList, eachCard.benefitBgColorList, 0)}
                                                              </ul>
                                                          </div>
                                                      </li>
                                                  ` : ''}
                                              </ul>
                                          </div>
                                      ` : ''}

                                        <div class="btn_wrap">${eachCard.primaryButtonText ? `<a href="${eachCard.primaryButtonLink}" target="${eachCard.openLinkInNewTabPrimary ? '_blank' : '_self'}" title="${eachCard.primaryButtonText}" class="btn btn-primary" data-labeltext="${eachCard.primaryButtonText}"> <span class="cmp-button__text">${eachCard.primaryButtonText}</span></a>` : ''}${eachCard.secondaryButtonText ? `<a href="${eachCard.secondaryButtonLink}" target="${eachCard.openLinkInNewTabSecondary ? '_blank' : '_self'}" title="${eachCard.secondaryButtonText}" class="btn btn-primary-outline" data-labeltext="${eachCard.secondaryButtonText}"> <span class="cmp-button__text">${eachCard.secondaryButtonText}</span></a>` : ''}</div>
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
        let swiperContainer = rootDom.querySelector(".swiper-container");
        if (swiperContainer) {
          swiperContainer.swiper.destroy(true, true);
          initializeSwiper(swiperContainer);
        } else {
          initializeSwiper(swiperContainer);
        }
      })

    } else {
      var root = '.content' + index;
      var rootDom = document.querySelector(root);
      rootDom.querySelector('.swiper-wrapper').innerHTML = '';
      rootDom.querySelector('.swiper-wrapper').innerHTML = getUniqueBlankCardHtml();
      let swiperContainer = rootDom.querySelector(".swiper-container");
      if (swiperContainer) {
        swiperContainer.swiper.destroy(true, true);
        initializeSwiper(swiperContainer);
      } else {
        initializeSwiper(swiperContainer);
      }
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
