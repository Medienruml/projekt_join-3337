function getAssignedToDropdownContentTemplate(contact, isSelected) {
    return `
        <label class="contact-option" data-id="${contact.id}">
            <div>
                <span class="initials" style="background-color: ${contact.color};">${getInitials(contact.name)}</span>
                <span class="name">${contact.name}</span>
            </div>
            <input onchange="toggleContactSelection(event)"  type="checkbox" name="contact" value="${contact.id}" ${isSelected ? 'checked' : ''}>
        </label>
    `;
}


function getInitialsTemplate(contact) {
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
                    <button onclick="editSubtask(${index})" class="edit-button" type="button" data-index="${index}"><img src="./assets/icons/edit.svg"
                            alt="cross to edit subtask"></button>
                    <span class="vertical-line"></span>
                    <button onclick="deleteSubtask(${index})" class="delete-button" type="button" data-index="${index}"><img src="./assets/icons/delete.svg"
                            alt="cross to delete subtask"></button>
                    <span class="vertical-line"></span>
                    <button onclick="checkSubtask(${index})" class="check-button" type="button" data-index="${index}"><img src="./assets/icons/check.svg"
                            alt="check to check subtask"></button>
                </div>
            </div>
        </li>
    `;
}


function getErrorMessageTemplate(message) {
    return `
        <p class="errorMessage error">${message}</p>
    `;
}