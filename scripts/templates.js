function getAssignedToDropdownContentTemplate(contact, index) {
    return `
        <label onclick="toggleContactSelection(event)" class="contact-option" data-id="${contact.id}">
            <div>
                <span class="initials" style="background-color: ${colors[index]};">${getInitials(contact.name)}</span>
                <span class="name">${contact.name}</span>
            </div>
            <input type="checkbox" name="contact" value="${contact.id}">
        </label>
    `;
}

function getInitialsTempalte(contact) {
    return `
        <li class="initials" style="background-color: ${contact.color};">${getInitials(contact.name)}</li>
    `;
}

function getSubtaskTemplate(subtask, index) {
    return `
        <li>
            <div class="subtask-input-container">
                <input class="subtask-list-input" id="${"subtask_" + (index)}" type="text" value="${subtask}">
                <div class="subtask-buttons-container">
                    <button class="edit-button" type="button"><img src="./assets/icons/edit.svg"
                            alt="cross to edit subtask"></button>
                    <span class="vertical-line"></span>
                    <button class="delete-button" type="button"><img src="./assets/icons/delete.svg"
                            alt="cross to delete subtask"></button>
                    <span class="vertical-line"></span>
                    <button class="check-button" type="button"><img src="./assets/icons/check.svg"
                            alt="check to check subtask"></button>
                </div>
            </div>
        </li>
    `
}