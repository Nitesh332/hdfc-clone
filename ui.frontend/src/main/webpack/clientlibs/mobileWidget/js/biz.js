import { getBannerProduct, getBannerService } from "./api";
import { bannerBoxTemplate } from "./template";

document.addEventListener("DOMContentLoaded", function () {

  try {

    if (authoringMode == 'true') return;

    if (document.querySelector(".homeBanner-mobile")) {
      if (window.innerWidth <= 991) {
        document.querySelector(".hide-mob-widget .homebannerwidget")?.remove();
        let elem = document.querySelector(".homebannerwidget .form-group #products");
        if(elem) {
          elem.checked = true;
        }
      } else {
        document.querySelector(".homeBanner-mobile .homebannerwidget")?.remove();
        let elem = document.querySelector(".hide-mob-widget .homebannerwidget .form-group #products");
        if(elem) {
          elem.checked = true;
        }
      }
    }

    const optionMenus = document.querySelectorAll(".homebannerwidget .selector-wraplist");

    optionMenus?.forEach((e) => {
      const t = e.querySelector(".select-btn"),
        n = e.querySelectorAll(".select-option"),
        s = e.querySelector(".sBtn-text");

      t?.addEventListener("click", (b) => {
        b.stopImmediatePropagation();
        optionMenus?.forEach((t) => {
          if (t !== e) {
            t.classList.remove("active");
          }
        });
        e.classList.toggle("active");
      });

      n?.forEach((t) => {
        t?.addEventListener("click", (b) => {
         try {
          let optionText = t.querySelector(".option-text").innerText;
          s.innerText = optionText;
          e.classList.remove("active");
         } catch (error) {
          console.log(error);
         }
        });
      });
    });
  } catch (e) {
    console.log(e);
  }


  var wrapper = document.querySelector(".select-cards_wrapper");

    apiCall(wrapper);
  // renderData(wrapper);
});

async function apiCall (wrapper) {
  try {
    dataMapping.bannerProductDetails = {};
    dataMapping.bannerServiceDetails = {};

    updateDataMapping();

   let productData = null;
    let serviceData = null;

    // Try fetching product data
    if (BannerProduct.rootPathParam.trim() !== "") {
      try {
        productData = await getBannerProduct(BannerProduct.rootPathParam);
      } catch (productError) {
        console.error("getBannerProduct failed:", productError);
        productData = null;
      }

    }

    if (BannerProduct.rootPathParamService.trim() !== "") {
      // Try fetching service data
      try {
        serviceData = await getBannerService(BannerProduct.rootPathParamService);
      } catch (serviceError) {
        console.error("getBannerService failed:", serviceError);
        serviceData = null;
      }


    }


    // Handle product data fallback
    if (!productData || (Array.isArray(productData) && productData.length === 0)) {
      dataMapping.bannerProductDetails = [{}]; // fallback default for product
    } else {
      dataMapping.bannerProductDetails = productData;
    }

    // Handle service data fallback
    if (!serviceData || (Array.isArray(serviceData) && serviceData.length === 0)) {
      dataMapping.bannerServiceDetails = [{}]; // fallback default for service
    } else {
      dataMapping.bannerServiceDetails = serviceData;
    }

  renderData(wrapper);
  } catch (error) {
    
  }
}

function renderData(wrapper) {
  try {

    let closeElem = wrapper.closest(".bannerbox-wrapper");
    let productTypeBtn = wrapper.querySelector(".productType .select-btn .sBtn-text") 
    ?? closeElem.querySelector(".productType .select-btn .sBtn-text");
    let productBtn = wrapper.querySelector(".products .select-btn .sBtn-text")
      ?? closeElem.querySelector(".products .select-btn .sBtn-text");
    let knowMoreBtn = wrapper.querySelector(".frame-container .know-more-parent .know-more") 
      ?? closeElem.querySelector(".frame-container .know-more-parent .know-more");
    let applyNowBtn = wrapper.querySelector(".frame-container .know-more-parent .apply-now") 
      ?? closeElem.querySelector(".frame-container .know-more-parent .apply-now");
    let dataFlag = true;

    if (wrapper.name == 'ProductsServices') {
      dataFlag = false;

      let productTypeBox = document.querySelector(".homebannerwidget .select-cards_wrapper .productType .options");
      let productBox = document.querySelector(".homebannerwidget .select-cards_wrapper .products .options");

      productTypeBox.innerHTML = bannerBoxTemplate.selectProduct(BannerProduct.defaultText);

      productTypeBtn.textContent = BannerProduct.defaultText;

      productBtn.textContent = BannerProduct.defaultTextForProduct;

      knowMoreBtn.classList.add("disabled");
      applyNowBtn.classList.add("disabled"); 

      if (wrapper.id == 'products') {

        productBox.setAttribute("data-type" , 'product-data');
        productBox.innerHTML = bannerBoxTemplate.selectProduct(BannerProduct.defaultTextForProduct);
        
        for (let i in dataMapping.bannerProductDetails[0]) {
          productTypeBox.innerHTML += bannerBoxTemplate.selectProduct(dataMapping.bannerProductDetails[0][i].dropdownField);
        }
        
      } 
      else if (wrapper.id == 'services') {
        
        productBox.setAttribute("data-type", 'service-data');
        productBox.innerHTML = bannerBoxTemplate.selectProduct(BannerProduct.defaultTextForSecondforService);

        productTypeBox.innerHTML = bannerBoxTemplate.selectProduct(BannerProduct.defaultTextforService);

        productTypeBtn.textContent = BannerProduct.defaultTextforService;

        productBtn.textContent = BannerProduct.defaultTextForSecondforService;

        for (let i in dataMapping.bannerServiceDetails[0]) {
          productTypeBox.innerHTML += bannerBoxTemplate.selectProduct(dataMapping.bannerServiceDetails[0][i].dropdownField);
        }

      }
        
      

      document.querySelectorAll(".productType .select-option").forEach(function (element) {
        element.addEventListener("click", function (event) {
          getData(event.target);
        });
      });

    }

    function getData(event) {
      if (dataFlag) {

        productTypeBtnClick(dataMapping.bannerProductDetails, wrapper, productTypeBtn, productBtn, knowMoreBtn, applyNowBtn, event);

      } else {

        if (wrapper.id == 'products') {

          productTypeBtnClick(dataMapping.bannerProductDetails, document.querySelector(".select-cards_wrapper"), productTypeBtn, productBtn, knowMoreBtn, applyNowBtn, event);

        } else if (wrapper.id == 'services') {

          productTypeBtnClick(dataMapping.bannerServiceDetails, document.querySelector(".select-cards_wrapper"), productTypeBtn, productBtn, knowMoreBtn, applyNowBtn, event);

        }

      }
    }

    delegateEvent(".select-cards_wrapper .selector-wraplist .options .select-option", getData, "click");

  } catch (error) {
    console.error("Error loading banner product or service data:", error);
  }
}


function productTypeBtnClick(data, wrapper, primaryBtn, secondaryBtn, knowMore, applyNow, ClickedEvent) {
  try{
    var isProductTypeBtn;
    let flagForDefault = true;

    if (ClickedEvent.closest(".productType")) {
      isProductTypeBtn = true;
      primaryBtn.closest(".selector-wraplist").classList.remove("active");
    }

    if (isProductTypeBtn) {
      primaryBtn.innerHTML = ClickedEvent.textContent.trim();

      wrapper.querySelector(".products .options").innerHTML = "";
    
      if (wrapper.querySelector(".products .options").dataset.type == 'service-data') {
        secondaryBtn.textContent = BannerProduct.defaultTextForSecondforService;
      } else {
        secondaryBtn.textContent = BannerProduct.defaultTextForProduct;
      }
      knowMore.classList.add("disabled");
      applyNow.classList.add("disabled");

      if (primaryBtn.textContent == BannerProduct.defaultText || primaryBtn.textContent == BannerProduct.defaultTextforService) {
        if (wrapper.querySelector(".products .options").dataset.type == 'service-data'){
          wrapper.querySelector(".products .options").innerHTML =
          bannerBoxTemplate.selectProduct(BannerProduct.defaultTextForSecondforService);
        } else {
          wrapper.querySelector(".products .options").innerHTML =
          bannerBoxTemplate.selectProduct(BannerProduct.defaultTextForProduct);
        }

        secondaryBtn.closest(".selector-wraplist").classList.remove("active");
      }
    }

    if (!isProductTypeBtn) {
      secondaryBtn.closest(".selector-wraplist").classList.remove("active");
    }

    for (let i in data[0]) {

      if (primaryBtn.textContent.includes(data[0][i].dropdownField)) {

        for (let j in data[0][i]) {

          if (typeof data[0][i][j] == "object") {
            let productData = data[0][i][j];

            if (isProductTypeBtn) {

              if (flagForDefault) {
                if (wrapper.querySelector(".products .options").dataset.type == 'service-data') {
                  wrapper.querySelector(".products .options").innerHTML =
                    bannerBoxTemplate.selectProduct(BannerProduct.defaultTextForSecondforService);
                } else {
                  wrapper.querySelector(".products .options").innerHTML =
                    bannerBoxTemplate.selectProduct(BannerProduct.defaultTextForProduct);
                }

                flagForDefault = false;
              }

              wrapper.querySelector(".products .options").innerHTML += bannerBoxTemplate.product(productData);

            } else if (!isProductTypeBtn && ClickedEvent.textContent.trim().replace(/\s+/g, '').includes(productData.text.trim().replace(/\s+/g, ''))) {

              if (knowMore.classList.contains("disabled") && applyNow.classList.contains("disabled")) {
                knowMore.classList.remove("disabled");
                applyNow.classList.remove("disabled");
              }

              secondaryBtn.textContent = productData.text;

              secondaryBtn.closest(".selector-wraplist").classList.remove("active");

              setElementAttributes(knowMore, {
                "href": productData.knowMoreLink,
                "rel": productData.knowMoreEnableNoFollow == 'true' ? "nofollow" : "",
                "target": productData.knowMoreOpenInNewTab,
              });

              setElementAttributes(applyNow, {
                "href": productData.applyNowLink,
                "rel": productData.enableNoFollow == 'true' ? "nofollow" : "",
                "target": productData.openInNewTab,
              });


              if (!productData || !productData.applyNowLink || productData.applyNowLink.trim() === '') {
                applyNow.style.display="none";
              }else{
                applyNow.style.display="block";
              }
              if (!productData || !productData.knowMoreLink || productData.knowMoreLink.trim() == "") {
                knowMore.style.display="none";
              }else{
                 knowMore.style.display="block";
              }

            } else if (!isProductTypeBtn && ClickedEvent.textContent.trim().replace(/\s+/g, '').includes(BannerProduct.defaultTextForProduct.trim().replace(/\s+/g, ''))) {
              secondaryBtn.textContent = BannerProduct.defaultTextForProduct;

              secondaryBtn.closest(".selector-wraplist").classList.remove("active");

              knowMore.classList.add("disabled");
              applyNow.classList.add("disabled");
            } else if (!isProductTypeBtn && (ClickedEvent.textContent.trim().replace(/\s+/g, '').includes(BannerProduct.defaultTextForSecondforService.trim().replace(/\s+/g, '')) && BannerProduct?.defaultTextForSecondforService?.trim().replace(/\s+/g, '') !== '')) {
              secondaryBtn.textContent = BannerProduct.defaultTextForSecondforService;

              secondaryBtn.closest(".selector-wraplist").classList.remove("active");

              knowMore.classList.add("disabled");
              applyNow.classList.add("disabled");
            }

          }

        }

      }

    }
  } catch (error) {
  }

}

function setElementAttributes(element, attributes) {
  for (const key in attributes) {
    if (attributes.hasOwnProperty(key) && attributes[key] != "") {
      element.setAttribute(key, attributes[key]);
    }
  }
}

function delegateEvent(element, callFunction, event) {
  document.addEventListener(event, function (event) {
    if (event.target.closest(element)) {
      callFunction(event.srcElement);
    }
  });
}

// document.querySelectorAll(".bannerbox-radiogroup [name=ProductsServices]")?.forEach(function (e) {
//   e.addEventListener("change" , function (event) {
//     renderData(event.target);
//   });
// });
delegateEvent(".homebannerwidget .bannerbox-radiogroup [name=ProductsServices]", renderData, "change");

