import { addValidations } from "./exports.js";
var arr;

function getMinMax(event) {
  var min = 0
  try {
    var param = event.target.dataset.param;
    if (param && param.trim()) {
      var paramArr = param.split(",")
      min = parseInt(paramArr[0]);
      var max = parseInt(paramArr[1]);
    }
    var num = max;
    if (num) {
      num = parseInt(num);
      event.target.value = event.target.value.substr(0, num);
    }
  } catch (error) {
    console.warn(error);
  }

  return min;
}

export default function isFormValid(form, type) {
  arr = [];
  form.find("[data-validation]" + type).each(function (index, val) {
    if (type) {

      if ($(this).is(':visible') && $(val).attr('data-validation') != 'notRequired') {
        if ($(this).hasClass("cmp-form-options__field--drop-down")) {
          $(this).trigger('change');
        } else if ($(this).hasClass("cmp-form-options__field--radio")) {
          $(this).trigger('change');
        } else if ($(this).hasClass("cmp-form-options__field--checkbox")) {
          $(this).trigger('change');
        } else {
          $(this).trigger('input');
        }
        var valid = $(this).parents().hasClass("valid") || $(this).parents("fieldset").hasClass("valid");
        arr.push(valid);
      }
    } else {

      if ($(this).hasClass("cmp-form-options__field--drop-down")) {
        $(this).trigger('change');
      } else if ($(this).hasClass("cmp-form-options__field--radio")) {
        $(this).trigger('change');
      } else if ($(this).hasClass("cmp-form-options__field--checkbox")) {
        $(this).trigger('change');
      } else {
        $(this).trigger('input');
      }
      if ($(val).attr('data-validation') != 'notRequired') {
        var valid = $(this).parents().hasClass("valid") || $(this).parents("fieldset").hasClass("valid");
        arr.push(valid);
      }
    }
  });
  form.find(".validate-required-cls").each(function (index, val) {
    $(this).trigger('change');
    var valid = $(this).parents().hasClass("valid") || $(this).parents("fieldset").hasClass("valid");
    arr.push(valid);
  })
  var formValid;
  if (arr.includes(false)) {
    formValid = false;
  } else {
    formValid = true;
  }
  if (formValid) {
    form.addClass("validForm");
    return true;
  } else {
    try {
      form.removeClass("validForm");
      return false;
    } catch (error) {
      console.warn(error);
    }
  }
}

export var validationobj = {
  generic: genericValidation,
  required: requiredValidation,
  fullname: nameValidation,
  emailaddress: emailaddressValidation,
  mobileNo: mobileNumberValidation,
  countrycode: countrycodeNumberValidation,
  pincodeno: pincodeValidation,
  onlyAlpha: onlyAlphaValidation,
  onlyAlphaNumeric: onlyAlphaNumericValidation,
  onlyNumber: onlyNumberValidation,
  dob: dobValidation,
  newdropdown: newDropdownValidation,
  percent: percentValidation,
  notRequired: function () { },
  custom: function () { },
  query: queryValidation,
  onlyAlphaNumberWithoutSpace: onlyAlphaNumericWithoutSpaceValidation,
};

var urlAndHtml = /((http(s)?:\/\/)|(www.)|(<\w+\W+)|(!@#\$%\?,._&=\-\+\(\)\/))/ig
var genericPattern = /^[ A-Za-z0-9₹!@#$%?,._&=\-+\(\)\/]*$/

//WILL RETURN CURRENT ELEMENTS
function returnValidationElements(event) {
  var form = event.currentTarget.closest("form")
  var ele =
    event.currentTarget.closest(".form-group,.ta-val-fn,fieldset") || event.currentTarget.parentElement;
  var value = "";
  if ($(event.currentTarget).hasClass("cmp-form-options__field--drop-down")) {
    value = event.currentTarget.value;
  } else if ($(event.currentTarget).hasClass("cmp-form-options__field--radio")) {

    var _formR = event.currentTarget.closest("form");

    _formR.querySelectorAll('input[name="' + event.currentTarget.name + '"]').forEach(function (eachRadio, index) {
      if (eachRadio.checked) {
        value = eachRadio.value;
      }
    })
  } else if ($(event.currentTarget).hasClass("cmp-form-options__field--checkbox")) {
    value = event.currentTarget.checked && event.currentTarget.value;
  } else {
    value = event.currentTarget.value;
  }
  if (value == "NA" || value == "Select" || value == "select") {
    value = "";
  }
  var fvc = event.currentTarget.closest(".form-group") || ele;
  if (typeof value == 'string') value = value.trim()
  return {
    ele,
    value,
    fvc
  };
}

// name validation
function nameValidation(event) {
  //GET ALL ELEMENTS
  event.target.value = event.target.value.replace(/\s+/g, ' ');
  event.target.value = event.target.value.replace(/[^a-zA-Z ]/g, "");
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["Full name is required.", "Please enter valid name."]

  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;
  var fvc = _obj.fvc;

  var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')

  var pattern = /^[a-zA-Z\s]+$/;
  if (currentValue) {
    $(currentElement).find('.cmp-input__field').attr('title', '')
    if (currentValue.length < 3 || currentValue.length > 50) {
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement).find(".error-txt").removeClass("d-none");
      $(currentElement).find(".error-txt").text(errorMsg[1]);
      fvc.classList.remove("valid");
    } else if (!pattern.test(currentValue)) {
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement).find(".error-txt").removeClass("d-none");
      $(currentElement).find(".error-txt").text(errorMsg[1]);
      fvc.classList.remove("valid");
    } else {
      $(currentElement).find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    }
  } else if (!currentValue && event.target.closest(".notRequired")) {
    $(currentElement).find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find('.cmp-input__field').attr('title', title)
    $(currentElement).find(".error-txt").addClass("d-block");
    $(currentElement).find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}

// DROPDOWN VALIDATION
function requiredValidation(event) {
  //GET ALL ELEMENTS
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["This field is required."]
  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;

  var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')
  $(currentElement).find('.cmp-input__field').attr('title', title)

  var fvc = _obj.fvc;
  if (currentValue && genericPattern.test(currentValue) && !urlAndHtml.test(currentValue)) {
    $(currentElement).find('.cmp-input__field').attr('title', '')
    $(currentElement).parent().find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find('.cmp-input__field').attr('title', title)
    $(currentElement).parent().find(".error-txt").addClass("d-block");
    $(currentElement).parent().find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}

function genericValidation(event) {
  //GET ALL ELEMENTS
  var min = getMinMax(event)
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["This field is required", "The input value is not valid."]
  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;

  var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')
  $(currentElement).find('.cmp-input__field').attr('title', title)

  var fvc = _obj.fvc;

  if (currentValue) {
    if ((genericPattern.test(currentValue) && !urlAndHtml.test(currentValue)) && currentValue.length >= min) {
      $(currentElement).find('.cmp-input__field').attr('title', '')
      $(currentElement).parent().find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    } else {
      $(currentElement).find('.cmp-input__field').attr('title', title)
      $(currentElement).parent().find(".error-txt").addClass("d-block");
      $(currentElement).parent().find(".error-txt").text(errorMsg[1]);
      fvc.classList.remove("valid");
    }
  } else if (!currentValue && event.target.closest(".notRequired")) {
    $(currentElement).find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find('.cmp-input__field').attr('title', title)
    $(currentElement).parent().find(".error-txt").addClass("d-block");
    $(currentElement).parent().find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}

function percentValidation(event) {
  //GET ALL ELEMENTS

  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["The input value is not valid."]
  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;

  var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')
  $(currentElement).find('.cmp-input__field').attr('title', title)

  var fvc = _obj.fvc;

  var pattern = /^((100)|(\d{1,2}(\.\d{0,2})?))([^.%])(%)?$/

  if (currentValue) {
    if (pattern.test(currentValue)) {
      $(currentElement).find('.cmp-input__field').attr('title', '')
      $(currentElement).parent().find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    } else {
      $(currentElement).find('.cmp-input__field').attr('title', title)
      $(currentElement).parent().find(".error-txt").addClass("d-block");
      $(currentElement).parent().find(".error-txt").text(errorMsg[0]);
      fvc.classList.remove("valid");
    }
  } else {
    $(currentElement).find('.cmp-input__field').attr('title', '')
    $(currentElement).parent().find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  }
}

function dobValidation(event) {
  //GET ALL ELEMENTS
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["Please enter date.", "Please enter valid Date"]

  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;
  var fvc = _obj.fvc;

  var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')

  var pattern = /^\d{4}\-\d{2}\-\d{2}$/;
  if (currentValue !== "" && currentValue != undefined) {
    $(currentElement).find('.cmp-input__field').attr('title', '')
    if (!pattern.test(currentValue) || Number(currentValue.split('-')[0]) > 2004) {
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement).find(".error-txt").removeClass("d-none");
      $(currentElement).find(".error-txt").text(errorMsg[1]);
      fvc.classList.remove("valid");
    } else {
      $(currentElement).find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    }
  } else {
    $(currentElement).find('.cmp-input__field').attr('title', title)
    $(currentElement).find(".error-txt").addClass("d-block");
    $(currentElement).find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}


// New Dropdown Validation
function newDropdownValidation(event) {
  //GET ALL ELEMENTS
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["This field is required."]

  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;

  var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')

  var fvc = _obj.fvc;
  if (currentValue) {
    $(currentElement).find('.cmp-input__field').attr('title', '')
    $(currentElement).find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find('.cmp-input__field').attr('title', title)
    $(currentElement).find(".error-txt").addClass("d-block");
    $(currentElement).find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}

function emailaddressValidation(event) {
  //GET ALL ELEMENTS
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["Email id is required.", "Please enter valid email id."]
  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;
  var fvc = _obj.fvc;

  var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')
  $(currentElement).find('.cmp-input__field').attr('title', title)

  //
  if (currentValue) {
    var pattern = /^[A-Za-z0-9]+([\_.-]?[A-Za-z0-9]+){0,2}@[A-Za-z0-9]+([\.-]?[A-Za-z0-9]+){0,2}(\.[A-Za-z0-9]{2,3})+$/gm;
    $(currentElement).find('.cmp-input__field').attr('title', '')
    if (!pattern.test(currentValue)) {
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement).find(".error-txt").text(errorMsg[1]);
      fvc.classList.remove("valid");
    } else {
      $(currentElement).find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    }
  } else if (!currentValue && event.target.closest(".notRequired")) {
    $(currentElement).find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find('.cmp-input__field').attr('title', title)
    $(currentElement).find(".error-txt").addClass("d-block");
    $(currentElement).find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}

// mobile number validation
function mobileNumberValidation(event) {
  //GET ALL ELEMENTS
  var formEl = event.target.closest("form");
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["Mobile number is required.", "Please enter valid mobile number."]
  var countryName = formEl.querySelector('[name="countryName"]');
  if (countryName && countryName.value.toLocaleLowerCase() != "india") {
    var min = 5;
    var max = 15;
    // event.target.value = event.target.value;
    event.target.value = event.target.value.replace(/\D/g, '');
    if (isNaN(parseInt(event.target.value))) {
      event.target.value = "";
    }
    try {
      if (countryName && countryName.options && countryName.options[countryName.selectedIndex]) {
        var selectedOption = countryName.options[countryName.selectedIndex];
        var regex = selectedOption.dataset.regex;
        if (regex) {
          try {
            var param = regex.replaceAll(/[\[\]]/g, "");
            if (param && param.trim()) {
              var paramArr = param.split(",")
              min = parseInt(paramArr[0]) || 6;
              max = parseInt(paramArr[1]) || 15;
            }
            var num = max;
            if (num) {
              num = parseInt(num);
              event.target.value = event.target.value.substr(0, num);
            }

          } catch (error) {
            console.warn(error);
          }
        }
        else {
          try {
            var param = event.target.dataset.param;
            if (param && param.trim()) {
              var paramArr = param.split(",")
              min = parseInt(paramArr[0]) || 6;
              max = parseInt(paramArr[1]) || 15;
            }
            var num = max;
            if (num) {
              num = parseInt(num);
              event.target.value = event.target.value.substr(0, num);
            }
  
          } catch (error) {
            console.warn(error);
          }
        }
      }
      else {
        try {
          var param = event.target.dataset.param;
          if (param && param.trim()) {
            var paramArr = param.split(",")
            min = parseInt(paramArr[0]) || 6;
            max = parseInt(paramArr[1]) || 15;
          }
          var num = max;
          if (num) {
            num = parseInt(num);
            event.target.value = event.target.value.substr(0, num);
          }

        } catch (error) {
          console.warn(error);
        }
      }
    } catch (e) {
      console.warn(e)
    }




    var _obj = returnValidationElements(event);

    var currentElement = _obj.ele;
    var currentValue = _obj.value;
    var fvc = _obj.fvc;

    var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')

    var pattern = /^[0]?[0-9]\d{9}$/;
    if (currentValue !== "") {
      $(currentElement).find('.cmp-input__field').attr('title', '')
      if (currentValue.length <= min) {
        $(currentElement).find(".error-txt").addClass("d-block");
        $(currentElement)
          .find(".error-txt")
          .text(errorMsg[1]);
        fvc.classList.remove("valid");
      } else {
        $(currentElement).find(".error-txt").text("");
        $(currentElement).find(".error-txt").removeClass("d-block");
        fvc.classList.add("valid");
      }
    } else if (!currentValue && event.target.closest(".notRequired")) {
      $(currentElement).find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    } else {
      $(currentElement).find('.cmp-input__field').attr('title', title)
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement).find(".error-txt").text(errorMsg[0]);
      fvc.classList.remove("valid");
    }

    return;
  }
  event.target.value = event.target.value.substr(0, 10);
  event.target.value = event.target.value.replace(/\D/g, '');
  if (isNaN(parseInt(event.target.value))) {
    event.target.value = "";
  }
  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;
  var fvc = _obj.fvc;

  var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')

  // var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["Mobile number is required.","Please enter valid mobile number."]
  var pattern = /^[0]?[456789]\d{9}$/;
  if (currentValue !== "") {
    $(currentElement).find('.cmp-input__field').attr('title', '')
    if (currentValue.length != 10) {
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement)
        .find(".error-txt")
        .text(errorMsg[1]);
      fvc.classList.remove("valid");
    } else if (!pattern.test(currentValue)) {
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement)
        .find(".error-txt")
        .text(errorMsg[1]);
      fvc.classList.remove("valid");
    } else {
      $(currentElement).find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    }
  } else if (!currentValue && event.target.closest(".notRequired")) {
    $(currentElement).find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find('.cmp-input__field').attr('title', title)
    $(currentElement).find(".error-txt").addClass("d-block");
    $(currentElement).find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}

function onlyNumberValidation(event) {
  //GET ALL ELEMENTS
  var min = 0;
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["This Field is required.", "Please enter valid number."]

  // event.target.value = event.target.value;
  event.target.value = event.target.value.replace(/\D/g, '');
  if (isNaN(parseInt(event.target.value))) {
    event.target.value = "";
  }
  try {
    var param = event.target.dataset.param;
    if (param && param.trim()) {
      var paramArr = param.split(",")
      min = parseInt(paramArr[0]);
      var max = parseInt(paramArr[1]);

      var num = max;
      if (num) {
        num = parseInt(num);
        event.target.value = event.target.value.substr(0, num);
      }
    }

  } catch (error) {
    console.warn(error);
  }
  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;
  var fvc = _obj.fvc;

  var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')

  var pattern = /^[0]?[6789]\d{9}$/;
  if (currentValue !== "") {
    $(currentElement).find('.cmp-input__field').attr('title', '')
    if (currentValue.length <= min) {
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement)
        .find(".error-txt")
        .text(errorMsg[1]);
      fvc.classList.remove("valid");
    } else {
      $(currentElement).find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    }
  } else if (!currentValue && event.target.closest(".notRequired")) {
    $(currentElement).find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find('.cmp-input__field').attr('title', title)
    $(currentElement).find(".error-txt").addClass("d-block");
    $(currentElement).find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}

function onlyAlphaNumericValidation(event) {
  //GET ALL ELEMENTS
  var min = 0;
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["This Field is required.", "Please enter valid value."]

  event.target.value = event.target.value.replace(/[^A-Za-z0-9\s]/gi, '');
  try {
    var param = event.target.dataset.param;
    if (param && param.trim()) {
      var paramArr = param.split(",")
      min = parseInt(paramArr[0]);
      var max = parseInt(paramArr[1]);

      var num = max;
      if (num) {
        num = parseInt(num);
        event.target.value = event.target.value.substr(0, num);
      }
    }

  } catch (error) {
    console.warn(error);
  }
  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;
  var fvc = _obj.fvc;

  var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')

  if (currentValue !== "") {
    $(currentElement).find('.cmp-input__field').attr('title', '')
    if (currentValue.length <= min) {
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement)
        .find(".error-txt")
        .text(errorMsg[1]);
      fvc.classList.remove("valid");
    } else {
      $(currentElement).find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    }
  } else if (!currentValue && event.target.closest(".notRequired")) {
    $(currentElement).find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find('.cmp-input__field').attr('title', title)
    $(currentElement).find(".error-txt").addClass("d-block");
    $(currentElement).find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}
function onlyAlphaNumericWithoutSpaceValidation(event) {
  //GET ALL ELEMENTS
  var min = 0;
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["This Field is required.", "Please enter valid value."]

  event.target.value = event.target.value.replace(/[^A-Za-z0-9]/gi, '');
  try {
    var param = event.target.dataset.param;
    if (param && param.trim()) {
      var paramArr = param.split(",")
      min = parseInt(paramArr[0]);
      var max = parseInt(paramArr[1]);

      var num = max;
      if (num) {
        num = parseInt(num);
        event.target.value = event.target.value.substr(0, num);
      }
    }

  } catch (error) {
    console.warn(error);
  }
  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;
  var fvc = _obj.fvc;

  var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')
  var pattern = /^[A-Za-z]{1}[1-9][0-9]+$/;
  if (currentValue !== "") {
    $(currentElement).find('.cmp-input__field').attr('title', '')
    if (currentValue.length <= min) {
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement)
        .find(".error-txt")
        .text(errorMsg[1]);
      fvc.classList.remove("valid");
    } else if (!pattern.test(currentValue)) {
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement)
        .find(".error-txt")
        .text(errorMsg[1]);
      fvc.classList.remove("valid");
    }
    else {
      $(currentElement).find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    }
  } else if (!currentValue && event.target.closest(".notRequired")) {
    $(currentElement).find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find('.cmp-input__field').attr('title', title)
    $(currentElement).find(".error-txt").addClass("d-block");
    $(currentElement).find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}
// Pincode validation
function pincodeValidation(event) {
  //GET ALL ELEMENTS
  event.target.value = event.target.value.substr(0, 6);
  event.target.value = event.target.value.replace(/\D/g, '');
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["Pincode is required.", "Please enter valid pincode."]
  if (isNaN(parseInt(event.target.value))) {
    event.target.value = "";
  }

  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;
  var fvc = _obj.fvc;

  var pattern = /^[1-9]{1}[0-9]{2}[0-9]{3}$/;
  if (currentValue !== "" && currentValue != undefined) {
    if (!pattern.test(currentValue)) {
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement).find(".error-txt").removeClass("d-none");
      $(currentElement).find(".error-txt").text(errorMsg[1]);
      fvc.classList.remove("valid");
    } else {
      $(currentElement).find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    }
  } else if (!currentValue && event.target.closest(".notRequired")) {
    $(currentElement).find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find(".error-txt").addClass("d-block");
    $(currentElement).find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}

// Only Alpha validation
function onlyAlphaValidation(event) {
  //GET ALL ELEMENTS
  var min = 0
  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;
  var fvc = _obj.fvc;
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["This field is required.", "Please enter valid value."]

  try {
    var param = event.target.dataset.param;
    if (param && param.trim()) {
      var paramArr = param.split(",")
      min = parseInt(paramArr[0]);
      var max = parseInt(paramArr[1]);

      var num = max;
      if (num) {
        num = parseInt(num);
        event.target.value = event.target.value.substr(0, num);
      }
    }

  } catch (error) {
    console.warn(error);
  }

  var pattern = /^[A-Za-z\s]+$/i;
  if (currentValue !== "" && currentValue != undefined) {
    if (!pattern.test(currentValue) || currentValue.length <= min) {
      $(currentElement).find(".error-txt").addClass("d-block");
      $(currentElement).find(".error-txt").removeClass("d-none");
      $(currentElement).find(".error-txt").text(errorMsg[1]);
      fvc.classList.remove("valid");
    } else {
      $(currentElement).find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    }
  } else if (!currentValue && event.target.closest(".notRequired")) {
    $(currentElement).find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find(".error-txt").addClass("d-block");
    $(currentElement).find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}

// Mobile  Number Country Code validation
function countrycodeNumberValidation(event) {
  //GET ALL ELEMENTS
  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;
  var fvc = _obj.fvc;
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["Please enter country code.", "Please enter valid country code"];

  var pattern = /^(\+?\d{1,3}|\d{1,4})$/;
  if (currentValue !== "" && currentValue != undefined) {
    if (!pattern.test(currentValue)) {
      $(currentElement).find(".error-txt1").addClass("d-block");
      $(currentElement).find(".error-txt1").removeClass("d-none");
      $(currentElement).find(".error-txt1").text(errorMsg[1]);
      fvc.classList.remove("valid");
    } else {
      $(currentElement).find(".error-txt1").text("");
      $(currentElement).find(".error-txt1").removeClass("d-block");
      fvc.classList.add("valid");
    }
  } else if (!currentValue && event.target.closest(".notRequired")) {
    $(currentElement).find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find(".error-txt1").addClass("d-block");
    $(currentElement).find(".error-txt1").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}

function queryValidation(event) {
  //GET ALL ELEMENTS
  var min = getMinMax(event)
  var errorMsg = event.target.dataset.errorMsg ? event.target.dataset.errorMsg.split(",") : ["This field is required", "The input value is not valid."]
  var _obj = returnValidationElements(event);
  var currentElement = _obj.ele;
  var currentValue = _obj.value;

  var title = $(currentElement).find('.cmp-input__field').attr('data-inp-title')
  $(currentElement).find('.cmp-input__field').attr('title', title)

  var fvc = _obj.fvc;

  var pattern = /^[ A-Za-z0-9!@#$%?,._&=\-+\(\)\/\\'"*:;|\[\]`]*$/

  if (currentValue) {
    if ((pattern.test(currentValue) && !urlAndHtml.test(currentValue)) && currentValue.length >= min) {
      $(currentElement).find('.cmp-input__field').attr('title', '')
      $(currentElement).parent().find(".error-txt").text("");
      $(currentElement).find(".error-txt").removeClass("d-block");
      fvc.classList.add("valid");
    } else {
      $(currentElement).find('.cmp-input__field').attr('title', title)
      $(currentElement).parent().find(".error-txt").addClass("d-block");
      $(currentElement).parent().find(".error-txt").text(errorMsg[1]);
      fvc.classList.remove("valid");
    }
  } else if (!currentValue && event.target.closest(".notRequired")) {
    $(currentElement).find(".error-txt").text("");
    $(currentElement).find(".error-txt").removeClass("d-block");
    fvc.classList.add("valid");
  } else {
    $(currentElement).find('.cmp-input__field').attr('title', title)
    $(currentElement).parent().find(".error-txt").addClass("d-block");
    $(currentElement).parent().find(".error-txt").text(errorMsg[0]);
    fvc.classList.remove("valid");
  }
}

$(document).ready(function () {
  addValidations.onLoad(validationobj);
});