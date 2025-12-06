# Digital Bookstore Backend

This is a backend API for a digital bookstore. It allows managing **stores, books, and authors**, uploading **CSV inventory**, and generating **PDF reports** for top books and authors.

---

## Technologies

- Node.js
- Express.js
- Sequelize (ORM)
- PostgreSQL
- Docker & Docker Compose
- Multer (for file uploads)
- PDFKit (for generating PDF reports)

---

## Features


- **CSV-based inventory upload** (`/api/inventory/upload`)
- **PDF reports** for top 5 priciest books and top 5 prolific authors (`/api/store/:id/download-report`)
- Dockerized backend with PostgreSQL database

---

## Project Setup

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd digital-bookstore-backend
