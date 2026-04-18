import { fragmentCall } from "./checklist-filter";

$(function () {
  var filterVisible = false
  var filterWrap = document.querySelector('.white-wrapper')

  if (filterWrap) {
    setTimeout(function () {
      filterWrap.style.display = 'none'
    }, 3000);
  }

  $('#' + $('.filterTabs.active').siblings().data('target')).hide()

  $('.filter-btn').on('click', function (e) {
    e.preventDefault();
    if (filterVisible) {
      $('.white-wrapper').hide();
      filterVisible = false
    } else {
      $('.white-wrapper').show();
      setTimeout(() => {
        filterVisible = true
      }, 5);
    }

    if (filterWrap) {
      document.addEventListener('click', function (event) {
        if (!event.target.closest('.white-wrapper') && filterVisible) {
          filterWrap.style.display = 'none'
          filterVisible = false
        }
      })
    }
  })

  $('.filterTabs').on('click', function (e) {
    e.preventDefault();
    $(this).addClass('active');
    $(this).siblings().removeClass('active');
    if ((!(window.location.href).includes('faqs')) && $(this).data('target') == 'nri') {
      $('#country-dropdown-option').show();
      $('#product-dropdown-option').show();
      $('#product-resident-dropdown-option').hide();
      $('.salariedSelfEmployed').show();
    } else {
      $('#country-dropdown-option').hide();
      $('#product-dropdown-option').hide();
      $('#product-resident-dropdown-option').show();
    }
    document.querySelectorAll('.filterTabs.active').forEach(function (nriactive) {
      if (nriactive.dataset.target == 'nri') {
        $('#country-dropdown-option').show();
        $('#product-dropdown-option').show();
        $('#product-resident-dropdown-option').hide();
      }
    })
  })

  $('.filter-btn-link').on('click', function (e) {
    e.preventDefault();
    $('.white-wrapper').hide();
    filterVisible = false
    if ((window.location.href).includes('faqs')) {
      $('#' + $('.filterTabs.active').siblings().data('target')).hide()
      $('#' + $('.filterTabs.active').data('target')).show()
    } else {
      fragmentCall()
    }
  })

  // DONE
    if (location.hash) {
      var hash = location.hash
      history.pushState({}, null, location.pathname)
      if (hash === '#nriFaqs') {
        document.querySelector('[data-target=nri]').click()
        setTimeout(function () {
          document.querySelector('.filter-btn-link.white-arrow-btn').click()
        }, 2500) 
      }
    }
})