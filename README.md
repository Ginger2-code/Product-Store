# Product Store

A full-stack product management app built with the MERN stack (MongoDB, Express, React, Node.js). It lets you create, view, update, and delete products through a simple REST API and a React + Chakra UI frontend.

## Features

- REST API for products (create, read, update, delete)
- MongoDB storage via Mongoose
- React 19 frontend built with Vite
- Chakra UI for styling, with light/dark mode support
- Client-side state management with Zustand
- Dev proxy from the frontend to the backend API

## Tech Stack

**Backend:** Node.js, Express 5, Mongoose, dotenv
**Frontend:** React 19, Vite, Chakra UI, Zustand, React Router

## Project Structure

```
Product-Store/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   └── product.controller.js
│   ├── models/
│   │   └── product.model.js
│   ├── routes/
│   │   └── product.route.js
│   └── server.js                # Express app entry point
├── frontend/
│   ├── src/
│   │   ├── components/          # Navbar, ProductCard, UI helpers
│   │   ├── pages/                # HomePage, CreatePage
│   │   ├── store/                # Zustand product store
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── vite.config.js
├── package.json                  # Backend dependencies & scripts
└── .env.example
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- A MongoDB database (local instance or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Ginger2-code/Product-Store.git
cd Product-Store
```

### 2. Configure environment variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/<database>?retryWrites=true&w=majority
DNS_SERVERS=1.1.1.1,1.0.0.1
```

- `MONGO_URI` – your MongoDB connection string
- `DNS_SERVERS` – optional, comma-separated DNS servers used to resolve the database host (useful if your network's default DNS has trouble with `mongodb+srv` lookups)

### 3. Install dependencies

Install the backend dependencies from the project root:

```bash
npm install
```

Install the frontend dependencies:

```bash
cd frontend
npm install
cd ..
```

### 4. Run the app in development

Start the backend (with auto-reload via nodemon):

```bash
npm run dev
```

The server starts on `http://localhost:5000` by default (configurable via a `PORT` environment variable).

In a separate terminal, start the frontend:

```bash
cd frontend
npm run dev
```

The Vite dev server proxies any request to `/api` to `http://localhost:5000`, so the frontend can call the backend without CORS issues.

### 5. Build for production

```bash
cd frontend
npm run build
```

This outputs a production-ready build in `frontend/dist`, which can be served by the Express backend or any static file host.

## API Reference

Base URL: `/api/products`

| Method | Endpoint            | Description              |
|--------|---------------------|---------------------------|
| GET    | `/api/products`     | Get all products          |
| POST   | `/api/products`     | Create a new product      |
| PUT    | `/api/products/:id` | Update a product by ID    |
| DELETE | `/api/products/:id` | Delete a product by ID    |

**Product schema**

| Field | Type   | Required |
|-------|--------|----------|
| name  | String | Yes      |
| price | Number | Yes      |
| image | String | Yes      |

### Example: Create a product

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Running Shoes","price":89.99,"image":"https://example.com/shoes.jpg"}'
```

## License

ISC
