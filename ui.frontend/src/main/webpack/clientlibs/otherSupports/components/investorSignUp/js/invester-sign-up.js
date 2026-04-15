document.addEventListener('DOMContentLoaded', function () {
    var form;
    var inputs;
    var subscribeButton;
    var nameField;
    var emailField;
    var phoneField;
    var companyField;
    try {
        form = document.getElementById('myForm');
        inputs = form.querySelectorAll('.cmp-form-text__text');
        subscribeButton = document.getElementById('subscribe');
        nameField = document.getElementById('name');
        emailField = document.getElementById('CompanyEmail');
        phoneField = document.getElementById('phoneNumber');
        companyField = document.getElementById('compnayName');

    } catch (error) {

    }
    try {
     
        nameField.addEventListener('input', function () {
          
            nameField.value = nameField.value.replace(/[^A-Za-z]/g, '');
        });

        
        phoneField.addEventListener('input', function () {
            phoneField.value = phoneField.value.replace(/\D/g, '').slice(0, 10);
        });

        inputs.forEach(input => {
            input.addEventListener('blur', function () {
                validateInput(input);
            });
        });
    } catch (error) {


    }

    function validateInput(input) {
        try {
            const value = input.value.trim();
            const parentDiv = input.closest('.text');

            if (!value) {
                parentDiv.classList.add('error-alert');
                const errblock = parentDiv.querySelector('.cmp-form-text ');
                const errorMsg = errblock.querySelector('span.error-msg');
                if (!errorMsg) {
                    var errMsg = document.createElement("span");
                    errMsg.classList.add("error-msg")
                    errblock.appendChild(errMsg);
                }

                errblock.querySelector('span.error-msg').innerText = "Enter the correct company name";
              
            } else {
                parentDiv.classList.remove('error-alert');
                const errblock = parentDiv.querySelector('.cmp-form-text');
                const errorMsg = errblock.querySelector('span.error-msg');
                if (errorMsg) {
                    errorMsg.parentNode.removeChild(errorMsg);
                }
              
            }

            const nameRegex = /^[A-Za-z\s]+$/;
            if (input === nameField && !nameRegex.test(value)) {
                const errblock = parentDiv.querySelector('.cmp-form-text ');
                errblock.querySelector('span.error-msg').innerText = "Enter the correct name";
                return false;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (input === emailField && !emailRegex.test(value)) {
                const errblock = parentDiv.querySelector('.cmp-form-text ');
                const errorMsg = errblock.querySelector('span.error-msg');
                if (!errorMsg) {
                    var errMsg = document.createElement("span");
                    errMsg.classList.add("error-msg")
                    errblock.appendChild(errMsg);
                }
                errblock.querySelector('span.error-msg').innerText = "Enter the correct email address";
                return false;
            }

            if (input === phoneField && value.length !== 10) {
                const errblock = parentDiv.querySelector('.cmp-form-text ');
                errblock.querySelector('span.error-msg').innerText = "Enter the correct phone number";
                return false;
            }

            if (input === companyField) {
                const errblock = parentDiv.querySelector('.cmp-form-text ');
                errblock.querySelector('span.error-msg').innerText = "Enter the correct company name";
                return false;
            }
        } catch (error) {

        }
    }



    try {
        subscribeButton.addEventListener('click', function () {
            let allValid = true;

            inputs.forEach(input => {
                if (!validateInput(input)) {
                    allValid = false;
                }
            });


            if (!allValid) {
                form.querySelectorAll('.cmp-form-text').forEach(box => {
                    const input = box.querySelector('.form-control');
                    if (!input?.value?.trim()) {
                        box.classList.add('error-alert');
                    }
                });
            } else {

                form.querySelectorAll('.cmp-form-text').forEach(box => {
                    box.classList.remove('error-alert');
                    const errorBlock = box.querySelector('.error-block');
                    errorBlock.removeAttribute('tabindex');
                });

            }
        });
    } catch (error) {

    }
});