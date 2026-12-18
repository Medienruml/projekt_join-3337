let selectedContacts = [];


function toggleDropdownAssignedTo() {
    const dropdown = document.getElementById("dropdownAssignedTo");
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

                if (input.id === "dropdownAssignedTo") {
                    input.value = "Select contacts to assign";
                    input.readOnly = true;
                }
            }
        }
    });

});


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