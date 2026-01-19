# Appointment Booking Interface

A modern, responsive **Appointment Booking Interface** built with **React 18**, **Tailwind CSS**, and **luxury-themed animations**. Users can browse services, select a date and time slot, view a live booking summary, and confirm appointments with real-time feedback.  

---

## 🏆 Features

- **Service Selection**  
  - Select from available services (General Consultation, Dental Checkup, Physiotherapy).  
  - Single service selection with visual highlight.  

- **Date Selection**  
  - Date picker restricted to **Today + Next 7 Days**.  
  - Disabled past dates and unselectable until a service is chosen.  
  - Luxury-styled, theme-matching calendar input.  

- **Time Slot Selection**  
  - Generates **30-minute intervals** between 09:00 – 17:00.  
  - Marks pre-booked slots as unavailable.  
  - Only one slot selectable at a time.  
  - Responsive, animated slot selection.  

- **Booking Summary & Confirmation**  
  - Live summary panel showing selected service, date, time, duration, and price.  
  - Confirm booking updates **local storage** and prevents double booking.  
  - Elegant toast notifications for success, error, or info.  

- **Luxury Theme & Animations**  
  - **Emerald green, gold, and black** theme.  
  - Animated floating shapes in the background.  
  - Smooth hover, selection, and toast animations.  
  - Premium scrollbar and selection styling.  

- **Responsive Design**  
  - Fully responsive for desktop and mobile.  
  - Uses **Tailwind CSS** for utility-first styling.  

---

## 🎨 Technology Stack

- **Frontend Framework:** React 18+ (Functional Components & Hooks)  
- **Styling:** Tailwind CSS  
- **State Management:** Context API (Local storage persistence)  
- **Animations & Icons:** Framer Motion, Lucide-react  
- **Toasts:** React Hot Toast  

---

## 📁 Folder Structure

appointment-booking/
│
├─ src/
│ ├─ components/
│ │ ├─ Header.jsx
│ │ ├─ ServiceCard.jsx
│ │ ├─ ServiceList.jsx
│ │ ├─ DateSelector.jsx
│ │ ├─ TimeSlotGrid.jsx
│ │ ├─ BookingSummary.jsx
│ │ └─ BackgroundAnimation.jsx
│ │
│ ├─ context/
│ │ └─ BookingContext.jsx
│ │
│ ├─ data/
│ │ └─ mockData.js
│ │
│ ├─ utils/
│ │ ├─ dateUtils.js
│ │ └─ slotUtils.js
│ │
│ ├─ App.jsx
│ └─ index.jsx
│
├─ index.css
└─ package.json


---

## ⚡ Installation & Setup

1. Clone the repository:  
   ```bash
   git clone https://github.com/FathimaSaloojaA/AppointmentApp.git
   cd appointment-booking


Install dependencies:

npm install


Run the development server:

npm run dev


Open the app in your browser:

http://localhost:5173

💡 Assumptions Made

No backend; all data is stored in local state / localStorage.

Working hours are 09:00 to 17:00 with 30-minute intervals.

Pre-booked slots are mocked in mockData.js.

Only one service, date, and time slot can be selected at a time.

🛠 State Management

Context API is used to manage state across components:

selectedService, selectedDate, selectedSlot, bookedSlots

Local storage is used to persist booked slots after confirmation.

Prevents double booking without a backend.

🎨 Styling & Theme

Tailwind CSS handles all responsive layouts, spacing, and typography.

Custom CSS in index.css for:

Scrollbars

Floating shapes animation (driftUp)

Fade-in animations (fade-in)

Soft shimmer effects

Luxurious theme colors:

Emerald (#10b981)

Gold (#facc15)

Black (#0b0b0b)

🚀 Future Improvements

Add backend API for persistent bookings.

Enhance date picker with full calendar view.

Add user authentication and profile-based booking history.

Add premium particle background effects with parallax.

📜 License

This project is open-source and free to use.
Feel free to modify the theme, colors, or components for your own projects.