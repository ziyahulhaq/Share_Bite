# FoodShare Connect

FoodShare Connect is a modern React app for reducing food waste by helping households, restaurants, and event organizers track food and mark it as donation-ready.

## Stack

- Frontend: React (functional components + hooks), React Router, CSS
- Persistence: Browser `localStorage` (no MongoDB required)

## Project Structure

```text
FoodShare_Connect/
  client/
    src/
      components/
      pages/
      services/
```

## Core Sections

- `/` dashboard with large action buttons
- `/home` household food tracking + expiry reminders + donation flag
- `/restaurants` bulk food management + surplus badge + donation flag
- `/events` event leftovers + NGO notification simulation
- `/available-food` combined view of all foods added across sections
  - Includes a `Book Food` action that marks items as `Booked`

## Data Storage

All data is stored in browser `localStorage` through [`client/src/services/api.js`](client/src/services/api.js).

Storage keys:

- `foodshare_home_foods`
- `foodshare_restaurant_foods`
- `foodshare_event_foods`

## CRUD Methods

The app keeps the same CRUD-style service methods:

- `create`
- `getAll`
- `update`
- `donate`
- `remove`

## Notification Logic

- Home reminders: when an item is `Expiring Soon`, mock reminders are shown and logged in the browser console.
- Event donation: marking event leftovers for donation triggers `Nearby NGOs Notified for Pickup` via console log + alert.

## Run Instructions

```bash
cd client
npm install
npm run dev
```

Default frontend URL: `http://localhost:5173`

## Validation

Frontend forms enforce:

- Required fields
- Quantity must be greater than 0
- Valid date checks for expiry-based forms
