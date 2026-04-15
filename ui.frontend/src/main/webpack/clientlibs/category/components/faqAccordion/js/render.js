export const dynamicFaqTemplate = {

  structure: function (data , index , wrapper , otherData) {
    return `
    <div class="cmp-accordion__item">
      
      <${wrapper.dataset.element} class="cmp-accordion__header 
      ${index == wrapper.dataset.expanditem || index == 0 ? 'active' : ''}">
        
        <button id="detailed-accordion-item-fbe5440e0${index}-button"
        class= "cmp-accordion__button ${index == wrapper.dataset.expanditem || index == 0 ? 'active' : ''} 
        ${wrapper.dataset.beforeicon}" type="button" data-titlebgcolor=${otherData.titleBgColor} data-iconbefore=${wrapper.dataset.beforeicon}
        style="${otherData.titleBgColor ?  "background-color:" +  otherData.titleBgColor: ""}" >
             
          <span class="cmp-accordion__title">${data.accordion_title}</span>
             
          <span class="cmp-accordion__icon ${otherData.iconAfter ? otherData.iconAfter : ''}" data-iconafter=${otherData.iconAfter}
          style="${otherData.iconColor ? "color:" + otherData.iconColor : ""}" 
          data-accordIcon=${otherData.iconColor}></span>
         
        </button >
        
      </${wrapper.dataset.element}>

      <div id="faq-accordion-item${index}-panel"
        class="cmp-accordion__panel ${index == wrapper.dataset.expanditem || index == 0 ? 'active' : ''}"
        role="region" aria-labelledby="${index}-button" data-cmp-hook-accordion="panel">
        <div class="accordion-faq_content">
          <div id="text-${index}" class="accordion-faq_description">
            ${data.accordion_item}
          </div>
        </div>
      </div>
    </div >`;
  },

  options : function (data) {
    return `
        <li class="select-option">
          <a data-toggle="depositstab" href="javascript:void(0);" 
          title="${data.title}" data-target=${data.value} class="option-text">${data.title}</a>
        </li>
    `;
  }

};
