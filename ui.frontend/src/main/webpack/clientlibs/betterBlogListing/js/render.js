export const blogListingTemplate = {

  paginationList: function (page, isEllipsis = false) {
    if (isEllipsis) {
      return `
        <li class="pagination-item ellipsis"><a href="javascript:void(0)">...</a></li>
      `;
    }
    return `
      <li class="pagination-item">
        <a href="javascript:void(0)">${page}</a>
      </li>
    `;
  },

  singleCard: function (data) {

    let tags = '';

    data.tags?.forEach(function (tag) {
      let lastPart = tag.split("/").pop();

      lastPart = lastPart.replace(/-/g, " ").replace(/\b\w/g, (match) => match.toUpperCase());

      tags += `<a href="javascript:void(0);" class="mcbadge">${lastPart}</a>`;

    });

    let date = new Date(data.dateAndTime);

    let formattedDate = formatDate(date);

    let subCategoryStr = '';

    data.subCategory.forEach(subCategoryData => {

      subCategoryStr += `<input type="hidden" class="subCategoryMatchSingleData" 
      value=${subCategoryData}>`;

    });

    return `
  <div class="teaser mc-card">
    ${subCategoryStr || ''}

    <div class="cmp-teaser">
    ${data?.main?._path ? `
      <div class="cmp-teaser__image">
        <div class="cmp-image">
          ${data?.type ? `<span class="imgBadge">${data.type}</span>` : ''}

          <a href="${data?.redirection != null ? data?.redirection?._path + ".html" : 'javascript:void(0)'}">
            ${data?.desktopImage || data?.tabViewImage || data?.mobileViewImage
          ? '<picture class="d-block">'
          : ''
        }

            ${data?.desktopImage
          ? `<source media="(max-width: 1024px)" srcset="${data.desktopImage._path}">`
          : ''
        }

            ${data?.tabViewImage
          ? `<source media="(max-width: 767px)" srcset="${data.tabViewImage._path}">`
          : ''
        }

            ${data?.mobileViewImage
          ? `<source media="(max-width: 540px)" srcset="${data.mobileViewImage._path}">`
          : ''
        }

            <img src="${data?.main?._path || ''}" alt="money_choice" 
            class="cmp-image__image card-img" loading="lazy">

            ${data?.desktopImage || data?.tabViewImage || data?.mobileViewImage
        ? '</picture>'
        : ''
      }

            ${data?.type === 'Video'
        ? '<span title="play icon" class="icon-play playManual"></span>'
        : ''
      }

            ${data?.type === 'Podcast'
        ? '<span title="Icon podcast" class="icon-podcast playManual"></span>'
        : ''
      }
          </a>
        </div>
      </div>
` : ''}
      <div class="cmp-teaser__content">
        ${tags ? `
        <div class="mainbadge-area">
          ${tags || ''}
        </div> ` : ''}

        <a href="${data?.redirection != null ? data?.redirection?._path + ".html" : 'javascript:void(0)'}" 
          aria-label="${data?.title || 'card'}" 
          tabindex="0" 
          class="cmp-teaser__title">${data?.title || ''}</a>

        <div class="cmp-teaser__description">
          ${data?.description?.html || ''}
        </div>
      </div>

      <div class="bottom-info">
        <div class="card-wrap">
         ${formattedDate ? `
          <span class="icon-clock manual"></span>
          <p aria-label="Posted on ${formattedDate || ''}" class="${data?.duration ? 'card-date' : 'card-date empty-content'}">
            ${formattedDate || ''}
          </p> ` : ''}
          <p aria-label="${data?.duration || ''}" class="card-time">
            ${data?.duration || ''}
          </p>
        </div>

        <div aria-label="Total views ${data?.views || ''}" class="card-view">
        ${data?.views ?
          `<span class="icon-view viewIcon"></span><span>${data?.views || ''}</span>` : ''}
        </div>
      </div>
    </div>
  </div>
`;

  },

};

function formatDate(date) {
  // Array of month names
  let months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Get month, day and year
  let month = months[date.getMonth()];
  let day = String(date.getDate()).padStart(2, '0');
  let year = date.getFullYear();

  // Format the date as "MMM DD, YYYY"
  let formattedDate = `${month} ${day}, ${year}`;

  return formattedDate;
}


