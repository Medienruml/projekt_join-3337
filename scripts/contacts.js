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


function init(){
    renderContactList(contacts);
}

init();

function renderContactList(contacts){
    const contactListContainer = document.getElementById('listContainer');
    contactListContainer.innerHTML = "";
    let html = "";
    let letter = "";
    contacts
        .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()))
        .forEach(contact => {
            if (contact.name[0] !== letter) {
                letter = contact.name[0];
                html += getLetterBoxTemplate(letter);
            }
            html += getContactListTemplate(contact);
        });
    contactListContainer.innerHTML = html;
}


function openContactDetails(event){
    const contactId = event.target.closest('.user-info').dataset.id;
    const contactDetailsContainer = document.getElementById('contactDetailsContainer');
    const contact = contacts.find(c => c.id == contactId);
    contactDetailsContainer.innerHTML = getContactDetailsTemplate(contact);
}