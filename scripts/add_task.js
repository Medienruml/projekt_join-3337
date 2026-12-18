/**
 * Add-task page (add_task.html): form logic, priority and subtasks.
 * Uses the ids of add_task.html: title-for-task, description-for-task,
 * due-date-for-task, assigned-to-for-task, category, subtasks,
 * urgentButton / mediumButton / lowButton, clearTaskButton, createTaskButton.
 * Needs the root script.js to be loaded first.
 */

let contacts = [];
let subtasks = [];
let selectedPriority = 'medium';


/**
 * Loads the contacts for the "Assigned To" select.
 * TODO: connect this to the team's shared storage.
 * @returns {Promise<void>}
 */
async function loadContacts() {
  contacts = [];
}


/**
 * Fills the "Assigned To" select with the loaded contacts.
 * Does nothing while no contacts are loaded (the placeholder options stay).
 */
function fillContactSelect() {
  if (contacts.length === 0) return;
  const select = document.getElementById('assigned-to-for-task');
  const options = contacts.map((contact) => {
    return `<option value="${escapeHtml(String(contact.id))}">${escapeHtml(contact.name)}</option>`;
  });
  select.innerHTML = '<option value="">Select contacts to assign</option>' + options.join('');
}


/**
 * Reads the column status from the url, e.g. add_task.html?status=inProgress.
 * @returns {string} The status; "todo" if none is given.
 */
function getStatusFromUrl() {
  const status = new URLSearchParams(window.location.search).get('status');
  return status || 'todo';
}


/**
 * Returns today's date as yyyy-mm-dd in local time.
 * @returns {string} The date string.
 */
function getTodayIso() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}


/**
 * Marks one priority button as active.
 * @param {string} priority - "urgent", "medium" or "low".
 */
function setPriority(priority) {
  selectedPriority = priority;
  document.querySelectorAll('.priority-button').forEach((button) => {
    button.classList.toggle('active', button.value === priority);
  });
}


/**
 * Click on a priority button. The buttons sit inside the form, so the click
 * must not submit it.
 * @param {MouseEvent} event - The click event.
 */
function onPriorityClick(event) {
  event.preventDefault();
  setPriority(event.currentTarget.value);
}


/**
 * Checks the date: required and not in the past.
 * @returns {boolean} True if the date is valid.
 */
function isDueDateValid() {
  const date = document.getElementById('due-date-for-task').value;
  return date !== '' && date >= getTodayIso();
}


/**
 * Validates title, due date and category. Shows all errors at once.
 * @returns {boolean} True if the task can be saved.
 */
function validateTaskForm() {
  const results = [
    checkField('title-for-task', getTrimmedValue('title-for-task') !== '', 'This field is required'),
    checkField('due-date-for-task', isDueDateValid(), 'Please choose a date (today or later)'),
    checkField('category', document.getElementById('category').value !== '', 'This field is required')
  ];
  return results.every(Boolean);
}


/**
 * Returns the visible text of the selected category (e.g. "User Story").
 * @returns {string} The category name.
 */
function getCategoryName() {
  const select = document.getElementById('category');
  return select.options[select.selectedIndex].text;
}


/**
 * Builds the task object from the form.
 * @returns {object} The task.
 */
function buildTask() {
  const assigned = document.getElementById('assigned-to-for-task').value;
  return {
    id: Date.now(),
    title: getTrimmedValue('title-for-task'),
    description: getTrimmedValue('description-for-task'),
    dueDate: document.getElementById('due-date-for-task').value,
    priority: selectedPriority,
    category: getCategoryName(),
    assignedTo: assigned === '' ? [] : [assigned],
    subtasks: subtasks.map((title) => ({ title, done: false })),
    status: getStatusFromUrl()
  };
}


/**
 * Saves a task.
 * TODO: connect this to the team's shared storage.
 * @param {object} task - The task to save.
 * @returns {Promise<void>}
 */
async function saveTask(task) {
  console.warn('saveTask is not connected yet', task.title);
}


/**
 * Handles the submit of the task form.
 * @param {SubmitEvent} event - The submit event.
 */
async function onAddTaskSubmit(event) {
  event.preventDefault();
  if (!validateTaskForm()) return;
  setButtonLoading('createTaskButton', true);
  try {
    await saveTask(buildTask());
    window.location.href = 'board.html?msg=taskAdded';
  } catch (error) {
    setButtonLoading('createTaskButton', false);
  }
}


/**
 * Clear button: besides the form fields it resets subtasks, errors and
 * the priority (back to "medium").
 */
function clearTaskForm() {
  subtasks = [];
  setPriority('medium');
  renderSubtasks();
  document.querySelectorAll('.input.error').forEach((input) => clearFieldError(input.id));
}


/**
 * Adds the text of the subtask input to the list and empties the input.
 */
function addSubtask() {
  const title = getTrimmedValue('subtasks');
  if (title === '') return;
  subtasks.push(title);
  document.getElementById('subtasks').value = '';
  renderSubtasks();
}


/**
 * Enter in the subtask field adds a subtask and must NOT submit the form.
 * @param {KeyboardEvent} event - The keydown event.
 */
function onSubtaskKeydown(event) {
  if (event.key !== 'Enter') return;
  event.preventDefault();
  addSubtask();
}


/**
 * Creates the html of one subtask row.
 * @param {string} title - The subtask title.
 * @param {number} index - The position in the list.
 * @returns {string} The html.
 */
function getSubtaskHtml(title, index) {
  return `<li class="subtask-item">
    <span>${escapeHtml(title)}</span>
    <button type="button" data-edit="${index}">Edit</button>
    <button type="button" data-delete="${index}">Delete</button>
  </li>`;
}


/**
 * Draws the subtask list.
 */
function renderSubtasks() {
  const html = subtasks.map((title, index) => getSubtaskHtml(title, index));
  document.getElementById('subtask-list').innerHTML = html.join('');
}


/**
 * Puts a subtask back into the input so it can be changed.
 * @param {number} index - The position in the list.
 */
function editSubtask(index) {
  document.getElementById('subtasks').value = subtasks[index];
  subtasks.splice(index, 1);
  renderSubtasks();
  document.getElementById('subtasks').focus();
}


/**
 * Removes a subtask.
 * @param {number} index - The position in the list.
 */
function deleteSubtask(index) {
  subtasks.splice(index, 1);
  renderSubtasks();
}


/**
 * Handles clicks on the edit and delete buttons of the subtask list.
 * @param {MouseEvent} event - The click event.
 */
function onSubtaskListClick(event) {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.edit !== undefined) editSubtask(Number(button.dataset.edit));
  if (button.dataset.delete !== undefined) deleteSubtask(Number(button.dataset.delete));
}


/**
 * Creates the empty list below the subtask input and connects its clicks.
 */
function createSubtaskList() {
  const list = document.createElement('ul');
  list.id = 'subtask-list';
  list.addEventListener('click', onSubtaskListClick);
  document.getElementById('subtasks').insertAdjacentElement('afterend', list);
}


/**
 * Connects the buttons of the form.
 * @param {HTMLFormElement} form - The add-task form.
 */
function connectFormButtons(form) {
  form.addEventListener('submit', onAddTaskSubmit);
  form.addEventListener('reset', clearTaskForm);
  form.addEventListener('input', (event) => clearFieldError(event.target.id));
  document.querySelectorAll('.priority-button').forEach((button) => {
    button.addEventListener('click', onPriorityClick);
  });
}


/**
 * Connects all events. Called when the page has loaded.
 */
async function initAddTask() {
  const form = document.querySelector('form[name="add-task"]');
  form.setAttribute('novalidate', '');
  document.getElementById('due-date-for-task').min = getTodayIso();
  connectFormButtons(form);
  document.getElementById('subtasks').addEventListener('keydown', onSubtaskKeydown);
  createSubtaskList();
  setPriority('medium');
  await loadContacts();
  fillContactSelect();
}


document.addEventListener('DOMContentLoaded', initAddTask);
