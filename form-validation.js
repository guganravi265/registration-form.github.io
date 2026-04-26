(() => {
  'use strict';

  const forms = document.querySelectorAll('.needs-validation');
  const successAlert = document.getElementById('successAlert');

  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      event.stopPropagation();

      const password = document.getElementById('password');
      const confirmPassword = document.getElementById('confirmPassword');

      if (confirmPassword.value && password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity('Passwords do not match');
        confirmPassword.classList.add('is-invalid');
      } else {
        confirmPassword.setCustomValidity('');
      }

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        successAlert.classList.add('d-none');
        return;
      }

      form.classList.add('was-validated');
      successAlert.classList.remove('d-none');
      successAlert.textContent = 'Registration successful';
      form.reset();
      form.classList.remove('was-validated');
      password.setCustomValidity('');
      confirmPassword.setCustomValidity('');
      confirmPassword.classList.remove('is-invalid');
    }, false);
  });
})();