import { getBannerProduct, getBannerService } from "./api";
import { bannerBoxTemplate } from "./template";

document.addEventListener("DOMContentLoaded", function () {

  try {

    const optionMenus = document.querySelectorAll(".selector-wraplist");

    optionMenus?.forEach((e) => {
      const t = e.querySelector(".select-btn"),
        n = e.querySelectorAll(".select-option"),
        s = e.querySelector(".sBtn-text");

      t?.addEventListener("click", () => {
        optionMenus?.forEach((t) => {
          if (t !== e) {
            t.classList.remove("active");
          }
        });
        e.classList.toggle("active");
      });

      n?.forEach((t) => {
        t?.addEventListener("click", () => {
          let optionText = t.querySelector(".option-text").innerText;
          s.innerText = optionText;
          e.classList.remove("active");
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

    await getBannerProduct(BannerProduct.rootPathParam);
    await getBannerService(BannerProduct.rootPathParamService);

  renderData(wrapper);
  } catch (error) {
    
  }
}

function renderData(wrapper) {
  try {


    let productTypeBtn = document.querySelector(".select-cards_wrapper .productType .select-btn .sBtn-text");
    let productBtn = document.querySelector(".select-cards_wrapper .products .select-btn .sBtn-text");
    let knowMoreBtn = document.querySelector(".select-cards_wrapper .frame-container .know-more-parent .know-more");
    let applyNowBtn = document.querySelector(".select-cards_wrapper .frame-container .know-more-parent .apply-now");
    let dataFlag = true;

    if (wrapper.name == 'ProductsServices') {
      dataFlag = false;

      let productTypeBox = document.querySelector(".select-cards_wrapper .productType .options");

      productTypeBox.innerHTML = bannerBoxTemplate.selectProduct(BannerProduct.defaultText);

      productTypeBtn.textContent = BannerProduct.defaultText;

      productBtn.textContent = BannerProduct.defaultTextForProduct;

      knowMoreBtn.classList.add("disabled");
      applyNowBtn.classList.add("disabled");

      if (wrapper.id == 'products') {

        for (let i in dataMapping.bannerProductDetails[0]) {
          productTypeBox.innerHTML += bannerBoxTemplate.selectProduct(dataMapping.bannerProductDetails[0][i].dropdownField);
        }

      } else if (wrapper.id == 'services') {

        for (let i in dataMapping.bannerServiceDetails[0]) {
          productTypeBox.innerHTML += bannerBoxTemplate.selectProduct(dataMapping.bannerServiceDetails[0][i].dropdownField);
        }

      }

      document.querySelectorAll(".select-cards_wrapper .productType .select-option").forEach(function (element) {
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
  try {
    var isProductTypeBtn;
    let flagForDefault = true;

    if (ClickedEvent.closest(".productType")) {
      isProductTypeBtn = true;
      primaryBtn.closest(".selector-wraplist").classList.remove("active");
    }

    if (isProductTypeBtn) {
      primaryBtn.innerHTML = ClickedEvent.textContent.trim();

      secondaryBtn.textContent = BannerProduct.defaultTextForProduct;
      wrapper.querySelector(".products .options").innerHTML = "";
      knowMore.classList.add("disabled");
      applyNow.classList.add("disabled");

      if (primaryBtn.textContent == BannerProduct.defaultText) {
        wrapper.querySelector(".products .options").innerHTML =
          bannerBoxTemplate.selectProduct(BannerProduct.defaultTextForProduct);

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
                wrapper.querySelector(".products .options").innerHTML =
                  bannerBoxTemplate.selectProduct(BannerProduct.defaultTextForProduct);

                flagForDefault = false;
              }

              wrapper.querySelector(".products .options").innerHTML += bannerBoxTemplate.product(productData);

            } else if (!isProductTypeBtn && ClickedEvent.textContent.includes(productData.text)) {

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

            } else if (!isProductTypeBtn && ClickedEvent.textContent.includes(BannerProduct.defaultTextForProduct)) {
              secondaryBtn.textContent = BannerProduct.defaultTextForProduct;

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

delegateEvent(".bannerbox-wrapper .bannerbox-radiogroup [name=ProductsServices]", renderData, "change");
