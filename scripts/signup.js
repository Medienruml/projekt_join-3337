/**
 * Sign-up page (signup.html): validation without HTML5 validation.
 * Uses the ids of signup.html: login-name, login-email, login-password,
 * login-password-confirm, login-terms, login-button.
 */


/**
 * Checks that both password fields are filled and identical.
 * Passwords are not trimmed on purpose.
 * @returns {boolean} True if the passwords match.
 */
function doPasswordsMatch() {
  const password = document.getElementById('login-password').value;
  const repeated = document.getElementById('login-password-confirm').value;
  return password !== '' && password === repeated;
}


/**
 * Validates the whole form and shows all errors at once.
 * @returns {boolean} True if every field is valid.
 */
function validateSignUpForm() {
  const results = [
    checkField('login-name', getTrimmedValue('login-name') !== '', 'This field is required'),
    checkField('login-email', isEmailValid(getTrimmedValue('login-email')), 'Please enter a valid email address'),
    checkField('login-password', document.getElementById('login-password').value !== '', 'This field is required'),
    checkField('login-password-confirm', doPasswordsMatch(), 'Oops! Your passwords do not match'),
    checkField('login-terms', document.getElementById('login-terms').checked, 'Please accept the Privacy Policy')
  ];
  return results.every(Boolean);
}


/**
 * Builds the user object that will be saved.
 * @returns {{name: string, email: string, password: string}} The new user.
 */
function buildNewUser() {
  return {
    name: getTrimmedValue('login-name'),
    email: normalizeEmail(getTrimmedValue('login-email')),
    password: document.getElementById('login-password').value
  };
}


/**
 * Saves a new user.
 * TODO: connect this to the team's shared storage (all users share one board).
 * @param {{name: string, email: string, password: string}} user - The user.
 * @returns {Promise<void>}
 */
async function saveNewUser(user) {
  console.warn('saveNewUser is not connected yet', user.email);
}


/**
 * Handles the submit of the sign-up form.
 * @param {SubmitEvent} event - The submit event.
 */
async function onSignUpSubmit(event) {
  event.preventDefault();
  if (!validateSignUpForm()) return;
  setButtonLoading('login-button', true);
  try {
    await saveNewUser(buildNewUser());
    window.location.href = 'index.html?msg=signedUp';
  } catch (error) {
    setButtonLoading('login-button', false);
  }
}


/**
 * Connects the form events. Called when the page has loaded.
 */
function initSignUp() {
  const form = document.querySelector('main form');
  const passwordError = document.getElementById('errorMessage');
  if (passwordError) passwordError.classList.add('errorMessage');
  form.setAttribute('novalidate', '');
  form.addEventListener('submit', onSignUpSubmit);
  form.addEventListener('input', (event) => clearFieldError(event.target.id));
}


document.addEventListener('DOMContentLoaded', initSignUp);
