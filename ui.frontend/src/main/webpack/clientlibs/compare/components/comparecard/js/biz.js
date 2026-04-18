import { getCardToCompareData } from "../../../../category/components/compare-product-common/js/biz";
import { compareDataLayer } from "./datalayer";
import { renderMainPopup, renderPopupCard, renderpopUpList } from "./render";
import html2pdf from 'html2pdf.js'

export function getSelectedCardDetails() {
    getCardToCompareData(compareObj.rootPathParam).then(function (popUpCards) {
        renderPopupCard(popUpCards);
        let popupTrigger = document.querySelectorAll(".popup-link");
        let popupClose = document.querySelector(".popup-close");
        let popupOverlay = document.querySelector("#overlay-body");

        popupTrigger?.forEach((trigger) => {
            trigger?.addEventListener("click", function (e) {
                var targetPopup = this.getAttribute("data-target");
                document.getElementById(targetPopup).classList.add("popup-show");
                popupOverlay.classList.remove("hidden");
                popupOverlay.classList.add("show");
                document.body.classList.add("noScroll");
                dataMapping.compareableCards=[];
                document.querySelectorAll('.custom-check-comparepopup').forEach(function (each) {
                    var cardId=each.querySelector('input').getAttribute('data-choosencard');
                    if (dataMapping.cardToCompare.includes(cardId)) {
                        each.querySelector('input').checked = true
                        !dataMapping.compareableCards.includes(cardId) ?  dataMapping.compareableCards.push(cardId) :'';
                        updateDataMapping();
                    } else {
                        each.querySelector('input').checked = false
                    }
                })
                document.querySelectorAll('.custom-check-list input').forEach(function (each) {
                    each.checked = false
                })
                getPopData();
                document.querySelector('.compare_error_message').style.display = "none";
            });
        });

        popupClose?.addEventListener("click", function (e) {
            if (document.querySelector(".popup-show")) {
                document.querySelector(".popup-show").classList.remove("popup-show");
                popupOverlay.classList.add("hidden");
                popupOverlay.classList.remove("show");
                document.body.classList.remove("noScroll");
            }
        });

        popupOverlay?.addEventListener("click", function (e) {
            if (document.querySelector(".popup-show")) {
                document.querySelector(".popup-show").classList.remove("popup-show");
                popupOverlay.classList.add("hidden");
                popupOverlay.classList.remove("show");
            }
            document.body.classList.remove("noScroll");
        });

        document.querySelectorAll('.icon-close.ccclose').forEach(function (each) {
            each.addEventListener('click', function () {
                var idToRemove = each.nextElementSibling.getAttribute('id');
                var indexToRemove = dataMapping.cardToCompare.indexOf(idToRemove);
                if (indexToRemove !== -1) {
                    dataMapping.cardToCompare.splice(indexToRemove, 1);
                }
                updateDataMapping();
                if(dataMapping.cardToCompare.length == 1){
                    location.href=sessionStorage.getItem("compare-back-redirection");
                }
                dataMapping.cardToCompare.length < 3 ? document.querySelector('.compare_error_message').style.display = "none" : '';
                getSelectedCardDetails();
            })
        })
    }).catch(function (e) { console.log(e) })
}

export function getPopData() {
    var segregatedData = []
    var categoryList = dataMapping.cardDetails.map(function (current, index, arr) {
        return current.primaryCardCategory
    }).flat().filter((value, index, self) => self.indexOf(value) === index)
    categoryList.forEach(function (each) {
        segregatedData[each] = dataMapping.cardDetails.filter(function (current, index, arr) {
            return current.primaryCardCategory.includes(each);
        });
    });
    renderMainPopup(segregatedData);
}

export function getCategoryData(selectedCategory) {
    var segregatedData = [];
    selectedCategory.forEach(function (each) {
        segregatedData[each] = dataMapping.cardDetails.filter(function (current, index, arr) {
            return current.primaryCardCategory.includes(each);
        });
    });
    renderMainPopup(segregatedData);
}

export function getFilterList() {
    var categoryList = dataMapping.cardDetails.map(function (current, index, arr) {
        return current.primaryCardCategory
    }).flat().filter((value, index, self) => self.indexOf(value) === index)
    renderpopUpList(categoryList);
}

export function createPDF() {
    var e = document.getElementById("downloadWrap");
    e.classList.add("active"), html2pdf(e, {
        margin: .1,
        padding: 0,
        filename: "compare-cards.pdf",
        image: {
            type: "jpeg",
            quality: 1
        },
        html2canvas: {
            scale: 1,
            logging: !0
        },
        jsPDF: {
            unit: "in",
            format: "A4",
            orientation: "P"
        }
    }), setTimeout((function () {
        e.classList.remove("active")
    }), 4e3)
}
document.getElementById("printcanvas").onclick = function (event) {
    compareDataLayer(event.currentTarget)
    const e = document.getElementById("downloadWrap").outerHTML,
        t = window.open("", "_self");
        t.document.write("<html><head><title>Print</title>"), 
    t.document.write('<link rel="stylesheet" type="text/css" href="/etc.clientlibs/hdfcbankpws/clientlibs/clientlib-compareCardPrint.css">'), 
    t.document.write("<style>@media print { #content { background-color: transparent; border: none; }</style>"), 
    t.document.write("</head><body>"), 
    t.document.write(e), 
    t.document.write("</body></html>"), 
    // t.document.close(),
    t.print(), 
    setTimeout((function () {
        location.reload()
    }), 100)
}

document.getElementById("downloadcanvas").onclick = function (e) {
    compareDataLayer(e.currentTarget)
    createPDF();
}





