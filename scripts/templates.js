function getAssignedToDropdownContentTemplate(contact, index) {
    return `
        <label class="contact-option" onclick="toggleContactSelection(event)">
            <div>
                <span class="initials" style="background-color: ${colors[index]};">${getInitials(contact.name)}</span>
                <span class="name">${contact.name}</span>
            </div>
            <input type="checkbox" name="contact" value="${contact.id}">
        </label>
    `;
}

function getInitialsTempalte(contact, index) {
    return `
        <div class="initials" style="background-color: ${colors[index]};">${getInitials(contact.name)}</div>
    `;
}