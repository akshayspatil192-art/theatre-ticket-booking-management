const API = "/api/v1/theatre-bookings";
const $ = (id) => document.getElementById(id);
let currentBookings = [];

document.addEventListener("DOMContentLoaded", () => {
    loadBookings();
    $("bookingForm").addEventListener("submit", saveBooking);
    $("newBookingBtn").addEventListener("click", () => {
        clearForm();
        $("formSection").scrollIntoView({ behavior: "smooth" });
    });
    $("clearBtn").addEventListener("click", clearForm);
    $("filterBtn").addEventListener("click", runReport);
    $("resetBtn").addEventListener("click", () => {
        $("reportType").value = "all";
        $("reportValue").value = "";
        updateReportInput();
        loadBookings();
    });
    $("reportType").addEventListener("change", updateReportInput);
    $("seatsBooked").addEventListener("input", updateTotalPreview);
    $("unitPrice").addEventListener("input", updateTotalPreview);
    updateReportInput();
});

async function request(url, options = {}) {
    const response = await fetch(url, {
        headers: { "Content-Type": "application/json", ...(options.headers || {}) },
        ...options
    });
    if (response.status === 204) return null;
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        const details = data.messages ? Object.values(data.messages).join(", ") : (data.message || data.error || "Request failed");
        throw new Error(details);
    }
    return data;
}

async function loadBookings() {
    try {
        currentBookings = await request(API);
        renderBookings(currentBookings);
    } catch (error) {
        showMessage(error.message, "danger");
        $("bookingTable").innerHTML = '<tr><td colspan="9" class="text-center">Could not load bookings. Check the server and database.</td></tr>';
    }
}

function renderBookings(bookings) {
    $("bookingCount").textContent = bookings.length;
    $("seatCount").textContent = bookings.reduce((sum, b) => sum + Number(b.seatsBooked || 0), 0);
    const revenue = bookings.reduce((sum, b) => sum + Number(b.totalAmount || 0), 0);
    $("revenue").textContent = money(revenue);

    if (!bookings.length) {
        $("bookingTable").innerHTML = '<tr><td colspan="9" class="text-center text-muted py-4">No bookings found.</td></tr>';
        return;
    }
    $("bookingTable").innerHTML = bookings.map(b => `
        <tr>
            <td>${b.bookingId}</td><td>${escapeHtml(b.customerName)}</td><td>${escapeHtml(b.movieName)}</td>
            <td>${b.showDate}</td><td>${b.showTime}</td><td>${b.seatsBooked}</td>
            <td>${money(b.unitPrice)}</td><td>${money(b.totalAmount)}</td>
            <td><button class="btn btn-sm btn-outline-primary me-1" onclick="editBooking(${b.bookingId})">Edit</button>
            <button class="btn btn-sm btn-outline-danger" onclick="deleteBooking(${b.bookingId})">Cancel</button></td>
        </tr>`).join("");
}

async function saveBooking(event) {
    event.preventDefault();
    const id = $("bookingId").value;
    const payload = {
        customerName: $("customerName").value.trim(),
        movieName: $("movieName").value.trim(),
        showDate: $("showDate").value,
        showTime: $("showTime").value,
        seatsBooked: Number($("seatsBooked").value),
        unitPrice: Number($("unitPrice").value)
    };
    if (!payload.customerName || !payload.movieName || !payload.showDate || !payload.showTime ||
        !Number.isInteger(payload.seatsBooked) || payload.seatsBooked <= 0 ||
        !Number.isFinite(payload.unitPrice) || payload.unitPrice <= 0) {
        showMessage("Enter all fields correctly. Seats and unit price must be greater than zero.", "warning");
        return;
    }
    try {
        await request(id ? `${API}/${id}` : API, {
            method: id ? "PUT" : "POST",
            body: JSON.stringify(payload)
        });
        showMessage(id ? "Booking updated successfully." : "Booking added successfully.", "success");
        clearForm();
        await loadBookings();
    } catch (error) {
        showMessage(error.message, "danger");
    }
}

async function editBooking(id) {
    try {
        const b = await request(`${API}/${id}`);
        $("bookingId").value = b.bookingId;
        $("customerName").value = b.customerName;
        $("movieName").value = b.movieName;
        $("showDate").value = b.showDate;
        $("showTime").value = b.showTime;
        $("seatsBooked").value = b.seatsBooked;
        $("unitPrice").value = b.unitPrice;
        $("formTitle").textContent = `Update Booking #${id}`;
        $("saveBtn").textContent = "Update Booking";
        updateTotalPreview();
        $("formSection").scrollIntoView({ behavior: "smooth" });
    } catch (error) {
        showMessage(error.message, "danger");
    }
}

async function deleteBooking(id) {
    if (!confirm(`Are you sure you want to cancel booking #${id}?`)) return;
    try {
        await request(`${API}/${id}`, { method: "DELETE" });
        showMessage("Booking cancelled successfully.", "success");
        await loadBookings();
    } catch (error) {
        showMessage(error.message, "danger");
    }
}

async function runReport() {
    const type = $("reportType").value;
    const value = $("reportValue").value.trim();
    if (type === "all") return loadBookings();
    if (!value) {
        showMessage("Enter a value for the selected report.", "warning");
        return;
    }
    const queryName = type === "date" ? "showDate" : (type === "movie" ? "movieName" : "customerName");
    try {
        const results = await request(`${API}/reports/${type}?${queryName}=${encodeURIComponent(value)}`);
        renderBookings(results);
        showMessage(`Report completed: ${results.length} booking(s) found.`, "info");
    } catch (error) {
        showMessage(error.message, "danger");
    }
}

function updateReportInput() {
    const type = $("reportType").value;
    const input = $("reportValue");
    input.disabled = type === "all";
    input.type = type === "date" ? "date" : "text";
    input.placeholder = type === "date" ? "Choose show date" : (type === "movie" ? "Enter movie name" : "Enter customer name");
    if (type === "all") input.value = "";
}

function updateTotalPreview() {
    const seats = Number($("seatsBooked").value);
    const price = Number($("unitPrice").value);
    $("totalAmountPreview").value = seats > 0 && price > 0 ? money(seats * price) : "";
}

function clearForm() {
    $("bookingForm").reset();
    $("bookingId").value = "";
    $("formTitle").textContent = "Add New Booking";
    $("saveBtn").textContent = "Save Booking";
    $("totalAmountPreview").value = "";
}

function showMessage(message, type) {
    const box = $("message");
    box.textContent = message;
    box.className = `alert alert-${type}`;
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => box.classList.add("d-none"), 5000);
}

function money(value) {
    return "₹" + Number(value || 0).toFixed(2);
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
}
