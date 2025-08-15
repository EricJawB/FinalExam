let eventData = JSON.parse(localStorage.getItem("usiuEventData")) || [
    { title: "Cultural Day", date: "2025-09-10", venue: "Main Hall", slots: 5 },
    { title: "Tech Talk", date: "2025-09-15", venue: "Auditorium", slots: 3 },
    { title: "Sports Fest", date: "2025-09-20", venue: "Sports Ground", slots: 4 },
    { title: "Career Fair", date: "2025-09-25", venue: "Conference Room", slots: 2 },
    { title: "Music Night", date: "2025-09-30", venue: "Student Center", slots: 1 }
];

const eventsBody = document.getElementById("eventsBody");
const eventDropdown = document.getElementById("chosenEvent");
const feedbackMsg = document.getElementById("feedbackMsg");

function displayEvents() {
    eventsBody.innerHTML = "";
    eventDropdown.innerHTML = "";
    eventData.forEach((evt, idx) => {
        let slotClass = evt.slots === 0 ? "slot-none" : evt.slots <= 3 ? "slot-medium" : "slot-high";

        let tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${evt.title}</td>
            <td>${evt.date}</td>
            <td>${evt.venue}</td>
            <td class="${slotClass}">${evt.slots}</td>
            <td>
                <button ${evt.slots === 0 ? "disabled" : ""} onclick="quickBook(${idx})">
                    ${evt.slots === 0 ? "Full" : "Book"}
                </button>
            </td>
        `;
        eventsBody.appendChild(tr);

        if (evt.slots > 0) {
            let opt = document.createElement("option");
            opt.value = evt.title;
            opt.textContent = evt.title;
            eventDropdown.appendChild(opt);
        }
    });
    localStorage.setItem("usiuEventData", JSON.stringify(eventData));
}

function quickBook(index) {
    if (eventData[index].slots > 0) {
        eventData[index].slots--;
        showToast(`Successfully booked ${eventData[index].title}`);
        displayEvents();
    }
}

document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("fullName").value.trim();
    const id = document.getElementById("studentCode").value.trim();
    const selected = document.getElementById("chosenEvent").value;

    if (!name || !id || !selected) {
        feedbackMsg.textContent = "Please complete all fields.";
        feedbackMsg.style.color = "red";
        return;
    }

    let eventIndex = eventData.findIndex(ev => ev.title === selected);
    if (eventIndex >= 0 && eventData[eventIndex].slots > 0) {
        eventData[eventIndex].slots--;
        feedbackMsg.innerHTML = `<strong>Success!</strong> ${name} (ID: ${id}) booked for ${selected}.`;
        feedbackMsg.style.color = "green";
        localStorage.setItem("usiuEventData", JSON.stringify(eventData));
        displayEvents();
    } else {
        feedbackMsg.textContent = "Event is fully booked.";
        feedbackMsg.style.color = "red";
    }
});

function showToast(message) {
    let toast = document.createElement("div");
    toast.textContent = message;
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.background = "#004aad";
    toast.style.color = "#ffdd00";
    toast.style.padding = "10px 15px";
    toast.style.borderRadius = "4px";
    toast.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

displayEvents();
