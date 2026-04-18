export const bannerBoxTemplate = {
  product: function ({ text }) {
    return `
    <li class="select-option">
    <a href="javascript:void(0);" title="${text}" class="option-text">
    ${text}
    </a>
    </li>
  `;
  },

  selectProduct: function (defaultText) {
    return `
    <li class="select-option">
    <a href="javascript:void(0);" title="${defaultText}" class="option-text">
    ${defaultText}
    </a>
    </li>
  `;
  }

};
