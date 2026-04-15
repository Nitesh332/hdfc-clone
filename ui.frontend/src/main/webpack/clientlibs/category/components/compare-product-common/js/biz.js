import { addCardToPopUp } from "../../comparePopUp/js/biz";
import { callCardSuggestorApi } from "./api";

window.addEventListener('pageshow', function(event) {
    if (event.persisted) {
        document.querySelector('#overlay-body').classList.remove('hidden')
        document.querySelector('#loading-bar-spinner').style.opacity=1
        document.querySelector('#loading-bar-spinner').style.display='block'
        window.location.reload();
    }
});

export function checkAllSelectedCardForCompare() {
    try {
        document.querySelectorAll('input[data-choosencard]').forEach(function (element) {
            element.checked = false;
        })
        dataMapping.cardToCompare.forEach(element => {
            document.querySelectorAll('input[data-choosencard="' + element + '"]').forEach(function (element) {
                element.checked = true;
            })
        });
    } catch (e) {
        console.log(e);
    }
}

export function collectSelectedCard(event) {
    try {
        if (dataMapping.cardToCompare.length == 3 && event.currentTarget.checked) {
            event.currentTarget.checked = false;
            let popupOverlay = document.querySelector("#overlay-body");
            let myContainer = document.querySelector(".popup-container");
            myContainer?.classList.add("popup-show");
            popupOverlay?.classList.remove("hidden");
            popupOverlay?.classList.add("show");
            document.body.classList.add("noScroll");
            return;
        }
        var cardId = event.currentTarget.getAttribute('data-choosencard');
        if (event.currentTarget.checked && dataMapping.cardToCompare.length < 3 && cardId) {
            var notBlank=true;
            if (!dataMapping.cardToCompare.includes(cardId)) {
                dataMapping.cardToCompare.push(cardId);
                updateDataMapping();
                // if(dataMapping.cardDetails.some(data => data.id === cardId && data.hasOwnProperty('compareData') && data.compareData )){
                // }else{
                //     document.querySelectorAll('input[data-choosencard="' + cardId + '"]').forEach(function (each) {
                //         each.checked = false;
                //     })
                //     notBlank=false;
                //     window.alert("Unfortunately, the selected card does not have enough data for comparison. Please try selecting a different card.");
                //     return;
                // }
            }
            // if(notBlank){
                document.querySelectorAll('input[data-choosencard="' + cardId + '"]').forEach(function (each) {
                    each.checked = true;
                })
                addCardToPopUp();
            // }
        } else {
            if (!event.currentTarget.checked && dataMapping.cardToCompare.includes(cardId)) {
                dataMapping.cardToCompare.splice(dataMapping.cardToCompare.indexOf(cardId), 1);
                updateDataMapping();
                document.querySelectorAll('input[data-choosencard="' + cardId + '"]').forEach(function (each) {
                    each.checked = false
                })
                addCardToPopUp();
            }
        }
    } catch (e) { console.log(e); }
}

export function registerCompareCardCheckBoxEvent() {
    document.querySelectorAll('input[data-choosencard]').forEach(function (each) {
        if(!each.hasAttribute("data-eventregisterd")){
            each.addEventListener('change', function (event) {
                collectSelectedCard(event);
            })
            each.setAttribute("data-eventregisterd","true");
        }
    })
}

export function registerPopupEvent() {
    try {
        let popupTrigger = document.querySelectorAll(".popup-link");
    let popupClose = document.querySelector(".popup-close");
    let popupOverlay = document.querySelector("#overlay-body");

    popupTrigger?.forEach((trigger) => {
        trigger?.addEventListener("click", function (e) {
            document.getElementById('categorySelector').classList.add("popup-show");
            popupOverlay.classList.remove("hidden");
            popupOverlay.classList.add("show");
            document.body.classList.add("noScroll");
        });
    });

    popupClose?.removeEventListener("click", function (e) { });

    popupClose?.addEventListener("click", function (e) {
        if (document.querySelector(".popup-show")) {
            document.querySelector(".popup-show").classList.remove("popup-show");
            popupOverlay.classList.add("hidden");
            popupOverlay.classList.remove("show");

            document.body.classList.remove("noScroll");
        }
    });

    popupOverlay?.removeEventListener("click", function (e) { });
    popupOverlay?.addEventListener("click", function (e) {
        if (document.querySelector(".popup-show")) {
            document.querySelector(".popup-show").classList.remove("popup-show");
            popupOverlay.classList.add("hidden");
            popupOverlay.classList.remove("show");
        }
        document.body.classList.remove("noScroll");
    });
    } catch (error) {
        console.log(error);
    }
}
export function getUniqueBlankCardHtml() {
  var blankCard =`<div class="swiper-slide uniqueCardemptyCard">
        <div class="ourcardSuits-sec">
            <div class="card-wrap blur-overlay">
                <div class="header-card">
                    <div class="leftcard-area"><img data-src="${uniqueBlankCardObj.cardImage}" src="${uniqueBlankCardObj.cardImage}" alt="" width="220" height="137" tabindex="-1" class="card-pic lazy"></div>
                    <div class="rightcard-area">
                        <ul class="badge-cont">
                            <li> <a href="" title="Recommended" tabindex="-1" class="badge style-0">Recommended</a></li>
                        </ul>
                        <h3 class="card-Title">${uniqueBlankCardObj.title}</h3>
                        <p class="card-desc">${uniqueBlankCardObj.description}</p>
                    </div>
                </div>
                <div class="body-card">
                <div class="features-card">
                    <div class="addtoCOmpare"> 
                        <div tabindex="-1" role="checkbox" aria-checked="false" class="">
                            <input id="" name="compareCheckbox" type="checkbox" tabindex="-1" class="compareCheckbox">
                            <label for="" tabindex="-1">Add to compare</label>
                        </div>
                    </div>
                    <div class="features-wrap"> 
                        <div class="title-wrap"> <span class="icon-features"></span>
                            <h4 class="feature-title">${uniqueBlankCardObj.featureTitle}</h4>
                        </div>
                        <ul class="features-box"> 
                        ${(() => {
                            let eachList = "";
                            uniqueBlankCardObj.featureList.forEach(each => {
                                eachList += `<li class="features-list"><span class="icon-check"></span>${each}</li>`;
                            });
                            return eachList;
                        })()}
                        </ul>
                    </div>
                    <div class="cashback-wrap">
                        <div class="title-wrap"> <span class="icon-cashback"></span>
                            <h4 class="feature-title">${uniqueBlankCardObj.cashbacktitle}</h4>
                        </div>
                        <p class="cashBack-text">${uniqueBlankCardObj.cashbacks}<a href="#" tabindex="-1" class="link-more">many more </a></p>
                    </div>
                    <div class="benefits-wrap"> 
                        <div class="title-wrap"> <span class="icon-benefits"></span>
                            <h4 class="feature-title">${uniqueBlankCardObj.benefitsTitle}</h4>
                        </div>
                        <ul class="badge-cont">
                        ${(() => {
                            let eachList = "";
                            uniqueBlankCardObj.benefitsList.forEach(each => {
                                eachList += `<li> <a title="${each}" class="badge style-0">${each}</a></li>`;
                            });
                            return eachList;
                        })()}
                        </ul>
                    </div>
                    <div class="btn_wrap"><a href="${uniqueBlankCardObj.primaryCtaLink}" title="${uniqueBlankCardObj.primaryCta}" tabindex="-1" class="btn btn-primary" data-labeltext="${uniqueBlankCardObj.primaryCta}"> <span class="cmp-button__text">${uniqueBlankCardObj.primaryCta}</span></a><a href="${uniqueBlankCardObj.secondaryCtaLink}" title="${uniqueBlankCardObj.secondaryCta}" tabindex="-1" class="btn btn-primary-outline" data-labeltext="${uniqueBlankCardObj.secondaryCta}"> <span class="cmp-button__text">${uniqueBlankCardObj.secondaryCta}</span></a></div>
                </div>
            </div>
            <div class="card-innerBox">
            <h2 class="card-title">${uniqueBlankCardObj.cardTitle}</h2>
            <p class="card-description">${uniqueBlankCardObj.cardDescription} </p>
            <div class="btn-wrap">
            <a data-target="categorySelector" title="${uniqueBlankCardObj.cardCtaText}" tabindex="0" class="btn btn-primary popup-link" data-labeltext="${uniqueBlankCardObj.cardCtaText}">${uniqueBlankCardObj.cardCtaText}</a>
            <a  href="javascript:void(0);" title="${uniqueBlankCardObj.cardLinkText}" class="btn btn-link next-category" data-labeltext="${uniqueBlankCardObj.cardLinkText}">${uniqueBlankCardObj.cardLinkText}</a></div>
            </div>
        </div>
            </div>
        </div>
        </div>`
    return blankCard;
}
export function getSuggestionBlankCardHtml() {
  var blankCard = `<div class="swiper-slide uniqueCardemptyCard">
    <div class="ourcardSuits-sec">
        <div class="card-wrap blur-overlay">
            <div class="header-card">
                <div class="leftcard-area"><img data-src="${suggestionBlankCardObj.cardImage}" src="${suggestionBlankCardObj.cardImage}" alt="" width="220" height="137" tabindex="-1" class="card-pic lazy"></div>
                <div class="rightcard-area">
                    <ul class="badge-cont">
                        <li> <a href="" title="Recommended" tabindex="-1" class="badge style-0">Recommended</a></li>
                    </ul>
                    <h3 class="card-Title">${suggestionBlankCardObj.title}</h3>
                    <p class="card-desc">${suggestionBlankCardObj.description}</p>
                </div>
            </div>
            <div class="body-card">
                <div class="features-card">
                    <div class="addtoCOmpare"> 
                        <div tabindex="-1" role="checkbox" aria-checked="false" class="">
                            <input id="" name="compareCheckbox" type="checkbox" tabindex="-1" class="compareCheckbox">
                            <label for="" tabindex="-1">Add to compare</label>
                        </div>
                    </div>
                    <div class="features-wrap"> 
                        <div class="title-wrap"> <span class="icon-features"></span>
                            <h4 class="feature-title">${suggestionBlankCardObj.featureTitle}</h4>
                        </div>
                        <ul class="features-box"> 
                        ${(() => {
                            let eachList = "";
                            suggestionBlankCardObj.featureList.forEach(each => {
                                eachList += `<li class="features-list"><span class="icon-check"></span>${each}</li>`;
                            });
                            return eachList;
                        })()}
                        </ul>
                    </div>
                    <div class="cashback-wrap">
                        <div class="title-wrap"> <span class="icon-cashback"></span>
                            <h4 class="feature-title">${suggestionBlankCardObj.cashbacktitle}</h4>
                        </div>
                        <p class="cashBack-text">${suggestionBlankCardObj.cashbacks}<a href="#" tabindex="-1" class="link-more">many more </a></p>
                    </div>
                    <div class="benefits-wrap"> 
                        <div class="title-wrap"> <span class="icon-benefits"></span>
                            <h4 class="feature-title">${suggestionBlankCardObj.benefitsTitle}</h4>
                        </div>
                        <ul class="badge-cont">
                        ${(() => {
                            let eachList = "";
                            suggestionBlankCardObj.benefitsList.forEach(each => {
                                eachList += `<li> <a title="${each}" class="badge style-0">${each}</a></li>`;
                            });
                            return eachList;
                        })()}
                        </ul>
                    </div>
                    <div class="btn_wrap"><a href="${suggestionBlankCardObj.primaryCtaLink}" title="${suggestionBlankCardObj.primaryCta}" tabindex="-1" class="btn btn-primary"> <span class="cmp-button__text">${suggestionBlankCardObj.primaryCta}</span></a><a href="${suggestionBlankCardObj.secondaryCtaLink}" title="${suggestionBlankCardObj.secondaryCta}" tabindex="-1" class="btn btn-primary-outline"> <span class="cmp-button__text">${suggestionBlankCardObj.secondaryCta}</span></a></div>
                </div>
            </div>
            <div class="card-innerBox">
                <h2 class="card-title">${suggestionBlankCardObj.cardTitle}</h2>
                <p class="card-description">${suggestionBlankCardObj.cardDescription} </p>
                <div class="btn-wrap">
                    <a href="#uniqueCardsSection" title="${suggestionBlankCardObj.cardCtaText}" tabindex="0" class="btn btn-primary" data-labeltext="${suggestionBlankCardObj.cardCtaText}">${suggestionBlankCardObj.cardCtaText}</a>
                    <a data-target="categorySelector" tabindex="0" href="javascript:void(0);" title="${suggestionBlankCardObj.cardLinkText}" class="btn btn-link popup-link" data-labeltext="${suggestionBlankCardObj.cardLinkText}">${suggestionBlankCardObj.cardLinkText}</a>
                </div>
            </div>
        </div>
    </div>
</div>`
    return blankCard;
}


export function processFeatureList(featureList, featureListIcon) {
    let listString = '';
    featureList.forEach(feature => {
        listString += `<li class="features-list"><span class="${featureListIcon}"></span>${feature}</li>`;
    });
    return listString;
}

export function processCashbackList(featureList,benefitColorList,benefitBgColorList, flag) {
    let listString = '';
    featureList.forEach(function (feature, index) {
        if (flag && index <= 3) {
            listString += `<li> <a  title="${feature}" class="badge style-${index}" style="background:${benefitBgColorList[index]};color:${benefitColorList[index]}">${feature}</a></li>`;
        } else if (!flag && index > 3) {
            listString += `<li> <a  title="${feature}" class="badge style-${index}" style="background:${benefitBgColorList[index]};color:${benefitColorList[index]}">${feature}</a></li>`
        }
    })
    return listString;
}

export function processToString(simpleString) {
    const htmlString = simpleString;
    const tempElement = document.createElement('div');
    tempElement.innerHTML = htmlString;
    const textContent = tempElement.textContent;
    return textContent;
}

export function getCardToCompareData(rootPathParam) {
    return new Promise(function (resolve, reject) {
        callCardSuggestorApi(rootPathParam).then(function () {
            var popUpCards = [];
            dataMapping.cardToCompare.forEach(function (eachCard) {
                dataMapping.cardDetails.forEach(function (singleDetail) {
                    if (singleDetail.id == eachCard) {
                        popUpCards.push(singleDetail);
                    }
                })
            })
            resolve(popUpCards);
        }).catch(function(e){
            console.log(e);
            reject();
        })
    })
}

