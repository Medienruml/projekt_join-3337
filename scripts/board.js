/**
 * Board page (board.html): shows the tasks in four columns and filters them
 * with the search field.
 * Uses the ids of board.html: board-search, list-todo, list-inProgress,
 * list-awaitFeedback, list-done.
 * Needs the root script.js (escapeHtml) to be loaded first.
 */

const BOARD_STATUSES = ['todo', 'inProgress', 'awaitFeedback', 'done'];
const PRIORITIES = ['urgent', 'medium', 'low'];
const EMPTY_TEXTS = {
  todo: 'No tasks To do',
  inProgress: 'No tasks In progress',
  awaitFeedback: 'No tasks Await feedback',
  done: 'No tasks Done'
};

let tasks = [];


/**
 * Returns three example tasks. Only used for testing the layout with board.html?demo=1.
 * TODO: delete this function when the shared storage is connected.
 * @returns {object[]} The example tasks.
 */
function getDemoTasks() {
  return [
    { id: 1, title: 'Kochwelt Page & Recipe Recommender', description: 'Build start page with recipe recommendation.', dueDate: '2027-01-10', priority: 'medium', category: 'User Story', assignedTo: [], subtasks: [{ title: 'Implement Recipe Recommendation', done: true }, { title: 'Start Page Layout', done: false }], status: 'inProgress' },
    { id: 2, title: 'CSS Architecture Planning', description: 'Define CSS naming conventions and structure.', dueDate: '2027-01-15', priority: 'urgent', category: 'Technical Task', assignedTo: [], subtasks: [], status: 'todo' },
    { id: 3, title: 'Daily Kochwelt Recipe', description: 'Implement daily recipe and portion calculator.', dueDate: '2027-01-20', priority: 'low', category: 'User Story', assignedTo: [], subtasks: [{ title: 'Portion calculator', done: true }], status: 'done' }
  ];
}


/**
 * Loads the tasks from the storage.
 * TODO: connect this to the team's shared storage.
 * @returns {Promise<void>}
 */
async function loadTasks() {
  const isDemo = new URLSearchParams(window.location.search).has('demo');
  tasks = isDemo ? getDemoTasks() : [];
}


/**
 * Returns the css class of a category badge.
 * @param {string} category - "User Story" or "Technical Task".
 * @returns {string} The css class.
 */
function getCategoryClass(category) {
  return category === 'Technical Task' ? 'technical-task' : 'user-story';
}


/**
 * Creates the progress bar html of a task. Tasks without subtasks have none.
 * @param {object} task - The task.
 * @returns {string} The html (empty string if there are no subtasks).
 */
function getProgressHtml(task) {
  const total = task.subtasks.length;
  if (total === 0) return '';
  const done = task.subtasks.filter((subtask) => subtask.done).length;
  const percent = Math.round((done / total) * 100);
  return `<div class="task-progress">
    <div class="task-progress-bar"><div class="task-progress-fill" style="width: ${percent}%"></div></div>
    <span>${done}/${total} Subtasks</span>
  </div>`;
}


/**
 * Creates the html of one task card. All user input is escaped.
 * @param {object} task - The task.
 * @returns {string} The html.
 */
function getTaskCardHtml(task) {
  const priority = PRIORITIES.includes(task.priority) ? task.priority : 'medium';
  return `<article class="task-card" data-task-id="${escapeHtml(String(task.id))}">
    <span class="task-category ${getCategoryClass(task.category)}">${escapeHtml(task.category)}</span>
    <h4 class="task-title">${escapeHtml(task.title)}</h4>
    <p class="task-description">${escapeHtml(task.description)}</p>
    ${getProgressHtml(task)}
    <div class="task-footer">
      <span class="task-due">${escapeHtml(task.dueDate)}</span>
      <img src="assets/icons/${priority}.svg" alt="${priority} priority">
    </div>
  </article>`;
}


/**
 * Checks if a task matches the search text (title or description).
 * @param {object} task - The task.
 * @param {string} search - The lower-case search text.
 * @returns {boolean} True if the task should be shown.
 */
function matchesSearch(task, search) {
  if (search === '') return true;
  return task.title.toLowerCase().includes(search) || task.description.toLowerCase().includes(search);
}


/**
 * Draws one column: its cards, or the empty text if there are none.
 * @param {string} status - The column status.
 * @param {string} search - The lower-case search text.
 */
function renderColumn(status, search) {
  const list = document.getElementById(`list-${status}`);
  const shown = tasks.filter((task) => task.status === status && matchesSearch(task, search));
  list.innerHTML = shown.length === 0
    ? `<p class="empty-column">${EMPTY_TEXTS[status]}</p>`
    : shown.map(getTaskCardHtml).join('');
}


/**
 * Draws all four columns, filtered by the search field.
 */
function renderBoard() {
  const search = document.getElementById('board-search').value.trim().toLowerCase();
  BOARD_STATUSES.forEach((status) => renderColumn(status, search));
}


/**
 * Connects all events. Called when the page has loaded.
 */
async function initBoard() {
  await loadTasks();
  renderBoard();
  document.getElementById('board-search').addEventListener('input', renderBoard);
}


document.addEventListener('DOMContentLoaded', initBoard);
