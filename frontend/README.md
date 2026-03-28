# TechKraft Frontend

React + TypeScript + Vite application for the real estate buyer portal.

## Tech Stack

- **React.js** (Vite) - Fast build tool with HMR
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **TanStack Query** - Server state management & data fetching
- **React Router v6** - Client-side routing
- **Lucide React** - Icon library

## Quick Start

```bash
npm install
npm run dev
```

Access at `http://localhost:5173`

## Project Structure

```
src/
├── components/       # React components
├── pages/           # Page components
├── context/         # Auth context & hooks
├── apiCalls/        # API integration
├── lib/             # Utilities
```

## API Integration

Frontend communicates with backend at `http://localhost:7000`

- Uses **React Query** for data fetching & caching
- **HttpOnly cookies** for JWT authentication
- **Zod** schemas for client-side validation
