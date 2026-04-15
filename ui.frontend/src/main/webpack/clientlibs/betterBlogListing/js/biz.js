import { blogListingTemplate } from "./render";

var blogsData=[];
export function renderPaginationList(data) {
  blogsData = data;

  blogsData.sort((a, b) => new Date(b.dateAndTime) - new Date(a.dateAndTime));

  try {

    blogsData.forEach(function (blog) {
      blog.filteredCardForListing = true;
    });
    // updateDataMapping();

    if (!document.querySelector(".better-money-choices-wrapper")) {
      let mainWrapper = document.querySelectorAll(".bl-money-choices .box-container");

      mainWrapper?.forEach(function (element) {
        var type = element.dataset.type?.split(',');

        type = type?.map(item => {
          let lastPart = item.split("/").pop();
          return lastPart.charAt(0).toUpperCase() + lastPart.slice(1);
        });

        var paginatedData = getPaginationData(element.dataset.category, element.dataset.subcategory,
          element.dataset.tags, type, 1, element.dataset.limit, element.dataset.all); // initial paginatied data

        element.setAttribute("data-paginationlength", paginatedData?.totalFiletedData.length);

        // Calculate total pages based on the limit of items per page
        const totalPages = Math.ceil(paginatedData?.totalFiletedData.length / element.dataset.limit);
        // Initial call to set up the pagination
        updatePagination(1, totalPages, element.querySelector(".pagination-wrapper .pagination-list"), true);

      });
    }
  } catch (error) {
        console.log(error);
  }
}

function delegateEvent(element, callFunction, event) {
  document.addEventListener(event, function (e) {
    if (e.target.closest(element)) {
      callFunction(e.target.closest(element));
    }
  });
}

function paginationClicked(element) {
  try {
    const totalPages = Math.ceil(element.closest(".box-container").dataset.paginationlength
      / element.closest(".box-container").dataset.limit);

    const paginationList = element.closest(".pagination-list");

    let currentPage = parseInt(paginationList.querySelector(".active")?.textContent);

    if (element.classList.contains("prev")) {
      if (currentPage > 1) {
        currentPage -= 1;
        updatePagination(currentPage, totalPages, paginationList);
      }
    } else if (element.classList.contains("next")) {
      if (currentPage < totalPages) {
        currentPage += 1;
        updatePagination(currentPage, totalPages, paginationList);
      }
    } else if (element.textContent.includes('...')) {
      let targetPage;
      if (element.previousElementSibling && element.previousElementSibling.textContent !== '...') {
        const prevPage = parseInt(element.previousElementSibling.textContent);
        if (prevPage === 1) {
          targetPage = Math.max(2, currentPage - 5); // Ensure the targetPage is at least 2
        } else {
          targetPage = Math.max(1, prevPage + 5);
        }
      } else if (element.nextElementSibling && element.nextElementSibling.textContent !== '...') {
        const nextPage = parseInt(element.nextElementSibling.textContent);
        targetPage = Math.min(totalPages, nextPage - 5);
      }
      if (!isNaN(targetPage)) {
        updatePagination(targetPage, totalPages, paginationList);
      }
    } else {
      const clickedPage = parseInt(element.textContent);
      if (!isNaN(clickedPage)) {
        updatePagination(clickedPage, totalPages, paginationList);
      }
    }
  } catch (error) {
    console.error(error);
  }
}

export function updatePagination(currentPage, totalPages, paginationWrapper, notRenderCards) {
  try {
    const prevItem = paginationWrapper.querySelector(".prev");
    const nextItem = paginationWrapper.querySelector(".next");
    const container = paginationWrapper.closest(".box-container");

    let paginationHTML = '';

    if (currentPage > 1) {
      prevItem.classList.remove("disabled");
    } else {
      prevItem.classList.add("disabled");
    }

    if (currentPage < totalPages) {
      nextItem.classList.remove("disabled");
    } else {
      nextItem.classList.add("disabled");
    }

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        if (i === currentPage) {
          paginationHTML += `<li class="pagination-item"><a href="javascript:void(0)" class="active">${i}</a></li>`;
        } else {
          paginationHTML += blogListingTemplate.paginationList(i);
        }
      }
    } else {
      if (currentPage <= 4) {
        for (let i = 1; i <= 5; i++) {
          if (i === currentPage) {
            paginationHTML += `<li class="pagination-item"><a href="javascript:void(0)" class="active">${i}</a></li>`;
          } else {
            paginationHTML += blogListingTemplate.paginationList(i);
          }
        }
        paginationHTML += blogListingTemplate.paginationList('...');
        paginationHTML += blogListingTemplate.paginationList(totalPages);
      } else if (currentPage >= totalPages - 3) {
        paginationHTML += blogListingTemplate.paginationList(1);
        paginationHTML += blogListingTemplate.paginationList('...');
        let flag = true;
        for (let i = totalPages - 4; i <= totalPages; i++) {
          if (i === currentPage) {
            paginationHTML += `<li class="pagination-item"><a href="javascript:void(0)" class="active">${i}</a></li>`;
          } else if (i === totalPages - 1 && currentPage > totalPages && flag === true) {
            currentPage = totalPages - 1;
            paginationHTML += `<li class="pagination-item"><a href="javascript:void(0)" class="active">${i}</a></li>`;
            flag = false;
          }
          else {
            paginationHTML += blogListingTemplate.paginationList(i);
          }
        }
      } else {
        paginationHTML += blogListingTemplate.paginationList(1);
        paginationHTML += blogListingTemplate.paginationList('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          if (i === currentPage) {
            paginationHTML += `<li class="pagination-item"><a href="javascript:void(0)" class="active">${i}</a></li>`;
          } else {
            paginationHTML += blogListingTemplate.paginationList(i);
          }
        }
        paginationHTML += blogListingTemplate.paginationList('...');
        paginationHTML += blogListingTemplate.paginationList(totalPages);
      }
    }

    paginationWrapper.querySelectorAll('.pagination-item:not(.prev):not(.next)').forEach(item => item.remove());

    nextItem.insertAdjacentHTML('beforebegin', paginationHTML);

    if (!notRenderCards) {
      container.querySelector(".mc-tab-content-block").innerHTML = '';

      var type = container.dataset.type?.split(',');

      type = type?.map(item => {
        let lastPart = item.split("/").pop();
        return lastPart.charAt(0).toUpperCase() + lastPart.slice(1);
      });

      var paginatedData = getPaginationData(container.dataset.category, container.dataset.subcategory,
        container.dataset.tags, type, currentPage, container.dataset.limit, container.dataset.all);


      paginatedData.filteredDataWithLimit.forEach(function (data) {
        container.querySelector(".mc-tab-content-block").innerHTML += blogListingTemplate.singleCard(data);
      });
    }

  } catch (error) {
    console.error(error);
  }
}

export function getPaginationData(category, subCategory, tags, type, page, limit, all) {
  try {

    if (!limit) {
      limit = 9;
    }

    let filteredData = [];

    blogsData.forEach(function (singleCard) {

      let categoryCard = isSomeValueTrue(category, singleCard.category);
      // let categoryCard = singleCard.category.some(element => element === category);

      let subCategoryCard = isSomeValueTrue(subCategory, singleCard.subCategory);
      // let subCategoryCard = singleCard.subCategory.some(element => element === subCategory);

    let typeCard = Array.isArray(type) ? type.some(element => element === singleCard.type) : true;


      if (singleCard.filteredCardForListing) {

        if (categoryCard && subCategoryCard && typeCard && all === "true") {
          filteredData.push(singleCard);
        }
        else if ((categoryCard && subCategoryCard && all === "false")) {
          filteredData.push(singleCard);
        } 
        else if (!categoryCard && !subCategoryCard && !typeCard && all === "true") {
          filteredData.push(singleCard);
        }
      }


    });

    return {
      filteredDataWithLimit: filteredData.slice((page - 1) * limit, page * limit),
      totalFiletedData: filteredData
    };
  } catch (error) {
    console.log("Error",error)
  }
}

// function isSomeValueTrue(data, array) {
//   return data ? array.some(element => data.indexOf(element) !== -1) : true;
// }

function isSomeValueTrue(data, array) {
  if (!array || !Array.isArray(array)) return false; // Defensive check
  return data ? array.some(element => data.indexOf(element) !== -1) : true;
}

document.querySelectorAll('.custom-check').forEach(function (each) {

  each.dataset.match = each.dataset.match.replace(/[^\w\d]/g, "").toLowerCase();


  document.querySelectorAll('.subCategoryMatch').forEach(function (eachComp) {
    let subCategory = Array.from(eachComp.dataset.subcategory.split(','));

    let answer = subCategory.some(value => {
      let lastPart = value.split("/").pop();
      lastPart = lastPart.replace(/[^\w\d]/g, "").toLowerCase();

      return lastPart == each.dataset.match;
    });

    if (answer) {
      each.querySelector(".helpUsCheckbox").setAttribute("checked", "checked");
    }
  });

  each.addEventListener('change', function () {

    document.querySelectorAll('.subCategoryMatch').forEach(function (eachComp) {

      eachComp.querySelectorAll(".subCategoryMatchSingleData").forEach(function (elem) {

        let lastPart = elem.value.split("/").pop();
        lastPart = lastPart.replace(/[^\w\d]/g, "").toLowerCase();

        if (lastPart == each.dataset.match) {
          elem.closest(".mc-card").classList.toggle("hideCard");
        }

      });

    });

    blogsData.forEach(function (data) {
      let result = data.subCategory.some(function (eachSubCategory) {
        let lastPart = eachSubCategory.split("/").pop();
        lastPart = lastPart.replace(/[^\w\d]/g, "").toLowerCase();

        return each.dataset.match == lastPart;
      });

      if (result) {
        data.filteredCardForListing = !data.filteredCardForListing;
      }
      // updateDataMapping();

      if (!document.querySelector(".better-money-choices-wrapper")) {
        let mainWrapper = document.querySelectorAll(".bl-money-choices .box-container");

        mainWrapper.forEach(function (element) {
          let type = element.dataset.type.split(',');

          type = type.map(item => {
            let lastPart = item.split("/").pop();
            return lastPart.charAt(0).toUpperCase() + lastPart.slice(1);
          });

          let paginatedData = getPaginationData(element.dataset.category, element.dataset.subcategory,
            element.dataset.tags, type, 1, element.dataset.limit, element.dataset.all);

          element.setAttribute("data-paginationlength", paginatedData.totalFiletedData.length);

          const totalPages = Math.ceil(paginatedData.totalFiletedData.length / element.dataset.limit);

          updatePagination(1, totalPages, element.querySelector(".pagination-wrapper .pagination-list"));

        });
      }
    });

    document.querySelectorAll('.subCategoryMatch .mc-tab-content-block').forEach(function (item) {
      if (item.hasChildNodes()) {
        item.closest(".blogsListing").classList.remove("hideData");
      } else {
        item.closest(".blogsListing").classList.add("hideData");
      }
    });

  });
});

delegateEvent(".money-choices .pagination-wrapper .pagination-item", paginationClicked, "click");

