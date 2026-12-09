const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Degraded",
        update: "Payment confirmations may take longer than usual."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];

const tableBody = document.getElementById("serviceTableBody");
const filter = document.getElementById("statusFilter");

function getBadgeClass(status) {
    return status.toLowerCase();
}

function renderServices(selectedStatus = "All") {
    let filtered = services;

    if (selectedStatus !== "All") {
        filtered = services.filter(
            service => service.status === selectedStatus
        );
    }

    tableBody.innerHTML = filtered
        .map(service => `
            <tr>
                <td>${service.name}</td>
                <td>
                    <span class="badge ${getBadgeClass(service.status)}">
                        ${service.status}
                    </span>
                </td>
                <td>${service.update}</td>
            </tr>
        `)
        .join("");
}

filter.addEventListener("change", (e) => {
    renderServices(e.target.value);
});

renderServices();

const form = document.getElementById("incidentForm");
const serviceSelect = document.getElementById("serviceSelect");
const summary = document.getElementById("incidentSummary");

const serviceError = document.getElementById("serviceError");
const summaryError = document.getElementById("summaryError");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

    serviceError.textContent = "";
    summaryError.textContent = "";
    formMessage.textContent = "";
    formMessage.className = "form-message";

    if (serviceSelect.value === "") {
        serviceError.textContent = "Please select a service.";
        isValid = false;
    }

    const text = summary.value.trim();

    if (text.length === 0) {
        summaryError.textContent =
            "Incident summary is required.";
        isValid = false;
    } else if (text.length < 10 || text.length > 120) {
        summaryError.textContent =
            "Incident summary must be between 10 and 120 characters.";
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    formMessage.textContent =
        `Demo report accepted for ${serviceSelect.value}.`;

    formMessage.classList.add("success");

    serviceError.textContent = "";
    summaryError.textContent = "";

    form.reset();
});