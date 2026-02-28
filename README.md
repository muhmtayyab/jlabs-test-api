# JLab - API

## Quick Start

### 1. API (Node.js)

```bash
cd api
npm install
npm run seed      # Create users: user@example.com / password123
npm start         # Runs at http://localhost:8000
```

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| POST | `/api/login` | Authenticate with email/password |

## Tech Stack

- **API**: Express, Node.js, bcryptjs
