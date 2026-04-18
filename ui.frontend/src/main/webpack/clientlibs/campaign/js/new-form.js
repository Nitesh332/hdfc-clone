import { hideModal } from "../../investors/js/modals/basic-modal";
var form = $("#new-campaign-form");
form.prop("autocomplete", "off");
var otpContainer = $(".otpSection form");
otpContainer.prop("autocomplete","off")
var submit = otpContainer.find("[type=SUBMIT]");
$(submit).prop("disabled", true);
$(submit).css("opactiy", 0.65);
var otpVerificationModal = document.querySelector(".campaign-new-form");
var otpSuccessModal = document.querySelector(".campaign-new-form-sucess");
var backdrop = document.querySelector(".loan-modal-backdrop");

document
  .getElementById("close-otp-confirmation")
  .addEventListener("click", function () {
    hideModal(otpVerificationModal, backdrop);
  });
document
  .getElementById("close-otp-success")
  .addEventListener("click", function () {
    hideModal(otpSuccessModal, backdrop);
  });

let otpValue = "";

$(".otp-input .cmp-form-text__text").each(function (index) {
  $(this).prop("maxlength", 1);
  $(this).on("input", function (e) {
    this.value = this.value.replace(/\D/g, "");
    if (isNaN(parseInt(this.value))) {
      this.value = "";
    }
    if ($(e.target).val().length === 1) {
      $(this)
        .closest(".otp-input")
        .next(".otp-input")
        .find(".cmp-form-text__text")
        .focus();
    }

    // Update otpValue here based on current state of all inputs
    otpValue = "";
    $(".otp-input .cmp-form-text__text").each(function () {
      otpValue += $(this).val();
    });

    // Check if all inputs are filled
    let allFilled = $(".otp-input .cmp-form-text__text")
      .toArray()
      .every((input) => $(input).val().length === 1);
    if (allFilled) {
      $(submit).prop("disabled", false);
      $(submit).css("opacity", "1");

      $("input[name='otpValue']").val(otpValue);
    } else {
      $(submit).prop("disabled", true);
      $(submit).css("opacity", "0.65");
    }
  });
});
