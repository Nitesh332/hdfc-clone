/**
 * How to use:
 *
 * 1. Add class to checkbox
 *
 *		Example: granite:class="cq-dialog-checkbox-showhide"
 *
 * 2. Add cq-dialog-checkbox-showhide-target data-attribute to checkbox with the value being the selector to target for toggleing
 *
 *		Example: cq-dialog-checkbox-showhide-target=".togglefield"
 *
 * 3. Add target class to toggleable fields or components
 *
 *	    Example: granite:class="togglefield"
 */
(function (document, $) {
  "use strict";

  // when dialog gets injected
  $(document).on("foundation-contentloaded", function (e) {
    // if there is already an inital value make sure the according target element becomes visible
    checkboxShowHideHandler($(".cq-dialog-checkbox-showhide", e.target));
    setTimeout(function () {
      dropdownClickHandle();
    }, 1000)
  });

  $(document).on("change", ".cq-dialog-checkbox-showhide", function (e) {
    checkboxShowHideHandler($(this));
  });

  function checkboxShowHideHandler(el) {
    el.each(function (i, element) {
      if ($(element).is("coral-checkbox")) {
        // handle Coral3 base drop-down
        Coral.commons.ready(element, function (coralComponent) {
          showHide(coralComponent, element);
          coralComponent.on("change", function () {
            showHide(coralComponent, element);
          });
        });
      } else {
        // handle Coral2 based drop-down
        var component = $(element).data("checkbox");
        if (component) {
          showHide(component, element);
        }
      }
    })
  }

  function showHide(component, element) {
    console.log('showing');
    // get the selector to find the target elements. its stored as data-.. attribute
    var target = $(element).data("cqDialogCheckboxShowhideTarget");
    var $target = $(target);


    if (target) {
      $target.addClass("hide");
      if (component.checked) {
        $target.removeClass("hide");
      }
    }
  }
  function dropdownClickHandle() {
    try {
      $(".cq-dialog-dropdown-showhide").each(function () {
        var $dropdown = $(this);
        var selectedValue = $dropdown.find("coral-select-item:selected").attr("value");

        var $scope = $dropdown.closest(".foundation-layout-util-vmargin"); // scope to multifield item
        if (!$scope.length) {
          $scope = $dropdown.closest(".cq-dialog"); // fallback to entire dialog
        }
        $scope.find("[data-showhidetargetvalue]").each(function () {
          $(this).addClass("hide");
        })
        // show only matching
        $scope.find("[data-showhidetargetvalue='" + selectedValue + "']").removeClass("hide");

      });
    } catch (error) {
        console.warn(error,"Error For the Dialog Box!")
    }
  }

})(document, Granite.$);