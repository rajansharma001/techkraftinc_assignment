# TechKraft Take-Home Assignment: Junior Full Stack Engineer

A full-stack real estate buyer portal featuring secure JWT authentication, role-based access, and a complete dashboard for users to browse and favourite properties.

## Tech Stack

- **Frontend:** React.js (Vite), TypeScript, Tailwind CSS, TanStack Query (React Query), React Router v6, Lucide React.
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JSON Web Tokens (JWT via HttpOnly Cookies).
- **Security & Validation:** Zod (Server-side schema validation), bcryptjs (Password hashing).

## Project Architecture

This repository is structured as a monorepo for ease of review.

- `/frontend` - Contains the React Vite frontend.
- `/backend` - Contains the Node Express backend API.

### Key Features

- **JWT Authentication** - Secure HttpOnly cookie-based token management
- **Role-Based Access Control** - User (Buyer / Seller) and admin roles with granular permissions
- **Favourite Properties** - Users can save and manage favourite properties
- **Property Listings** - Browse available real estate properties with filters
- **Responsive Design** - Mobile-friendly UI with Tailwind CSS

---

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (Local instance or MongoDB Atlas URI)

## Setup & Installation

### 1. Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory and add the following variables:

```env
MONGO_URI=mongodb://localhost:27017/techkraft_db
SECRET=your_super_secret_jwt_key
CLIENT_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

The backend API will run on `http://localhost:7000`

### 2. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend application will be available at `http://localhost:5173`

### Verify Both Servers Are Running

- Backend: `http://localhost:7000`
- Frontend: `http://localhost:5173`

## Testing the Application

### Example Flow

A seed file is available to populate the database with sample users and properties. To use it:

```bash
# From the backend directory
npm run seed
```

### User Registration & Login

#### Register a New Account

1. Navigate to `http://localhost:5173/register`
2. Fill in the registration form:
   - **Name**: Your full name
   - **Email**: A valid email address (e.g., `testbuyer@example.com`)
   - **Password**: A strong password (e.g., `password123`)
   - **Role**: Select "Buyer" or "Seller"
3. Click "Register"
4. You will be redirected to the login page

#### Login Process

1. Navigate to `http://localhost:5173/login`
2. Enter your email and password
3. Click "Login"
4. Upon successful authentication, you will be redirected to the Property Feed
5. Your authentication token will be securely stored in an HttpOnly cookie

### Evaluation Steps

1. **Login & Authentication**
   - Navigate to `http://localhost:5173/login`
   - Enter your test credentials
   - You will be redirected to the Property Feed upon successful login

2. **Browse Properties**
   - View all available properties on the main feed
   - Properties are fetched from the backend API

3. **Add to Favourites**
   - Click the Heart icon on any property card to add it to your favourites
   - A success toast notification confirms the action
   - The icon updates to show the property is saved

4. **View Favourites**
   - Click the "Favourites" tab in the Navbar
   - See all properties you've added to your list
   - Favourites are user-specific and persisted in the database

5. **Remove from Favourites**
   - Click the Heart icon again to remove a property
   - The list updates instantly with optimistic UI

6. **View Profile & Logout**
   - Click the Avatar in the top-right corner
   - View decoded JWT payload (Name and Role)
   - Click "Logout" to safely end your session

## Key Design Decisions

### Security & Authentication

- **HttpOnly Cookies for JWT**: Tokens are stored in secure HttpOnly cookies instead of localStorage to prevent XSS attacks. Cookies are automatically sent with requests and cannot be accessed via JavaScript.

### State Management & Data Fetching

- **React Query (@tanstack/react-query)**: Handles server state, caching, and synchronization. Enables optimistic UI updates when favouriting properties and automatic cache invalidation.

### Data Validation

- **Zod Validation**: Server-side schema validation ensures data integrity. Provides clean, human-readable error messages to the frontend.

### Database Design

- **Relational NoSQL Structure**: Uses Mongoose's `.populate()` method to link Users, Favourites, and Properties collections. Keeps API responses clean and complete.

### Frontend Architecture

- **Type-Safe React**: Full TypeScript support for type safety across the application
- **Tailwind CSS**: Utility-first CSS framework for rapid, responsive UI development
- **React Router v6**: Modern routing with improved API and nested routes support

---

## API Endpoints Overview

### Authentication

- `POST /auth/register` - Register a new user
- `POST /auth/login` - User login with credentials
- `POST /auth/logout` - Logout and clear session

### Properties

- `GET /properties/all-properties` - Fetch all properties

### Favourites

- `GET  /fav/get-fav-properties` - Get user's favourite properties
- `POST /fav/action/:propertyId` - Add / Remove property from favourites

---

## Environment Variables

### Backend (.env)

| Variable     | Description                | Example                                  |
| ------------ | -------------------------- | ---------------------------------------- |
| `PORT`       | Server port                | `7000`                                   |
| `MONGO_URI`  | MongoDB connection string  | `mongodb://localhost:27017/techkraft_db` |
| `SECRET`     | Secret key for JWT signing | `your_super_secret_jwt_key`              |
| `CLIENT_URL` | Frontend URL for CORS      | `http://localhost:5173`                  |

---

## Troubleshooting

### Backend server won't start

- Ensure MongoDB is running locally or the `MONGO_URI` is correct
- Check that port 7000 is not in use: `lsof -i :7000`
- Verify all environment variables are set in `.env`

### Frontend won't connect to backend

- Ensure backend is running on `http://localhost:7000`
- Check browser console for CORS errors
- Verify `CLIENT_URL` in backend `.env` matches frontend URL

### Authentication issues

- Clear browser cookies and try logging in again
- Ensure `JWT_SECRET` matches in backend `.env`
- Check that cookies are enabled in browser settings

---

## Additional Notes

- This assignment follows best practices for security (HttpOnly cookies, server-side validation)
- The codebase is structured for scalability and maintainability
- All sensitive information (credentials, secrets) should be in `.env` files, never hardcoded
- The monorepo structure allows for easy testing and local development
