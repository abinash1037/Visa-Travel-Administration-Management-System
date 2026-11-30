const destinations = [
    {
        id: 1,
        name: "Thailand",
        flag: "🇹🇭",
        category: "Visa on Arrival",
        fee: "$35 USD (approx. 1,000 THB)",
        timeline: "Issued on arrival at airport (15-30 mins)",
        notes: "Valid passport with at least 6 months remaining validity, return flight ticket, and proof of hotel accommodation required.",
        documents: [
            "Passport with 6-month validity",
            "Return Flight Ticket",
            "Hotel Booking Proof",
            "3-Month Bank Statement ($500 equivalent)",
            "Travel Insurance"
        ]
    },
    {
        id: 2,
        name: "Dubai (UAE)",
        flag: "🇦🇪",
        category: "Instant eVisa",
        fee: "$90 USD",
        timeline: "Approved in 2-3 business days",
        notes: "Tourist eVisas are typically valid for 30 or 60 days stay. Ensure passport is machine-readable.",
        documents: [
            "Passport with 6-month validity",
            "Passport-size Photograph (White background)",
            "Confirmed Return Flight Ticket",
            "Hotel Accommodation Proof",
            "Travel Insurance"
        ]
    },
    {
        id: 3,
        name: "United Kingdom",
        flag: "🇬🇧",
        category: "Embassy Visa Required",
        fee: "$130 USD (Standard Visitor Visa)",
        timeline: "3 weeks standard processing",
        notes: "Biometric appointment at visa application center is mandatory prior to embassy review.",
        documents: [
            "Passport with 6-month validity",
            "Detailed 6-Month Bank Statement",
            "Employment / Income Proof (Salary Slips)",
            "Travel Itinerary & Hotel Bookings",
            "Cover Letter explaining trip purpose"
        ]
    },
    {
        id: 4,
        name: "France (Schengen)",
        flag: "🇫🇷",
        category: "Embassy Visa Required",
        fee: "$90 USD (€80 Visa Fee) + VFS charges",
        timeline: "15 calendar days",
        notes: "Schengen travel insurance with minimum €30,000 coverage is strictly mandatory.",
        documents: [
            "Passport with 6-month validity",
            "Schengen Visa Application Form",
            "Flight Itinerary / Reservation",
            "Hotel Bookings for entire stay",
            "Mandatory Travel Insurance (€30k coverage)",
            "3-Month Bank Statements & Income Tax Returns"
        ]
    },
    {
        id: 5,
        name: "Japan",
        flag: "🇯🇵",
        category: "Instant eVisa",
        fee: "$0 USD (eVisa system fee)",
        timeline: "5 business days",
        notes: "Available for eligible nationalities with online payment of issuance fee where applicable after approval.",
        documents: [
            "Passport with 6-month validity",
            "Schedule of Stay in Japan",
            "Return Flight Ticket",
            "Bank Statement showing sufficient funds",
            "Passport-size Photograph"
        ]
    },
    {
        id: 6,
        name: "Singapore",
        flag: "🇸🇬",
        category: "Instant eVisa",
        fee: "$30 SGD",
        timeline: "1-3 business days",
        notes: "Submitted online via authorized visa agents or Singpass for eligible applicants.",
        documents: [
            "Passport with 6-month validity",
            "Recent Passport Photo",
            "Confirmed Hotel Reservation",
            "Return Flight Ticket",
            "Completed SG Arrival Card"
        ]
    },
    {
        id: 7,
        name: "Malaysia",
        flag: "🇲🇾",
        category: "Visa Free",
        fee: "Free (Digital MDAC required)",
        timeline: "Instant online registration before arrival",
        notes: "Malaysia Digital Arrival Card (MDAC) must be submitted 3 days prior to arrival.",
        documents: [
            "Passport with 6-month validity",
            "Malaysia Digital Arrival Card (MDAC)",
            "Return Flight Ticket",
            "Hotel Accommodation Booking",
            "Sufficient funds for stay"
        ]
    },
    {
        id: 8,
        name: "Vietnam",
        flag: "🇻🇳",
        category: "Instant eVisa",
        fee: "$25 USD",
        timeline: "3 working days",
        notes: "Valid for up to 90 days, single or multiple entry tourist electronic visa.",
        documents: [
            "Passport with 6-month validity",
            "Portrait Photograph",
            "Scanned passport data page",
            "Entry/Exit port details",
            "Hotel Booking & Return Flight"
        ]
    },
    {
        id: 9,
        name: "Maldives",
        flag: "🇲🇻",
        category: "Visa on Arrival",
        fee: "Free 30-day tourist visa on arrival",
        timeline: "Instant at immigration",
        notes: "Traveller Declaration must be submitted online 96 hours prior to travel.",
        documents: [
            "Passport with 6-month validity",
            "Pre-booked Hotel Reservation",
            "Confirmed Return Flight Ticket",
            "Traveller Declaration Form (IMUGA)",
            "Financial sufficiency ($50/day)"
        ]
    },
    {
        id: 10,
        name: "Bali (Indonesia)",
        flag: "🇮🇩",
        category: "Visa on Arrival",
        fee: "$35 USD (500,000 IDR)",
        timeline: "Instant at airport or online e-VOA",
        notes: "VoA is valid for 30 days and can be extended once for an additional 30 days.",
        documents: [
            "Passport with 6-month validity",
            "Return or Onward Flight Ticket",
            "Hotel Accommodation Proof",
            "Travel Insurance",
            "Tourist Levy payment receipt"
        ]
    }
];

const BADGE_CLASS_MAP = {
    "Visa Free": "badge-visa-free",
    "Visa on Arrival": "badge-voa",
    "Instant eVisa": "badge-evisa",
    "Embassy Visa Required": "badge-embassy"
};

let currentActiveCategory = "All";
let currentDestination = null;

const grid = document.getElementById("destinationsGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const detailModal = document.getElementById("detailModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalCloseIconBtn = document.getElementById("modalCloseIconBtn");
const printChecklistBtn = document.getElementById("printChecklistBtn");

function renderDestinations(filter = "All", search = "") {
    grid.innerHTML = "";

    const filtered = destinations.filter((item) => {
        const matchesCategory = filter === "All" || item.category === filter;
        const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <i class="ph ph-magnifying-glass"></i>
                <p>No destinations found matching your search.</p>
            </div>
        `;
        return;
    }

    filtered.forEach((dest) => {
        const badgeClass = BADGE_CLASS_MAP[dest.category] || "badge-default";

        const card = document.createElement("div");
        card.className = "dest-card";
        card.innerHTML = `
            <div>
                <div class="card-header">
                    <div class="card-title-row">
                        <span class="card-flag">${dest.flag}</span>
                        <div>
                            <h3 class="card-title">${dest.name}</h3>
                            <span class="category-badge ${badgeClass}">${dest.category}</span>
                        </div>
                    </div>
                </div>
                <div class="card-meta-list">
                    <div class="card-meta-row">
                        <span class="card-meta-label"><i class="ph ph-currency-dollar"></i> Fee:</span>
                        <span class="card-meta-value">${dest.fee}</span>
                    </div>
                    <div class="card-meta-row">
                        <span class="card-meta-label"><i class="ph ph-clock"></i> Timeline:</span>
                        <span class="card-meta-value">${dest.timeline}</span>
                    </div>
                </div>
            </div>
            <button type="button" class="card-action-btn">
                <i class="ph ph-check-square-offset"></i> View Document Checklist
            </button>
        `;

        card.querySelector(".card-action-btn").addEventListener("click", () => {
            openModal(dest.id);
        });

        grid.appendChild(card);
    });
}

function filterCategory(category) {
    currentActiveCategory = category;

    filterButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.category === category);
    });

    renderDestinations(category, searchInput.value);
}

function openModal(id) {
    const dest = destinations.find((d) => d.id === id);
    if (!dest) return;

    currentDestination = dest;

    document.getElementById("modalFlag").textContent = dest.flag;
    document.getElementById("modalCountryName").textContent = dest.name;
    document.getElementById("modalVisaType").textContent = dest.category;
    document.getElementById("modalFee").textContent = dest.fee;
    document.getElementById("modalTimeline").textContent = dest.timeline;
    document.getElementById("modalNotes").textContent = dest.notes;

    renderChecklist(dest.documents);
    detailModal.classList.remove("hidden");
}

function renderChecklist(docs) {
    const container = document.getElementById("checklistContainer");
    container.innerHTML = "";

    docs.forEach((doc) => {
        const label = document.createElement("label");
        label.className = "checklist-item";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "checklist-checkbox";
        checkbox.addEventListener("change", updateProgress);

        const span = document.createElement("span");
        span.className = "checklist-item-text";
        span.textContent = doc;

        label.appendChild(checkbox);
        label.appendChild(span);
        container.appendChild(label);
    });

    updateProgress();
}

function updateProgress() {
    const checkboxes = document.querySelectorAll(".checklist-checkbox");
    const checked = document.querySelectorAll(".checklist-checkbox:checked").length;
    document.getElementById("checklistProgress").textContent = `${checked}/${checkboxes.length} Completed`;
}

function closeModal() {
    detailModal.classList.add("hidden");
}

// Event Listeners
filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterCategory(btn.dataset.category);
    });
});

searchInput.addEventListener("input", (e) => {
    renderDestinations(currentActiveCategory, e.target.value);
});

modalCloseBtn.addEventListener("click", closeModal);
modalCloseIconBtn.addEventListener("click", closeModal);
printChecklistBtn.addEventListener("click", () => window.print());

detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) {
        closeModal();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !detailModal.classList.contains("hidden")) {
        closeModal();
    }
});

// Initial Render
renderDestinations();
