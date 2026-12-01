
"use strict";

// =====================================================
// THEATRE TICKET BOOKING MANAGEMENT SYSTEM
// Spring Boot REST API + MySQL + Bootstrap 5
// =====================================================

const API_BASE = "/api/v1/theatre-bookings";

// =====================================================
// APPLICATION DATA
// =====================================================

let allBookings = [];
let displayedBookings = [];
let pendingBookingId = null;

// =====================================================
// DOM ELEMENTS
// =====================================================

const bookingForm = document.getElementById("bookingForm");
const bookingTable = document.getElementById("bookingTable");
const messageBox = document.getElementById("message");

const bookingIdInput = document.getElementById("bookingId");
const customerNameInput = document.getElementById("customerName");
const movieNameInput = document.getElementById("movieName");
const showDateInput = document.getElementById("showDate");
const showTimeInput = document.getElementById("showTime");
const seatsBookedInput = document.getElementById("seatsBooked");
const unitPriceInput = document.getElementById("unitPrice");
const totalAmountInput = document.getElementById("totalAmountPreview");

const bookingCount = document.getElementById("bookingCount");
const seatCount = document.getElementById("seatCount");
const revenue = document.getElementById("revenue");

const formTitle = document.getElementById("formTitle");
const saveBtn = document.getElementById("saveBtn");

const reportType = document.getElementById("reportType");
const reportValue = document.getElementById("reportValue");

const deleteModalElement =
    document.getElementById("cancelBookingModal");

const confirmCancelButton =
    document.getElementById("confirmCancelBooking");

const cancelBookingIdLabel =
    document.getElementById("cancelBookingIdLabel");

// =====================================================
// INITIALIZE BOOTSTRAP MODAL
// =====================================================

if (!window.bootstrap || !bootstrap.Modal) {
    throw new Error(
        "Bootstrap JavaScript was not loaded. Check index.html script order."
    );
}

if (!deleteModalElement || !confirmCancelButton || !cancelBookingIdLabel) {
    throw new Error(
        "Booking cancellation modal elements are missing from index.html."
    );
}

const deleteModal =
    bootstrap.Modal.getOrCreateInstance(deleteModalElement);

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

function showMessage(message, type = "success") {

    if (!messageBox) return;

    messageBox.textContent = message;

    messageBox.className = `alert alert-${type}`;

    messageBox.classList.remove("d-none");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function hideMessage() {

    messageBox.textContent = "";

    messageBox.className = "alert d-none";
}

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function formatCurrency(amount) {

    return Number(amount || 0).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2
    });
}

function getBookingId(booking) {

    return booking.bookingId ?? booking.id;
}

function formatDate(date) {

    if (!date) return "";

    if (Array.isArray(date)) {

        const [year, month, day] = date;

        return [
            year,
            String(month).padStart(2, "0"),
            String(day).padStart(2, "0")
        ].join("-");
    }

    return String(date).substring(0, 10);
}

function formatTime(time) {

    if (!time) return "";

    if (Array.isArray(time)) {

        return String(time[0]).padStart(2, "0") + ":" +
               String(time[1]).padStart(2, "0");
    }

    return String(time).substring(0, 5);
}

function normalizeBookings(data) {

    if (Array.isArray(data)) {
        return data;
    }

    if (data && Array.isArray(data.bookings)) {
        return data.bookings;
    }

    if (data && Array.isArray(data.data)) {
        return data.data;
    }

    if (data && Array.isArray(data.content)) {
        return data.content;
    }

    return [];
}

// =====================================================
// COMMON API REQUEST HANDLER
// =====================================================

async function apiRequest(url, options = {}) {

    const response = await fetch(url, {
        ...options,

        headers: {
            ...(options.body
                ? { "Content-Type": "application/json" }
                : {}),

            ...(options.headers || {})
        }
    });

    if (response.status === 204) {
        if (!response.ok) {
            throw new Error("Request failed.");
        }

        return null;
    }

    const responseText = await response.text();

    let result = null;

    if (responseText) {

        try {
            result = JSON.parse(responseText);
        } catch {
            result = responseText;
        }
    }

    if (!response.ok) {

        const errorMessage =
            typeof result === "string"
                ? result
                : result?.message ||
                  result?.error ||
                  "Server request failed.";

        throw new Error(errorMessage);
    }

    return result;
}

// =====================================================
// DASHBOARD STATISTICS
// =====================================================

function updateStatistics(bookings) {

    const totalBookings = bookings.length;

    const totalSeats = bookings.reduce((sum, booking) => {

        return sum + Number(booking.seatsBooked || 0);

    }, 0);

    const totalRevenue = bookings.reduce((sum, booking) => {

        const amount = booking.totalAmount != null
            ? Number(booking.totalAmount)
            : Number(booking.seatsBooked || 0) *
              Number(booking.unitPrice || 0);

        return sum + amount;

    }, 0);

    bookingCount.textContent = totalBookings;

    seatCount.textContent = totalSeats;

    revenue.textContent = formatCurrency(totalRevenue);
}

// =====================================================
// DISPLAY ALL BOOKINGS
// =====================================================

function renderBookings(bookings) {

    displayedBookings = bookings;

    if (!bookings || bookings.length === 0) {

        bookingTable.innerHTML = `
            <tr>
                <td colspan="9" class="text-center text-muted py-4">
                    No theatre bookings found.
                </td>
            </tr>
        `;

        return;
    }

    bookingTable.innerHTML = bookings.map(booking => {

        const id = getBookingId(booking);

        const total = booking.totalAmount != null
            ? Number(booking.totalAmount)
            : Number(booking.seatsBooked || 0) *
              Number(booking.unitPrice || 0);

        return `
            <tr>

                <td>${escapeHTML(id)}</td>

                <td>${escapeHTML(booking.customerName)}</td>

                <td>${escapeHTML(booking.movieName)}</td>

                <td>${escapeHTML(formatDate(booking.showDate))}</td>

                <td>${escapeHTML(formatTime(booking.showTime))}</td>

                <td>${escapeHTML(booking.seatsBooked)}</td>

                <td>${formatCurrency(booking.unitPrice)}</td>

                <td>${formatCurrency(total)}</td>

                <td>
                    <div class="d-flex gap-2">

                        <button
                            type="button"
                            class="btn btn-sm btn-outline-primary"
                            data-action="edit"
                            data-id="${escapeHTML(id)}">

                            Edit

                        </button>

                        <button
                            type="button"
                            class="btn btn-sm btn-outline-danger"
                            data-action="cancel"
                            data-id="${escapeHTML(id)}">

                            Cancel

                        </button>

                    </div>
                </td>

            </tr>
        `;

    }).join("");
}

// =====================================================
// LOAD BOOKINGS FROM DATABASE
// =====================================================

async function loadBookings() {

    try {

        const data = await apiRequest(API_BASE);

        allBookings = normalizeBookings(data);

        updateStatistics(allBookings);

        renderBookings(allBookings);

    } catch (error) {

        bookingTable.innerHTML = `
            <tr>
                <td colspan="9" class="text-center text-danger py-4">
                    Unable to load bookings.
                </td>
            </tr>
        `;

        showMessage(error.message, "danger");
    }
}

// =====================================================
// CALCULATE TOTAL AMOUNT
// =====================================================

function calculateTotal() {

    const seats = Number(seatsBookedInput.value);

    const price = Number(unitPriceInput.value);

    if (
        Number.isFinite(seats) &&
        Number.isFinite(price) &&
        seats > 0 &&
        price > 0
    ) {

        totalAmountInput.value =
            (seats * price).toFixed(2);

    } else {

        totalAmountInput.value = "";
    }
}

seatsBookedInput.addEventListener("input", calculateTotal);

unitPriceInput.addEventListener("input", calculateTotal);

// =====================================================
// CLEAR BOOKING FORM
// =====================================================

function clearForm() {

    bookingForm.reset();

    bookingIdInput.value = "";

    totalAmountInput.value = "";

    formTitle.textContent = "Add New Booking";

    saveBtn.textContent = "Save Booking";

    saveBtn.classList.remove("btn-primary");

    saveBtn.classList.add("btn-success");

    hideMessage();
}

document.getElementById("clearBtn")
    .addEventListener("click", clearForm);

// =====================================================
// ADD / UPDATE BOOKING
// =====================================================

bookingForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    hideMessage();

    if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
    }

    const seats = Number(seatsBookedInput.value);

    const price = Number(unitPriceInput.value);

    if (
        !Number.isInteger(seats) ||
        seats < 1 ||
        !Number.isFinite(price) ||
        price <= 0
    ) {

        showMessage(
            "Enter valid seat and ticket price values.",
            "danger"
        );

        return;
    }

    const bookingData = {

        customerName: customerNameInput.value.trim(),

        movieName: movieNameInput.value.trim(),

        showDate: showDateInput.value,

        showTime: showTimeInput.value,

        seatsBooked: seats,

        unitPrice: price,

        totalAmount: Number((seats * price).toFixed(2))
    };

    const id = bookingIdInput.value;

    const isEditing = Boolean(id);

    const url = isEditing
        ? `${API_BASE}/${encodeURIComponent(id)}`
        : API_BASE;

    saveBtn.disabled = true;

    saveBtn.textContent = isEditing
        ? "Updating..."
        : "Saving...";

    try {

        await apiRequest(url, {

            method: isEditing ? "PUT" : "POST",

            body: JSON.stringify(bookingData)
        });

        clearForm();

        resetReportControls();

        await loadBookings();

        showMessage(
            isEditing
                ? "Booking updated successfully."
                : "Booking added successfully.",
            "success"
        );

    } catch (error) {

        showMessage(error.message, "danger");

    } finally {

        saveBtn.disabled = false;

        saveBtn.textContent = bookingIdInput.value
            ? "Update Booking"
            : "Save Booking";
    }

});

// =====================================================
// EDIT BOOKING
// =====================================================

async function editBooking(id) {

    hideMessage();

    try {

        let booking = allBookings.find(item =>
            String(getBookingId(item)) === String(id)
        );

        if (!booking) {

            booking = await apiRequest(
                `${API_BASE}/${encodeURIComponent(id)}`
            );
        }

        bookingIdInput.value = getBookingId(booking);

        customerNameInput.value = booking.customerName || "";

        movieNameInput.value = booking.movieName || "";

        showDateInput.value = formatDate(booking.showDate);

        showTimeInput.value = formatTime(booking.showTime);

        seatsBookedInput.value = booking.seatsBooked ?? "";

        unitPriceInput.value = booking.unitPrice ?? "";

        calculateTotal();

        formTitle.textContent = "Update Booking";

        saveBtn.textContent = "Update Booking";

        saveBtn.classList.remove("btn-success");

        saveBtn.classList.add("btn-primary");

        document.getElementById("formSection").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {

        showMessage(error.message, "danger");
    }
}

// =====================================================
// OPEN CUSTOM BOOTSTRAP CANCELLATION POPUP
// =====================================================

function openDeleteConfirmation(id) {

    if (pendingBookingId !== null) {
        return;
    }

    pendingBookingId = id;

    cancelBookingIdLabel.textContent = "#" + id;

    hideMessage();

    deleteModal.show();
}

// =====================================================
// BOOKING TABLE ACTIONS
// CUSTOM EDIT AND CANCEL HANDLERS
// =====================================================

// Capture the Cancel click before any button-level
// handler can execute. The booking buttons are generated
// by renderBookings() and have no inline onclick.

bookingTable.addEventListener("click", function (event) {

    const target = event.target instanceof Element
        ? event.target
        : event.target.parentElement;

    const button = target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const id = button.dataset.id;

    if (button.dataset.action === "cancel") {

        event.preventDefault();

        event.stopPropagation();

        event.stopImmediatePropagation();

        openDeleteConfirmation(id);

        return;
    }

    if (button.dataset.action === "edit") {

        event.preventDefault();

        event.stopPropagation();

        event.stopImmediatePropagation();

        editBooking(id);
    }

}, true);

// =====================================================
// CONFIRM CANCELLATION
// DELETE ONLY AFTER YES BUTTON CLICK
// =====================================================

confirmCancelButton.addEventListener("click", async function () {

    if (pendingBookingId === null) {
        return;
    }

    const id = pendingBookingId;

    const originalHTML = confirmCancelButton.innerHTML;

    confirmCancelButton.disabled = true;

    confirmCancelButton.innerHTML = `
        <span class="spinner-border spinner-border-sm me-2"></span>
        Cancelling...
    `;

    try {

        // The DELETE request is sent only after the
        // user explicitly confirms in the Bootstrap modal.

        await apiRequest(
            `${API_BASE}/${encodeURIComponent(id)}`,
            {
                method: "DELETE"
            }
        );

        pendingBookingId = null;

        deleteModal.hide();

        clearForm();

        resetReportControls();

        await loadBookings();

        showMessage(
            `Booking #${id} cancelled successfully.`,
            "success"
        );

    } catch (error) {

        showMessage(error.message, "danger");

    } finally {

        confirmCancelButton.disabled = false;

        confirmCancelButton.innerHTML = originalHTML;
    }

});

// =====================================================
// CLOSE MODAL WITHOUT DELETING
// =====================================================

deleteModalElement.addEventListener(
    "hidden.bs.modal",
    function () {

        pendingBookingId = null;

        confirmCancelButton.disabled = false;

        confirmCancelButton.innerHTML = "Yes, Cancel Booking";
    }
);

// =====================================================
// BOOKING REPORTS
// =====================================================

function updateReportInput() {

    const type = reportType.value;

    reportValue.value = "";

    if (type === "all") {

        reportValue.disabled = true;

        reportValue.placeholder = "All bookings";

        reportValue.type = "text";

    } else {

        reportValue.disabled = false;

        if (type === "date") {

            reportValue.type = "date";

            reportValue.placeholder = "Select show date";

        } else {

            reportValue.type = "text";

            reportValue.placeholder =
                type === "movie"
                    ? "Enter movie name"
                    : "Enter customer name";
        }
    }
}

reportType.addEventListener("change", updateReportInput);

// =====================================================
// RUN SELECTED REPORT
// =====================================================

document.getElementById("filterBtn")
    .addEventListener("click", async function () {

        hideMessage();

        const type = reportType.value;

        if (type === "all") {

            renderBookings(allBookings);

            return;
        }

        const value = reportValue.value.trim();

        if (!value) {

            showMessage(
                "Please enter a report filter value.",
                "warning"
            );

            reportValue.focus();

            return;
        }

        let endpoint = "";

        const params = new URLSearchParams();

        if (type === "date") {

            endpoint = "/reports/date";

            params.set("showDate", value);

        } else if (type === "movie") {

            endpoint = "/reports/movie";

            params.set("movieName", value);

        } else if (type === "customer") {

            endpoint = "/reports/customer";

            params.set("customerName", value);

        } else {

            showMessage("Invalid report type.", "danger");

            return;
        }

        try {

            const data = await apiRequest(
                `${API_BASE}${endpoint}?${params.toString()}`
            );

            const reportBookings = normalizeBookings(data);

            renderBookings(reportBookings);

            showMessage(
                `Report completed. ${reportBookings.length} booking(s) found.`,
                "success"
            );

        } catch (error) {

            showMessage(error.message, "danger");
        }

    });

// =====================================================
// RESET REPORT FILTERS
// =====================================================

function resetReportControls() {

    reportType.value = "all";

    reportValue.value = "";

    updateReportInput();
}

document.getElementById("resetBtn")
    .addEventListener("click", function () {

        resetReportControls();

        renderBookings(allBookings);

        hideMessage();
    });

// =====================================================
// ADD NEW BOOKING BUTTON
// =====================================================

document.getElementById("newBookingBtn")
    .addEventListener("click", function () {

        clearForm();

        document.getElementById("formSection").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        customerNameInput.focus();
    });

// =====================================================
// APPLICATION INITIALIZATION
// =====================================================

function initializeApplication() {

    updateReportInput();

    loadBookings();
}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeApplication
    );

} else {

    initializeApplication();
}
