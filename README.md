# IP Geolocation API

A RESTful API built with Express, TypeScript, Prisma, and PostgreSQL for IP geolocation tracking with user authentication.

## 🚀 Features

- ✅ User authentication with JWT
- ✅ IP geolocation lookup using ipinfo.io
- ✅ Search history management
- ✅ Multiple history deletion
- ✅ Dockerized PostgreSQL database
- ✅ Type-safe with TypeScript and Prisma

## 🛠️ Tech Stack

- **Runtime**: Node.js v20
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL 15
- **ORM**: Prisma
- **Authentication**: JWT (jsonwebtoken)
- **Container**: Docker & Docker Compose

## 📋 Prerequisites

Before you begin, ensure you have installed:

- **Node.js** (v20) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Docker Desktop** - [Download here](https://www.docker.com/products/docker-desktop/)
- **Git** - [Download here](https://git-scm.com/)

## 🔧 Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd geolocation-api

```

### 2. Install Dependencies

```bash
npm install

```

This will install all required packages listed in `package.json`.

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp .env.example .env

```

The `.env` file should contain:
Postgres credentials based on docker-compose.yml setup

```env
DATABASE_URL="postgresql://<username>:password@localhost:5432/geolocation_db?schema=public"
JWT_SECRET="geolocation-secret-key-2025"
CORS_ORIGIN="http://localhost:5173"

```

**Note:** These default values work for local development. Change them for production!

### 4. Start PostgreSQL with Docker

```bash
docker-compose up -d

```

This command:

- Downloads PostgreSQL 15 Alpine image (if not already downloaded)
- Starts PostgreSQL container on port 5432
- Starts pgAdmin container on port 5050 (optional, for database GUI)

**Verify it's running:**

```bash
docker ps

```

You should see containers named `geolocation_db` and `pgadmin` running.

### 5. Generate Prisma Client

```bash
npx prisma generate

```

This generates the Prisma Client based on your schema.

### 6. Run Database Migrations

```bash
npx prisma migrate dev --name init

```

This creates the database tables (`users` and `search_history`).

### 7. Seed the Database

```bash
npm run prisma:seed

```

This creates test users:

- **Email:** `test@example.com` | **Password:** `password123`
- **Email:** `admin@example.com` | **Password:** `password123`

### 8. Start the Development Server

```bash
npm run dev

```

The API will be running at: **http://localhost:8000**

## ✅ Verify Installation

Test the health endpoint:

```bash
curl http://localhost:8000/api/health

```

You should see:

```json
{ "status": "ok", "message": "Server is running" }
```

## 📚 API Endpoints

### **Authentication**

#### Login

```http
POST /api/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}

```

**Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "email": "test@example.com",
    "name": "Test User"
  }
}
```

#### Get Current User

```http
GET /api/me
Authorization: Bearer <token>

```

### **Geolocation**

#### Get IP Geolocation

```http
GET /api/geo/:ip
Authorization: Bearer <token>

```

**Examples:**

- Get specific IP: `GET /api/geo/8.8.8.8`

**Response:**

```json
{
  "ip": "8.8.8.8",
  "city": "Mountain View",
  "region": "California",
  "country": "US",
  "loc": "37.4056,-122.0775",
  "org": "AS15169 Google LLC",
  "postal": "94043",
  "timezone": "America/Los_Angeles"
}
```

#### Get Search History

```http
GET /api/history
Authorization: Bearer <token>

```

#### Delete Single History Item

```http
DELETE /api/history/:id
Authorization: Bearer <token>

```

#### Delete Multiple History Items

```http
POST /api/history/delete-multiple
Authorization: Bearer <token>
Content-Type: application/json

{
  "ids": ["uuid1", "uuid2", "uuid3"]
}

```

## 🗄️ Database Management

### View Database with Prisma Studio

```bash
npx prisma studio
```

Opens a GUI at **http://localhost:5555** to view and edit data.

## 🔨 Available Scripts

```bash
# Development
npm run dev              # Start development server with hot reload

# Build
npm run build           # Compile TypeScript to JavaScript

# Production
npm start               # Run compiled JavaScript (after build)

# Database
npm run prisma:generate # Generate Prisma Client
npm run prisma:migrate  # Run database migrations
npm run prisma:seed     # Seed database with test data
npm run prisma:studio   # Open Prisma Studio GUI

```

## 🐳 Docker Commands

```bash
# Start containers
docker-compose up -d

# Stop containers
docker-compose down

# View logs
docker-compose logs -f postgres

# Restart containers
docker-compose restart

# Stop and remove everything (including data)
docker-compose down -v

```

## 📁 Project Structure

```
geolocation-api/
├── prisma/
│   ├── schema.prisma           # Database schema
│   ├── seed.ts                 # Database seeder
│   └── migrations/             # Migration files (auto-generated)
├── src/
│   ├── config/
│   │   └── database.ts         # Prisma client instance
│   ├── controllers/
│   │   ├── auth.controller.ts  # Login & auth logic
│   │   └── geo.controller.ts   # Geolocation & history logic
│   ├── middleware/
│   │   ├── auth.middleware.ts  # JWT verification
│   │   └── errorHandler.ts     # Global error handler
│   ├── routes/
│   │   ├── auth.routes.ts      # Auth endpoints
│   │   └── geo.routes.ts       # Geo endpoints
│   └── index.ts                # App entry point
├── .env                        # Environment variables (DO NOT COMMIT)
├── .env.example                # Environment template
├── .gitignore
├── docker-compose.yml          # Docker services configuration
├── package.json
├── tsconfig.json
└── README.md

```
