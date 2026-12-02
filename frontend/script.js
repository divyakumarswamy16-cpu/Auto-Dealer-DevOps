
const API_URL = "http://localhost:5000/api/services";

const serviceForm = document.getElementById("serviceForm");
const serviceHistory = document.getElementById("serviceHistory");

// Display bookings retrieved from MongoDB
function displayBookings(bookings) {
    serviceHistory.innerHTML = "";

    if (bookings.length === 0) {
        serviceHistory.textContent = "No service records available yet.";
        return;
    }

    bookings.forEach((booking) => {
        const card = document.createElement("div");

        const details = [
            `Owner: ${booking.ownerName}`,
            `Vehicle: ${booking.carName}`,
            `Vehicle Number: ${booking.carNumber}`,
            `Service Date: ${booking.serviceDate.split("T")[0]}`,
            `Service Type: ${booking.serviceType}`
        ];

        details.forEach((detail) => {
            const paragraph = document.createElement("p");
            paragraph.textContent = detail;
            card.appendChild(paragraph);
        });

        serviceHistory.appendChild(card);
    });
}

// Fetch service history from MongoDB
async function fetchBookings() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch service history");
        }

        const bookings = await response.json();
        displayBookings(bookings);

    } catch (error) {
        console.error("Error fetching bookings:", error);
        serviceHistory.textContent = "Unable to load service history.";
    }
}

// Submit a new service booking
serviceForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const booking = {
        ownerName: document.getElementById("ownerName").value.trim(),
        carName: document.getElementById("carName").value.trim(),
        carNumber: document.getElementById("carNumber").value.trim(),
        serviceDate: document.getElementById("serviceDate").value,
        serviceType: document.getElementById("serviceType").value
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(booking)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || result.message || "Booking failed");
        }

        alert("Service booked successfully!");

        serviceForm.reset();

        // Refresh history from MongoDB
        await fetchBookings();

    } catch (error) {
        console.error("Booking error:", error);
        alert("Failed to book service: " + error.message);
    }
});

// Load service history when page opens
fetchBookings();
