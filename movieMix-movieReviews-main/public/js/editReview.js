document.querySelector('form').addEventListener('submit', validateForm);

const errorToast = new bootstrap.Toast(document.querySelector('#toast'));

function validateForm(event) {

  if (document.querySelector('#reviewText').value === '') {
    errorToast.show();
    event.preventDefault();
  }
}