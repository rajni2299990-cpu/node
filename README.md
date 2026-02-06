# Quotes App - Backend

Node.js + Express + MongoDB backend for the Quotes mobile application.

## Features

- JWT Authentication
- User Roles (Admin/User)
- Quote CRUD operations
- Image/Video upload via Cloudinary
- Like functionality
- Pagination

## Setup

### Prerequisites

- Node.js 16+
- MongoDB running locally or connection string

### Installation

```bash
cd backend
npm install
```

### Environment Variables

Create a `.env` file:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/quotes-app
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Running

```bash
# Development
npm run dev

# Production
npm run build
npm start
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Quotes
- `GET /api/quotes` - Get all quotes (pagination, category filter)
- `GET /api/quotes/:id` - Get single quote
- `POST /api/quotes` - Create quote (Admin only, with media upload)
- `DELETE /api/quotes/:id` - Delete quote (Admin only)
- `POST /api/quotes/:id/like` - Like/Unlike quote

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── db.ts
│   ├── models/
│   │   ├── user.model.ts
│   │   └── quote.model.ts
│   ├── controllers/
│   │   ├── auth.controller.ts
│   │   └── quote.controller.ts
│   ├── routes/
│   │   ├── auth.routes.ts
│   │   └── quote.routes.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   └── upload.middleware.ts
│   └── server.ts
├── .env
├── package.json
└── tsconfig.json
```
# node
