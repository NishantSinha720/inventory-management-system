# Inventory Management System

## Tech Stack

* FastAPI
* React
* PostgreSQL
* Docker
* Docker Compose

## Features

* Product Management
* Customer Management
* Order Management
* Inventory Tracking
* Unique SKU Validation
* Unique Customer Email Validation
* Automatic Stock Reduction

## Setup

### Backend

```bash
cd backend
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Docker

```bash
docker-compose up --build
```

## API Endpoints

* GET /products
* POST /products
* GET /customers
* POST /customers
* GET /orders
* POST /orders
