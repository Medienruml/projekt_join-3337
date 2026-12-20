let selectedContacts = [];
let subtasks = [];



const contacts = [
    {
        name: "Sofia Müller",
        email: "sofia.mueller@example.com",
        assignedTo: false
    },
    {
        name: "Maximilian Schmidt",
        email: "max.schmidt@example.com",
        assignedTo: false
    },
    {
        name: "Emma Schneider",
        email: "emma.schneider@example.com",
        assignedTo: false
    },
    {
        name: "Lukas Fischer",
        email: "lukas.fischer@example.com",
        assignedTo: false
    },
    {
        name: "Hannah Weber",
        email: "hannah.weber@example.com",
        assignedTo: false
    },
    {
        name: "Felix Wagner",
        email: "felix.wagner@example.com",
        assignedTo: false
    },
    {
        name: "Lena Hoffmann",
        email: "lena.hoffmann@example.com",
        assignedTo: false
    },
    {
        name: "Jonas Becker",
        email: "jonas.becker@example.com",
        assignedTo: false
    }
];

const colors = [
    "rgba(255, 122, 0, 1)",
    "rgba(255, 94, 179, 1)",
    "rgba(110, 82, 255, 1)",
    "rgba(147, 39, 255, 1)",
    "rgba(0, 190, 232, 1)",
    "rgba(31, 215, 193, 1)",
    "rgba(255, 116, 94, 1)",
    "rgba(255, 163, 94, 1)",
    "rgba(252, 113, 255, 1)",
    "rgba(255, 199, 1, 1)",
    "rgba(0, 56, 255, 1)",
    "rgba(195, 255, 43, 1)",
    "rgba(255, 230, 43, 1)",
    "rgba(255, 70, 70, 1)",
    "rgba(255, 187, 43, 1)"
];

function initAddTask() {
    renderContacts();
    renderSubtasks();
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
                }
            }
        }
    });

});

function renderContacts() {
    const dropdownContent = document.getElementById("dropdownContentAssignedTo");
    let html = "";
    dropdownContent.innerHTML = "";
    
    contacts.forEach((contact, index) => {
        html += getAssignedToDropdownContentTemplate(contact, index);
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
    const subtaskText = subtaskInput.value.trim();

    if (subtaskText) {
        subtasks.push(subtaskText);
        subtaskInput.value = "";
        subtaskInput.focus();
    }

    renderSubtasks();

    console.log("Subtasks:", subtasks);
}

function renderSubtasks() {
    const subtaskList = document.getElementById("subtasksList");

    
}

initAddTask();