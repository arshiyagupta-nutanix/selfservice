const API_URL = "http://localhost:3000";

// Fetch and display all contacts
async function loadContacts() {
    const contactList = document.getElementById("contactList");

    try {
        const response = await fetch(`${API_URL}/contacts`);
        const data = await response.json();

        contactList.innerHTML = "";

        if (data.contacts.length === 0) {
            contactList.textContent = "No contacts added yet.";
            return;
        }

        data.contacts.forEach(contact => {
            const div = document.createElement("div");
            div.className = "contact";

            const details = document.createElement("span");
            details.textContent = `${contact.name} - ${contact.phone}`;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", () => {
                deleteContact(contact._id);
            });

            div.appendChild(details);
            div.appendChild(deleteButton);

            contactList.appendChild(div);
        });

    } catch (error) {
        contactList.textContent = "Unable to load contacts.";
        console.error(error);
    }
}

// Add a new contact
document.getElementById("contactForm").addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;

    try {
        const response = await fetch(`${API_URL}/contacts`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, phone })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Unable to add contact");
            return;
        }

        document.getElementById("contactForm").reset();

        loadContacts();

    } catch (error) {
        alert("Could not connect to the API.");
        console.error(error);
    }
});

// Delete a contact
async function deleteContact(id) {
    try {
        const response = await fetch(`${API_URL}/contacts/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Unable to delete contact");
            return;
        }

        loadContacts();

    } catch (error) {
        alert("Could not connect to the API.");
        console.error(error);
    }
}

// Load contacts when the page opens
loadContacts();