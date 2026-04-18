if (document.querySelector('[type=file]')) {
  document.querySelector('[type=file]').addEventListener('change', function (e) {
    fileValidation()
  })
}

var inpWrapper = document.querySelector('.upload-file-btn-container .cmp-input-wrapper');
var uploadFileBtn=document.querySelector('.upload-file-btn-container');
var errorText=document.querySelector('.upload-file-btn-container .error-message .error-txt');
var closeButton=document.querySelector('.upload-file-btn-container .error-message .close-button')
function fileValidation() {
  var fileInput = document.querySelector('[type=file]');
  var filePath = fileInput.value;
  var fileSize;
  if (fileInput.files.length > 0) {
    fileSize = fileInput.files[0].size
  }

  // pdf, doc, docx, odt
  var allowedExtensions = /(\.pdf)$/i;
  var newFile = filePath.split('\\')
  var fileName = newFile[newFile.length - 1]

    if (!allowedExtensions.exec(filePath) || fileName.split('.').length > 2 || fileSize > 5242880) {
        document.querySelector('.error-message').style.display='flex';
        errorText.style.display="block";
        closeButton.style.display="block";
        errorText.textContent = 'The selected ' + fileName + ' cannot be uploaded. Only PDF files are allowed with size less than 5MB.'
        fileInput.value = '';
        uploadFileBtn.style.width="100%";
        document.querySelector('.cmp-input-wrapper .error-txt').style.color = '#ed1c24';

        if(closeButton){
          closeButton.addEventListener('click', function (e) {
              e.preventDefault()
              fileInput.value = ''
              document.querySelector('.error-message').style.display='none';
              errorText.style.display = 'none'
              uploadFileBtn.style.width="197px";
            })
        }
        return false;
     
    } else {
      document.querySelector('.cmp-input-wrapper .error-txt').textContent = fileName;
      document.querySelector('.cmp-input-wrapper .error-txt').style.color = '#000';
      document.querySelector('.error-message').style.display = 'none';
      errorText.style.display = "none";
      closeButton.style.display = "none";
      uploadFileBtn.style.width="197px";
      alert("Resume attached successfully")
    }
}