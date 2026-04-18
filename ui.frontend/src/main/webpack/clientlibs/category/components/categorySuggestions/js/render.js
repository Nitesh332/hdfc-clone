import { checkAllSelectedCardForCompare, getSuggestionBlankCardHtml, processCashbackList, processFeatureList, processToString, registerCompareCardCheckBoxEvent, registerPopupEvent } from "../../compare-product-common/js/biz";

export function renderSuggestedCards() {
    return new Promise(function () {
        document.querySelector(".suggested-cardcount").innerHTML = `(<span>${dataMapping.suggestedCard.length}</span>` + ` results)`;
        var cardHtml = "";
        document.querySelector('.swiper-wrapper.suggested-card-container').innerHTML = "";
        dataMapping.suggestedCard.forEach(function (eachCard, index) {
            cardHtml += `<div class="swiper-slide">
        <div class="ourcardSuits-sec">
            <div class="card-wrap"> 
                <div class="header-card">
                    <div class="leftcard-area"><img data-src="${eachCard.cardImage}" src="${eachCard.cardImage}" alt="${eachCard.alt}" width="220" height="137" class="card-pic lazy"></div>
                    <div class="rightcard-area">
                        <ul class="badge-cont">
                            <li> <a href="#" title="${eachCard.badgeText}" class="badge ${eachCard.badgeStyle}" style="background:${eachCard.badgeBgColor};color:${eachCard.badgeColor}">${eachCard.badgeText}</a></li>
                        </ul>
                        <h3 class="card-Title">${eachCard.cardTitle}</h3>
                        <p class="card-desc">${eachCard.cardDescription}</p>
                    </div>
                </div>
                <div class="body-card">
                    <div class="features-card">
                        <div class="addtoCOmpare"> 
                            <div tabindex="-1" role="checkbox" aria-checked="false"  class="custom-check">
                                <input id="compareCheckbox${index}" data-choosencard="${eachCard.id}" name="compareCheckbox" type="checkbox" tabindex="0" class="compareCheckbox">
                                <label for="compareCheckbox${index}" tabindex="0">Add to compare</label>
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
                                <h4 class="feature-title">${eachCard.cashBackTitle}</h4>
                            </div>
                            <p class="cashBack-text">${processToString(eachCard.cashbackCardText)}<a href="#" class="link-more">many more </a></p>
                        </div>
                        <div class="benefits-wrap"> 
                            <div class="title-wrap"> <span class="${eachCard.benefitTitleIcon}"></span>
                                <h4 class="feature-title">${eachCard.benefitTitle}</h4>
                            </div>
                            <ul class="badge-cont">
                            ${processCashbackList(eachCard.benefitList,eachCard.benefitColorList,eachCard.benefitBgColorList, 1)}
                            ${eachCard.benefitList.length > 4
                    ? `<li class="more-benefits"> 
                                        <a href="javascript:void(0);" title="+${eachCard.benefitList.length - 4}" class="badge style-6">+${eachCard.benefitList.length - 4}</a>
                                        <div class="benefits-tooltip"> 
                                            <ul class="badge-cont">
                                                ${processCashbackList(eachCard.benefitList,eachCard.benefitColorList,eachCard.benefitBgColorList, 0)}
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
    </div>`
        })
        document.querySelector('.swiper-wrapper.suggested-card-container').innerHTML += cardHtml + getSuggestionBlankCardHtml();
        registerPopupEvent();
        registerCompareCardCheckBoxEvent();
        checkAllSelectedCardForCompare();
    })
}