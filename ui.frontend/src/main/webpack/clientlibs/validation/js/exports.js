export var addValidations = {
  onLoad: onLoad,
  currentForm: currentForm
} 

function onLoad(validationobj) {
  $("[data-validation],.validate-required-cls").on({
      "input": dataValidationEvent,
      "change": dataValidationEvent,
  });

  function dataValidationEvent(event) { 
      var validation = $(this).attr("data-validation");
      if ($(event.currentTarget).is(':visible') || event.currentTarget.classList.contains("validate-required-cls")) {
          validationobj[validation](event);
      }
  }
}

function currentForm (validationobj, el) {
  $(el).on({
    "input": dataValidationEvent,
    "change": dataValidationEvent,
  });

  function dataValidationEvent(event) {
      var validation = $(this).attr("data-validation");
      if ($(event.currentTarget).is(':visible') || event.currentTarget.classList.contains("validate-required-cls")) {
          validationobj[validation](event);
      }
  }
}