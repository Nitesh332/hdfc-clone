function loadContainer() {
    // var masonry = document.querySelector('#masonry');
    var masonry = document.querySelector('.cmp-container');
    var containers = masonry.querySelectorAll('.csr-img-container');

    // containers.forEach(function (container) {
    //     let containerId = container.getAttribute("id");
    //     if (containerId == 5) {
    //         container.innerHTML += '<div class="button"><button id="viewmore" class="btn btn-secondary cmp-button" onclick="loadMoreContainers()"><p class="cmp-button__text">View All</p><span class="icon-arrow-right-bold icon-right"></span></button></div>'
    //     }
    //     if (containerId > 5) {
    //         container.style.display = 'none'
    //     }
    // });
}

window.addEventListener('load', loadContainer);
window.addEventListener('resize', loadContainer);

var fetchMasonry = function (container, items, columns) {
    var CONTAINER_EL = document.querySelector("#" + container);
    var WRAPPER_CONTAINER_EL = CONTAINER_EL.parentNode;
    var ITEMS_ELS = document.querySelectorAll("." + items);
    CONTAINER_EL.parentNode.removeChild(CONTAINER_EL);
    var NEW_CONTAINER_EL = document.createElement('div');
    NEW_CONTAINER_EL.setAttribute('id', container);
    NEW_CONTAINER_EL.classList.add('masonry-layout', "columns-" + columns);
    WRAPPER_CONTAINER_EL.appendChild(NEW_CONTAINER_EL);
    for (var i = 1; i <= columns; i++) {
        var COLUMN = document.createElement('div');
        COLUMN.classList.add("masonry-column-" + i);
        NEW_CONTAINER_EL.appendChild(COLUMN);
    }
    var countColumn = 1;
    ITEMS_ELS.forEach(function (item) {
        if(item.getAttribute("data-skip") == "true"){
            countColumn = countColumn + 1
        }
        countColumn = countColumn > columns ? 1 : countColumn;
        var col = document.querySelector("#" + container + " > .masonry-column-" + countColumn);
        col.appendChild(item);
        countColumn = countColumn < columns ? countColumn + 1 : 1;
    });
};

function adjustLayout() {
    var width = window.innerWidth;
    var masonry = document.querySelector('.masonry');

    if (width <= 768) {
        fetchMasonry('masonry', 'csr-img-container', 1);
    } else {
        fetchMasonry('masonry', 'csr-img-container', 3);
    }
}

// Call adjustLayout on page load and window resize
window.addEventListener('load', adjustLayout);
// window.addEventListener('resize', adjustLayout);



function loadMoreContainers() {
    var masonry = document.querySelector('#masonry');
    var button = document.querySelector('#viewmore')
    var containers = masonry.querySelectorAll('.csr-img-container');
    containers.forEach(function (container) {
            container.style.display = 'block'
    });
    button.style.display = 'none'
}