# EstateStay India — Frontend

A responsive Vite + React frontend starter for the EstateStay India accommodation and property platform.

## Run locally
1. Install Node.js 20+.
2. Extract this folder and open it in VS Code.
3. Run `npm install`
4. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL` to your Spring Boot API base URL.
5. Run `npm run dev` and open the local URL printed by Vite.

## Build
`npm run build`

## Included
- Responsive landing page and property discovery
- Sale, rent, PG and hostel category filters
- Search by keyword/city, category, budget and property type
- Property detail page
- Login and registration UI
- Saved properties (localStorage)
- Owner dashboard and listing form UI
- Booking request UI
- API service layer with demo fallback data

## Backend integration
The app is configured to call these illustrative endpoints when a backend is available:
- `GET /properties`
- `GET /properties/{id}`
- `POST /auth/register`
- `POST /auth/login`
- `POST /bookings`
- `POST /properties`

The frontend gracefully falls back to local demo data if the API is unavailable. Adjust `src/services/api.js` to match the exact Spring Boot DTOs and routes. Never put Supabase credentials, JWT signing secrets, or Razorpay secret keys in frontend environment variables. Store secrets only on the backend.
