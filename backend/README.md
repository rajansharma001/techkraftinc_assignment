# TechKraft Backend

Node.js + Express.js API for the real estate buyer portal.

## Tech Stack

- **Node.js & Express.js** - REST API server
- **TypeScript** - Type-safe backend
- **MongoDB & Mongoose** - NoSQL database
- **JWT Authentication** - Secure token-based auth via HttpOnly cookies
- **Zod** - Server-side schema validation
- **bcryptjs** - Password hashing

## Quick Start

```bash
npm install
npm run dev
```

Server runs on `http://localhost:7000`

## Environment Setup

Create a `.env` file:

```env
PORT=7000
MONGO_URI=mongodb://localhost:27017/techkraft_db
SECRET=your_super_secret_jwt_key
CLIENT_URL=http://localhost:5173
```

## Project Structure

```
backend/
├── config/          # Database & server config
├── controllers/     # Route handlers
├── middleware/      # Auth & verification middleware
├── model/           # Mongoose schemas
├── routes/          # API routes
├── schemas/         # Zod validation schemas
├── seed/            # Database seeding
```

## Seed Database

```bash
npm run seed
```

## 🔑 Key Features

- **Secure Authentication** - HttpOnly cookies with JWT
- **Role-Based Access** - User & admin roles with middleware
- **Data Validation** - Zod schemas on all endpoints
- **Relational NoSQL** - Mongoose population for clean responses
