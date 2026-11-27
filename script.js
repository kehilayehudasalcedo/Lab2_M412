document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registrationForm');
  const usernameInput = document.getElementById('username');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const usernameError = document.getElementById('usernameError');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError'); 
  const confirmPasswordError = document.getElementById('confirmPasswordError');
  const successMessage = document.getElementById('successMessage');
  const savedUsername = localStorage.getItem('registeredUsername');
  
  if (savedUsername) {
    usernameInput.value = savedUsername;
  }

  function validateUsername() {
    if (usernameInput.validity.valueMissing) {
      usernameError.textContent = 'Username is required.';
      usernameInput.classList.add('invalid-input');
      usernameInput.classList.remove('valid-input');
      return false;
    } else if (usernameInput.validity.tooShort) {
      usernameError.textContent = 'Username must be at least 3 characters long.';
      usernameInput.classList.add('invalid-input');
      usernameInput.classList.remove('valid-input');
      return false;
    } else {
      usernameError.textContent = '';
      usernameInput.classList.remove('invalid-input');
      usernameInput.classList.add('valid-input');
      return true;
    }
  }
  function validateEmail() {
    
    if (emailInput.validity.valueMissing) {
      emailError.textContent = 'Email is required.';
      emailInput.classList.add('invalid-input');
      emailInput.classList.remove('valid-input');
      return false;
    
    } else if (emailInput.validity.typeMismatch) {
      emailError.textContent = 'Please enter a valid email address.';
      emailInput.classList.add('invalid-input');
      emailInput.classList.remove('valid-input');
      return false;
    } else {
      
      emailError.textContent = '';
      emailInput.classList.remove('invalid-input');
      emailInput.classList.add('valid-input');
      return true;
    }
  }
  function validatePassword() {
    
    if (passwordInput.validity.valueMissing) {
      passwordError.textContent = 'Password is required.';
      passwordInput.classList.add('invalid-input');
      passwordInput.classList.remove('valid-input');
      return false;
    
    } else if (passwordInput.validity.tooShort || passwordInput.validity.patternMismatch) {
      passwordError.textContent = 'Password must be at least 8 characters with uppercase, lowercase, and a number.';
      passwordInput.classList.add('invalid-input');
      passwordInput.classList.remove('valid-input');
      return false;
    } else {
      
      passwordError.textContent = '';
      passwordInput.classList.remove('invalid-input');
      passwordInput.classList.add('valid-input');
      return true;
    }
  }
  function validateConfirmPassword() {
    
    if (confirmPasswordInput.validity.valueMissing) {
      confirmPasswordError.textContent = 'Please confirm your password.';
      confirmPasswordInput.classList.add('invalid-input');
      confirmPasswordInput.classList.remove('valid-input');
      return false;
    
    } else if (confirmPasswordInput.value !== passwordInput.value) {
      confirmPasswordError.textContent = 'Passwords do not match.';
      confirmPasswordInput.classList.add('invalid-input');
      confirmPasswordInput.classList.remove('valid-input');
      return false;
    } else {
      
      confirmPasswordError.textContent = '';
      confirmPasswordInput.classList.remove('invalid-input');
      confirmPasswordInput.classList.add('valid-input');
      return true;
    }
  }

  usernameInput.addEventListener('input', validateUsername);
  emailInput.addEventListener('input', validateEmail);
  passwordInput.addEventListener('input', () => {
    validatePassword();
    if (confirmPasswordInput.value !== '') {
      validateConfirmPassword();
    }
  });
  confirmPasswordInput.addEventListener('input', validateConfirmPassword);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const isUsernameValid = validateUsername();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();
    
    if (isUsernameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
      
      localStorage.setItem('registeredUsername', usernameInput.value);
      
      successMessage.textContent = 'Registration successful! Username saved.';
      
      form.reset();
      
      usernameInput.value = localStorage.getItem('registeredUsername');
      
      document.querySelectorAll('input').forEach(input => input.classList.remove('valid-input'));
    } else {
      
      successMessage.textContent = '';
      
      if (!isUsernameValid) {
        usernameInput.focus();
      } else if (!isEmailValid) {
        emailInput.focus();
      } else if (!isPasswordValid) {
        passwordInput.focus();
      } else if (!isConfirmPasswordValid) {
        confirmPasswordInput.focus();
      }
    }
  });
});