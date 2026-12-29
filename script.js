/**
 * Shared helpers for every page of Join (root script.js).
 * Error handling uses the team's CSS: <p class="errorMessage"> + class "error".
 */

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;


/**
 * Returns the trimmed value of an input element.
 * @param {string} id - The id of the input element.
 * @returns {string} The value without leading or trailing spaces.
 */
function getTrimmedValue(id) {
  return document.getElementById(id).value.trim();
}


/**
 * Checks an email address (spaces at the start and end are ignored).
 * @param {string} email - The email address to check.
 * @returns {boolean} True if the address is valid.
 */
function isEmailValid(email) {
  return EMAIL_PATTERN.test(email.trim());
}


/**
 * Prepares an email address for saving.
 * @param {string} email - The raw email address.
 * @returns {string} The trimmed, lower-case address.
 */
function normalizeEmail(email) {
  return email.trim().toLowerCase();
}


/**
 * Escapes text so it can be placed safely inside HTML.
 * @param {string} text - The user input.
 * @returns {string} The escaped text.
 */
function escapeHtml(text) {
  const box = document.createElement('div');
  box.textContent = text;
  return box.innerHTML;
}


/**
 * Disables a button while something is loading or saving.
 * @param {string} buttonId - The id of the button.
 * @param {boolean} isLoading - True to disable the button.
 */
function setButtonLoading(buttonId, isLoading) {
  document.getElementById(buttonId).disabled = isLoading;
}


/**
 * Finds the error message that follows an input (checkboxes: follows their wrapper).
 * @param {HTMLElement} input - The input element.
 * @returns {HTMLElement|null} The <p class="errorMessage"> or null.
 */
function findErrorBox(input) {
  const anchor = input.type === 'checkbox' ? input.parentElement : input;
  const next = anchor.nextElementSibling;
  return next && next.classList.contains('errorMessage') ? next : null;
}


/**
 * Creates an error message after an input that has none yet.
 * @param {HTMLElement} input - The input element.
 * @returns {HTMLElement} The new <p class="errorMessage">.
 */
function createErrorBox(input) {
  const anchor = input.type === 'checkbox' ? input.parentElement : input;
  const box = document.createElement('p');
  box.className = 'errorMessage';
  box.dataset.created = 'true';
  anchor.insertAdjacentElement('afterend', box);
  return box;
}


/**
 * Shows an error: red border on the input and the message below it.
 * @param {string} inputId - The id of the input.
 * @param {string} message - The text to show.
 */
function showFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  const box = findErrorBox(input) || createErrorBox(input);
  input.classList.add('error');
  box.textContent = message;
  box.classList.add('error');
}


/**
 * Hides the error of an input. Messages created by script.js are removed.
 * @param {string} inputId - The id of the input (ids that do not exist are ignored).
 */
function clearFieldError(inputId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  input.classList.remove('error');
  const box = findErrorBox(input);
  if (!box) return;
  box.classList.remove('error');
  if (box.dataset.created) box.remove();
}


/**
 * Shows or clears the error of a field depending on a condition.
 * @param {string} inputId - The id of the input.
 * @param {boolean} isOk - True if the field is valid.
 * @param {string} message - The error text if it is not valid.
 * @returns {boolean} The value of isOk, so results can be combined.
 */
function checkField(inputId, isOk, message) {
  if (isOk) clearFieldError(inputId);
  else showFieldError(inputId, message);
  return isOk;
}

/**
 * Gets the initials of a name.
 * @param {string} name - The name to get initials for.
 * @returns {string} The initials of the name.
 */
function getInitials(name) {
    const nameParts = name.split(" ");
    const initials = nameParts.map(part => part.charAt(0).toUpperCase()).join("");
    return initials;
}


function toggleSubmenu() {
  const profileButton = document.getElementById("profileButton");
  const submenu = document.getElementById("submenu");

  profileButton.classList.toggle("open");
}


document.addEventListener("click", (event) => {
  const profileButton = document.getElementById("profileButton");
  const submenu = document.getElementById("submenu");

  if (!profileButton.contains(event.target) && !submenu.contains(event.target)) {
    profileButton.classList.remove("open");
  }
})