let priority = "medium";
let selectedContacts = [];
let subtasks = [{
    "id": 11,
    "title": "Create contact form",
    "completed": false
},
{
    "id": 22,
    "title": "Create imprint page",
    "completed": false
}];

let task = {
    title: "",
    description: "",
    dueDate: "",
    priority: "",
    assignedTo: [],
    category: "",
    subtasks: []
}

const contacts = [
    {
        id: 1,
        name: "Sofia Müller",
        email: "sofia.mueller@example.com",
        color: "rgba(255, 122, 0, 1)"
    },
    {
        id: 2,
        name: "Maximilian Schmidt",
        email: "max.schmidt@example.com",
        color: "rgba(255, 94, 179, 1)"
    },
    {
        id: 3,
        name: "Emma Schneider",
        email: "emma.schneider@example.com",
        color: "rgba(110, 82, 255, 1)"
    },
    {
        id: 4,
        name: "Lukas Fischer",
        email: "lukas.fischer@example.com",
        color: "rgba(147, 39, 255, 1)"
    },
    {
        id: 5,
        name: "Hannah Weber",
        email: "hannah.weber@example.com",
        color: "rgba(0, 190, 232, 1)"
    },
    {
        id: 6,
        name: "Felix Wagner",
        email: "felix.wagner@example.com",
        color: "rgba(31, 215, 193, 1)"
    },
    {
        id: 7,
        name: "Lena Hoffmann",
        email: "lena.hoffmann@example.com",
        color: "rgba(255, 116, 94, 1)"
    },
    {
        id: 8,
        name: "Jonas Becker",
        email: "jonas.becker@example.com",
        color: "rgba(255, 163, 94, 1)"
    },
    {
        id: 9,
        name: "Mia Schäfer",
        email: "mia.schaefer@example.com",
        color: "rgba(252, 113, 255, 1)"
    },
    {
        id: 10,
        name: "Leon Hoffmann",
        email: "leon.hoffmann@example.com",
        color: "rgba(255, 199, 1, 1)"
    },
    {
        id: 11,
        name: "Laura Koch",
        email: "laura.koch@example.com",
        color: "rgba(0, 56, 255, 1)"
    },
    {
        id: 12,
        name: "Tim Neumann",
        email: "tim.neumann@example.com",
        color: "rgba(195, 255, 43, 1)"
    },
    {
        id: 13,
        name: "Marie Braun",
        email: "marie.braun@example.com",
        color: "rgba(255, 230, 43, 1)"
    },
    {
        id: 14,
        name: "David Krüger",
        email: "david.krueger@example.com",
        color: "rgba(255, 70, 70, 1)"
    },
    {
        id: 15,
        name: "Clara Lehmann",
        email: "clara.lehmann@example.com",
        color: "rgba(255, 187, 43, 1)"
    }
];


initAddTask();

function initAddTask() {
    renderContacts();
    renderSubtasks();
}


function getPriorityFromButton(event) {
    priority = event.target.value;
    console.log("Priority selected:", priority);
}


function toggleDropdownAssignedTo() {
    const dropdown = document.getElementById("dropdownInputAssignedTo");
    if (dropdown.classList.contains("open")) {
        dropdown.value = "Select contacts to assign";
        dropdown.readOnly = true;
    } else {
        dropdown.value = "";
        dropdown.readOnly = false;
    }
    dropdown.classList.toggle("open");
}


function toggleContactSelection(event) {
    const contactID = Number(event.target.value);
    const contact = contacts.find(contact => contact.id === contactID);

    if (event.target.checked) {
        selectedContacts.push(contact);
    } else {
        selectedContacts = selectedContacts.filter(assignedContact => assignedContact.id !== contactID);
    }

    renderAssignedContacts();

    document.getElementById("dropdownInputAssignedTo").focus();
}


function isContactSelected(contact) {
    return selectedContacts.some(
        selectedContact => selectedContact.id === contact.id
    );
}


function renderAssignedContacts() {
    const assignedToList = document.getElementById("assignedToList");
    assignedToList.innerHTML = "";

    let html = "";
    selectedContacts.forEach((contact, index) => {
        html += getInitialsTemplate(contact);
    });

    assignedToList.innerHTML = html;
}


document.addEventListener("click", function (event) {
    const dropdowns = document.querySelectorAll(".custom-dropdown");

    dropdowns.forEach(dropdown => {
        if (!dropdown.contains(event.target)) {
            const input = dropdown.querySelector("input.dropdown-toggle");

            if (input) {
                input.classList.remove("open");

                if (input.id === "dropdownInputAssignedTo") {
                    input.value = "Select contacts to assign";
                    input.readOnly = true;
                    renderContacts();
                }
            }
        }
    });

});


function filterContacts() {
    const input = document.getElementById("dropdownInputAssignedTo");
    const inputValue = input.value.toLowerCase();

    console.log("Filter:", input.value);
    let filteredContacts = contacts.filter(contact => contact.name.toLowerCase().includes(inputValue));

    renderContacts(filteredContacts);
}


function renderContacts(contactsToRender = contacts) {
    const dropdownContent = document.getElementById("dropdownContentAssignedTo");
    let html = "";

    if (contactsToRender.length === 0) {
        dropdownContent.innerHTML = getErrorMessageTemplate("No contacts found.");
        return;
    }
    dropdownContent.innerHTML = "";

    contactsToRender.forEach(contact => {
        html += getAssignedToDropdownContentTemplate(contact, isContactSelected(contact));
    });
    dropdownContent.innerHTML = html;
}


function toggleDropdownCategory() {
    const dropdown = document.getElementById("dropdownCategory");
    dropdown.classList.toggle("open");
}


function chooseCategory(event) {
    const dropdown = document.getElementById("dropdownCategory");
    const category = event.currentTarget.innerText;
    dropdown.value = category;
    dropdown.classList.remove("open");
}


function clearSubtaskInput() {
    const subtaskInput = document.getElementById("subtasksInput");
    subtaskInput.value = "";
    subtaskInput.focus();
}


function createSubtask() {
    const subtaskInput = document.getElementById("subtasksInput");
    const subtaskTitle = subtaskInput.value.trim();

    if (subtaskTitle) {
        const newSubtask = {
            id: Date.now(),
            title: subtaskTitle,
            completed: false
        };
        subtasks.push(newSubtask);
        subtaskInput.value = "";
        subtaskInput.focus();
    }

    console.log("Subtask added:", subtasks);
    renderSubtasks();
}


function renderSubtasks() {
    const subtaskList = document.getElementById("subtasksList");

    subtaskList.innerHTML = "";

    subtasks.forEach(subtask => {
        subtaskList.innerHTML += getSubtaskTemplate(subtask);

    });
}


function editSubtask(event) {
    const index = Number(event.currentTarget.dataset.index);
    const subtaskInput = document.getElementById(`subtask_${index}`);
    subtaskInput.removeAttribute("readonly");
    subtaskInput.focus();
}


function deleteSubtask(index) {
    subtasks.splice(index, 1);
    renderSubtasks();

    console.log("Subtask deleted. Remaining subtasks:", subtasks);
}


function checkSubtask(index) { }


function createTask() {
    task.title = document.getElementById("titleForTask").value.trim();
    task.description = document.getElementById("descriptionForTask").value.trim();
    task.dueDate = document.getElementById("dueDateForTask").value.trim();
    task.priority = priority;
    task.assignedTo = selectedContacts.map(contact => contact.name);
    task.category = document.getElementById("dropdownCategory").value.trim();
    task.subtasks = subtasks;

    console.log("Task created:", task);
}