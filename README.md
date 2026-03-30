# RAI News — Sample Client Website

A mock news website demonstrating the RAI recommendation engine. Users log in, browse 500 articles across 9 categories, and get personalised recommendations based on reading history.

## Stack

- **Frontend:** React 18 + Vite + React Router
- **Backend:** FastAPI (Python)
- **Database:** PostgreSQL
- **ORM:** SQLAlchemy

---

## Setup & Run (Windows)

### 1. PostgreSQL

Install PostgreSQL from https://www.postgresql.org/download/windows/

Then create the database (via psql or pgAdmin):
```sql
CREATE DATABASE rai_news;
```

### 2. Backend

```powershell
cd backend
pip install -r requirements.txt
$env:DATABASE_URL = "postgresql://postgres:YOUR_PASSWORD@localhost:5432/rai_news"
python -m uvicorn main:app --reload --port 8000
```

### 3. Seed articles (separate terminal, after backend is running)

```powershell
cd backend
python seed.py
```

### 4. Frontend (separate terminal)

```powershell
cd frontend
npm install
npm run dev
```

Open **http://localhost:3000**

---

## Usage

- **Login:** enter any username — no password required
- **Home:** browse 20 random articles, filter by category, click Load more
- **Article:** reading an article automatically logs an interaction
- **For You:** personalised recommendations based on your reading history

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/login` | Login with `{ user_id }` |
| GET | `/api/articles` | List articles (`limit`, `offset`, `category`) |
| GET | `/api/articles/{id}` | Single article |
| POST | `/api/interactions` | Log a reading interaction |
| GET | `/api/recommendations?user_id=X` | Personalised recommendations |
| GET | `/api/health` | Health check |
