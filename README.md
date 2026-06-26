# Task 2: Event Registration System

A robust backend REST API for an Event Registration System built using Node.js, Express.js, and MongoDB. This system allows users to create events, view available events, and seamlessly register for a specific event while dynamically managing available seat slots.

## 🚀 Features

- **Create Event:** Endpoint to add new events with title, description, date, location, and capacity.
- **View Events:** Fetch a complete list of all upcoming events.
- **User Registration:** Allows users to register for an event using their name, email, and Event ID.
- **Smart Capacity Management:** Automatically checks for seat availability and decreases `availableSlots` by 1 upon every successful registration.

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose (ODM)
- **Testing Tool:** Thunder Client / Postman
- **GUI:** MongoDB Compass

## 📋 API Endpoints

### 1. Create a New Event
- **Endpoint:** `POST /api/events/create`
- **Request Body:**
  ```json
  {
    "title": "Tech Conference 2026",
    "description": "A grand event for developers.",
    "date": "2026-07-15",
    "location": "Delhi, India",
    "availableSlots": 50
  }
  ```

### 2. Get All Events
- **Endpoint:** `GET /api/events/all`

### 3. Register for an Event
- **Endpoint:** `POST /api/registrations/register`
- **Request Body:**
  ```json
  {
    "name": "Saurabh Pandit",
    "email": "saurabh@example.com",
    "eventId": "YOUR_EVENT_OBJECT_ID"
  }
  ```

## 💻 Installation & Setup

1. **Clone/Open the project directory:**
   ```bash
   cd event-registration-system
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root folder:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/eventDBcd
   ```

4. **Run the server:**
   ```bash
   node server.js
   ```
