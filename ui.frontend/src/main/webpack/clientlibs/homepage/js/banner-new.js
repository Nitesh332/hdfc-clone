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

function appendProducts(exploreObj, tab, productList) {
    var target = exploreObj[tab.dataset.target]
    var prodArr = target.products

    var prodStr = '<li class="slider-tab" data-target="NA">Select Product</li>'
    if (prodArr) {
        prodArr.forEach(function (prod) {
            if (prod.active) prodStr += '<li class="slider-tab tab-active" data-target="' + prod.url + '">' + prod.title + '</li>'
            else prodStr += '<li class="slider-tab" data-target="' + prod.url + '">' + prod.title + '</li>'
        })
    }
    productList.innerHTML = prodStr
}

document.addEventListener('DOMContentLoaded', function () {

    var categoryList = document.getElementById('productType')
    var productList = document.getElementById('productName')

    var exploreMoreBtn = document.getElementById('explore-more-btn')

    var productCategoryFlag = false
    var productNameFlag = false

    var categoryActiveItem = document.querySelector('.product-category-wrap > .product-category-active')
    var nameActiveItem = document.querySelector('.product-name-wrap > .product-name-active')

    var currentCategoryActive;
    var currentNameActive;

    if (categoryActiveItem) {
        categoryActiveItem.addEventListener('click', function (e) {
            categoryList.classList.toggle('dropdown-active')
            if (categoryList.classList.contains('dropdown-active')) {
                productCategoryFlag = true
                categoryActiveItem.style.borderBottomLeftRadius = 0;
                categoryActiveItem.style.borderBottomRightRadius = 0;
            } else {
                productCategoryFlag = false
                categoryActiveItem.style.borderBottomLeftRadius = '8px';
                categoryActiveItem.style.borderBottomRightRadius = '8px';
            }
        })
    }

    if (nameActiveItem) {
        nameActiveItem.addEventListener('click', function (e) {
            productList.classList.toggle('dropdown-active')
            if (productList.classList.contains('dropdown-active')) {
                productNameFlag = true
                nameActiveItem.style.borderBottomLeftRadius = 0;
                nameActiveItem.style.borderBottomRightRadius = 0;
            } else {
                productNameFlag = false
                nameActiveItem.style.borderBottomLeftRadius = '8px';
                nameActiveItem.style.borderBottomRightRadius = '8px';
            }
        })
    }

    var cfPath;
    if (document.getElementById('productType')) cfPath = document.getElementById('productType').dataset.cfPath

    function pdTabEvent(pdTab, productTabs) {
        if (pdTab.classList.contains('tab-active')) {
            nameActiveItem.textContent = pdTab.textContent
            nameActiveItem.dataset.target = pdTab.dataset.target
            if (exploreMoreBtn) exploreMoreBtn.href = nameActiveItem.dataset.target
            exploreMoreBtn && exploreMoreBtn.classList.remove('explore-disabled')
            currentNameActive = pdTab
        }

        pdTab.addEventListener('click', function (e) {
            productTabs.forEach(function (item) {
                item.classList.remove('tab-active')
            })
            pdTab.classList.add('tab-active')
            nameActiveItem.textContent = pdTab.textContent
            nameActiveItem.dataset.target = pdTab.dataset.target

            if (exploreMoreBtn) exploreMoreBtn.href = nameActiveItem.dataset.target
            currentNameActive = document.querySelector('.product-name-list .slider-tab.tab-active')

            if (nameActiveItem.dataset.target == 'NA') {
                if (currentCategoryActive?.dataset.url != 'NA') {
                  if (exploreMoreBtn) exploreMoreBtn.href = currentCategoryActive.dataset.url
                } else exploreMoreBtn && exploreMoreBtn.classList.add('explore-disabled')
            } else {
                exploreMoreBtn && exploreMoreBtn.classList.remove('explore-disabled')
            }

            productList.classList.toggle('dropdown-active')
            if (productList.classList.contains('dropdown-active')) {
                productNameFlag = true
                nameActiveItem.style.borderBottomLeftRadius = 0;
                nameActiveItem.style.borderBottomRightRadius = 0;
            } else {
                productNameFlag = false
                nameActiveItem.style.borderBottomLeftRadius = '8px';
                nameActiveItem.style.borderBottomRightRadius = '8px';
            }
        })

        pdTab.addEventListener('mouseover', function () {
            currentNameActive && currentNameActive.classList.remove('tab-active')
        })
        pdTab.addEventListener('mouseout', function () {
            currentNameActive && currentNameActive.classList.add('tab-active')
        })
    }

    xhrCall(cfPath).then(function (res) {
        var jsonData = JSON.parse(res)
        var exploreObj = {}

        if (jsonData && jsonData.entities) {
            jsonData.entities.forEach(function (entity) {
                var cfTitle = entity.properties.title
                var productUrls = entity.properties.elements.productUrl
                var defaultSelected = entity.properties.elements.defaultSelected
                var varKeys = entity.properties.elements.productUrl.variationsOrder

                exploreObj[cfTitle] = {
                    url: productUrls.value,
                    active: defaultSelected.value,
                    products: []
                }

                varKeys.forEach(function (key) {
                    var title = productUrls.variations[key].title
                    var url = productUrls.variations[key].value
                    var active = defaultSelected.variations[key].value

                    exploreObj[cfTitle]['products'].push({
                        title,
                        url,
                        active
                    })
                })
            })
        }

        var keysArr = Object.keys(exploreObj)

        var htmlStr = '<li class="slider-tab" data-target="NA">Select Product Type</li>'
        keysArr.forEach(function (key) {
            if (exploreObj[key]['active'] && exploreObj[key]['active'] == true) {
                htmlStr += '<li class="slider-tab tab-active" data-target="' + key + '" data-url=' + exploreObj[key]['url'] + '>' + key + '</li>'
            } else {
                htmlStr += '<li class="slider-tab" data-target="' + key + '" data-url=' + exploreObj[key]['url'] + '>' + key + '</li>'
            }
        })
        categoryList.innerHTML = htmlStr

        var categoryTabItems = document.querySelectorAll('.product-category-wrap > .product-category-list .slider-tab')

        categoryTabItems.forEach(function (tab) {

            if (tab.classList.contains('tab-active')) {
                categoryActiveItem.textContent = tab.textContent
                currentCategoryActive = tab
                if (exploreMoreBtn && currentCategoryActive.dataset.url) {
                  exploreMoreBtn.href = currentCategoryActive.dataset.url
                  exploreMoreBtn.classList.remove('explore-disabled')
                }
                appendProducts(exploreObj, tab, productList)
                var productTabs = document.querySelectorAll('.product-name-wrap > .product-name-list .slider-tab')
                productTabs.forEach(function (pdTab) { pdTabEvent(pdTab, productTabs) })
            }

            tab.addEventListener('click', function (e) {

                categoryTabItems.forEach(function (item) {
                    item.classList.remove('tab-active')
                })
                tab.classList.add('tab-active')

                currentCategoryActive = document.querySelector('.product-category-list .slider-tab.tab-active')
                categoryActiveItem.textContent = tab.textContent

                categoryList.classList.toggle('dropdown-active')
                if (categoryList.classList.contains('dropdown-active')) {
                    productCategoryFlag = true
                    categoryActiveItem.style.borderBottomLeftRadius = 0;
                    categoryActiveItem.style.borderBottomRightRadius = 0;
                } else {
                    productCategoryFlag = false
                    categoryActiveItem.style.borderBottomLeftRadius = '8px';
                    categoryActiveItem.style.borderBottomRightRadius = '8px';
                }

                if (e.target !== tab) return
                nameActiveItem.innerHTML = "Select Product"
                nameActiveItem.dataset.target = "NA"
                if (tab.dataset.target != 'NA') {
                  if (exploreMoreBtn) {
                    exploreMoreBtn.href = currentCategoryActive.dataset.url
                    exploreMoreBtn.classList.remove('explore-disabled')
                  }
                } else {
                  exploreMoreBtn && exploreMoreBtn.classList.add('explore-disabled')
                  productList.innerHTML = '<li class="slider-tab" data-target="NA">Select Product</li>'
                }

                appendProducts(exploreObj, tab, productList)

                var productTabs = document.querySelectorAll('.product-name-wrap > .product-name-list .slider-tab')
                productTabs.forEach(function (pdTab) { pdTabEvent(pdTab, productTabs) })
            })

            tab.addEventListener('mouseover', function () {
                currentCategoryActive && currentCategoryActive.classList.remove('tab-active')
            })
            tab.addEventListener('mouseout', function () {
                currentCategoryActive && currentCategoryActive.classList.add('tab-active')
            })
        })

        document.addEventListener('click', function (event) {
            if (productNameFlag && !event.target.closest('.product-name-active')) {
                productList.classList.remove('dropdown-active')
                productNameFlag = false
                nameActiveItem.style.borderBottomLeftRadius = '8px';
                nameActiveItem.style.borderBottomRightRadius = '8px';
            }
            if (productCategoryFlag && !event.target.closest('.product-category-active')) {
                categoryList.classList.remove('dropdown-active')
                productCategoryFlag = false
                categoryActiveItem.style.borderBottomLeftRadius = '8px';
                categoryActiveItem.style.borderBottomRightRadius = '8px';
            }
        })
    }).catch(function (err) {
        console.warn(err);
    })
})