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


function getSubtaskTemplate(subtask) {
    return `
        <li>
            <div class="subtask-input-container">
                <input class="subtask-list-input" id="${"subtask_" + (subtask.id)}" type="text" value="${subtask.title}" readonly>
                <div class="subtask-buttons-container">
                    <button onclick="editSubtask(event)" class="edit-button" type="button" data-index="${subtask.id}"><img src="./assets/icons/edit.svg"
                            alt="cross to edit subtask"></button>
                    <span class="vertical-line"></span>
                    <button onclick="deleteSubtask(${subtask.id})" class="delete-button" type="button" data-index="${subtask.id}"><img src="./assets/icons/delete.svg"
                            alt="cross to delete subtask"></button>
                    <span class="vertical-line"></span>
                    <button onclick="checkSubtask(${subtask.id})" class="check-button" type="button" data-index="${subtask.id}"><img src="./assets/icons/check.svg"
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

function getContactListTemplate(contact){
    return`
        <div class="user-info" data-id="${contact.id}" onclick="openContactDetails(event)">
            <div class="initials" style="background-color: ${contact.color};">${getInitials(contact.name)}</div>
            <div class="name-and-email">
                <h4>${contact.name}</h4>
                <p class="email-link" href="mailto:${contact.email}">${contact.email}</p>
            </div>
        </div>`;
}

function getLetterBoxTemplate(letter){
    return`
         <div class="letter-div">${letter}</div>
    `;
}

function getContactDetailsTemplate(contact){
    return`
        <div class="contact-details">
            <div class="initials" style="background-color: ${contact.color};">${getInitials(contact.name)}</div>
            <h4>${contact.name}</h4>
            <p class="email-link" href="mailto:${contact.email}">${contact.email}</p>
        </div>`;
}