# GlobalVoyage Visa & Check — Tourist Travel Visa Requirements & Document Checklist

A lightweight, responsive frontend web application for exploring tourist visa requirements, processing fees, embassy timelines, and interactive mandatory document checklists across global destinations.

> **Project Details:** Frontend Web Development Project (`Visa & Travel Administration Management System`)  
> **Team:** The Innovators | **Section:** K3P26BR

---

## Features

- **Live Destination Search**: Filter destination cards in real time by country or city name (e.g., *Thailand*, *Dubai*, *Japan*).
- **Visa Category Filtering**: Filter destinations across five categories:
  - `All Destinations`
  - `Visa Free`
  - `Visa on Arrival`
  - `Instant eVisa`
  - `Embassy Visa` (`Embassy Visa Required`)
- **Destination Overview Cards**: Color-coded category badges along with quick summaries of processing fees and timelines.
- **Interactive Document Checklist Modal**:
  - View mandatory documents tailored to each destination.
  - Check off completed items with a live progress counter (e.g., `0/5 Completed`).
  - Read important entry guidelines and notes specific to the destination.
- **Print Checklist Support**: Built-in **Print Checklist** button (`window.print()`) for printing or saving checklists as PDF.
- **Responsive UI**: Mobile-first layout with sticky navigation and a scrollable detail modal.

---

## Included Destinations

The `destinations` dataset in `visa.html` currently includes 10 destinations across all four visa categories:

| Destination | Visa Category | Processing Fee | Processing Timeline |
| :--- | :--- | :--- | :--- |
| 🇹🇭 Thailand | Visa on Arrival | \$35 USD (approx. 1,000 THB) | Issued on arrival at airport (15-30 mins) |
| 🇦🇪 Dubai (UAE) | Instant eVisa | \$90 USD | Approved in 2-3 business days |
| 🇬🇧 United Kingdom | Embassy Visa Required | \$130 USD (Standard Visitor Visa) | 3 weeks standard processing |
| 🇫🇷 France (Schengen) | Embassy Visa Required | \$90 USD (€80 Visa Fee) + VFS charges | 15 calendar days |
| 🇯🇵 Japan | Instant eVisa | \$0 USD (eVisa system fee) | 5 business days |
| 🇸🇬 Singapore | Instant eVisa | \$30 SGD | 1-3 business days |
| 🇲🇾 Malaysia | Visa Free | Free (Digital MDAC required) | Instant online registration before arrival |
| 🇻🇳 Vietnam | Instant eVisa | \$25 USD | 3 working days |
| 🇲🇻 Maldives | Visa on Arrival | Free 30-day tourist visa on arrival | Instant at immigration |
| 🇮🇩 Bali (Indonesia) | Visa on Arrival | \$35 USD (500,000 IDR) | Instant at airport or online e-VOA |

---

## Tech Stack

- **HTML5** — Semantic structure and layout
- **Tailwind CSS** (CDN) — Utility-first responsive styling
- **Phosphor Icons** (CDN) — UI iconography
- **Vanilla JavaScript** — Filtering, search, modal rendering, and checklist progress tracking
- **Custom CSS** — Links to `marking.css` for optional custom/print styles

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```

2. **Open the application**
   - Double-click `visa.html` to open it directly in your browser, **or**
   - Serve it locally with any static server (e.g., VS Code **Live Server** or `npx serve .`).

> **Note:** An internet connection is required when loading the page so the Tailwind CSS and Phosphor Icons CDNs can load.

---

## Customization

To add more destinations, open `visa.html` and append new objects to the `destinations` array inside the `<script>` tag:

```javascript
{
  id: 11,
  name: "Country Name",
  flag: "🏳️",
  category: "Instant eVisa", // "Visa Free" | "Visa on Arrival" | "Instant eVisa" | "Embassy Visa Required"
  fee: "$50 USD",
  timeline: "3-5 business days",
  notes: "Important travel or visa guidelines here.",
  documents: [
    "Passport with 6-month validity",
    "Return Flight Ticket",
    "Hotel Booking Proof"
  ]
}
```

---

## Project Structure

```text
.
├── visa.html      # Main application (HTML, Tailwind CDN, and JavaScript data/logic)
└── README.md      # Project documentation
```

*(Optional: Add `marking.css` in the same directory if you want to apply custom or print-specific styles referenced by `<link rel="stylesheet" href="marking.css">` in `visa.html`.)*

---

## License

This project was created for educational purposes as a Frontend Web Development project. Feel free to adapt or extend it for learning or personal use.
