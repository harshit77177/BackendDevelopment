# Backend Development Portfolio

**Author:** Harshit Singh  
**SAP ID:** 590015972  
**Programme:** B.Tech Computer Science & Engineering (Backend Development Specialization)  
**Live Showcase:** [https://harshit77177.github.io/BackendDevelopment/](https://harshit77177.github.io/BackendDevelopment/)  
**Repository:** [https://github.com/harshit77177/BackendDevelopment](https://github.com/harshit77177/BackendDevelopment)

---

## Overview

This repository represents an exhaustive engineering portfolio covering server-side programming, database architecture, container orchestration, and full-stack web applications. It documents progressive mastery across Node.js runtime environments, Express.js middleware ecosystems, Python FastAPI/Django services, relational (PostgreSQL) and document (MongoDB) databases, and Docker-driven continuous environments.

Every experiment and theory module contains concrete source code, modular configurations, and comprehensive technical write-ups.

---

## Architecture & Technology Stack

| Domain | Technologies & Libraries | Primary Implementations |
| :--- | :--- | :--- |
| **Runtimes & Frameworks** | Node.js, Express.js, Python 3.x, FastAPI, Django, Flask | RESTful APIs, MVC architectural patterns, SSR applications |
| **Templating & UI** | EJS (Embedded JavaScript), Jinja2, HTML5/CSS3 Grid & Flexbox, jQuery | Server-rendered dashboards, academic portal, dynamic DOM tools |
| **Databases & ORM** | PostgreSQL 15+, MongoDB 7.x, Mongoose, SQLite3, `pg` Pool | Hybrid JSONB schemas, GIN indexing, document schemas, normalized tables |
| **State & Security** | `express-session`, `cookie-parser`, `bcrypt`, Web Storage API | Session fixation protection, cookie flags (`httpOnly`, `sameSite`), JWT/auth |
| **DevOps & Containers** | Docker, Docker Compose, Volume Bind Mounts, Uvicorn, Nodemon | Hot-reloading dev environments, multi-stage Nginx builds |

---

## Repository Index & Deliverables

### 1. Laboratory Experiments (`/Lab`)

| Index | Title & Topic | Architectural Highlights | Source & Documentation |
| :---: | :--- | :--- | :---: |
| **01** | HTML Structure & Semantics | Semantic document hierarchy, tabular layouts, accessible forms | [Code](Lab/Exp%201) · [Report](Lab/Exp%201/README.md) |
| **05** | JavaScript Collections | Object prototypes, higher-order functions (`map`, `filter`, `reduce`) | [Code](Lab/Exp%205) · [Report](Lab/Exp%205/README.md) |
| **07** | Modern ES6+ Architecture | Lexical scoping (`let`/`const`), async/await, destructured modules | [Code](Lab/Experiment%2007) · [Report](Lab/Experiment%2007/README.md) |
| **08** | DOM Traversal & Events | Event delegation, bubble phases, interactive dynamic task manager | [Code](Lab/Experiment%2008) · [Report](Lab/Experiment%2008/README.md) |
| **09** | Asynchronous Fetch & AJAX | Multi-format data consumption (JSON, XML via `DOMParser`, text) | [Code](Lab/Experiment%2009) · [Report](Lab/Experiment%2009/README.md) |
| **10** | jQuery DOM & Async Workflows | Cross-browser DOM abstractions, animation queues, `$.ajax` calls | [Code](Lab/Experiment%2010) · [Report](Lab/Experiment%2010/README.md) |
| **11** | Academic Course Portal | Dual format (JSON/XML) parser, reactive client filtering, dynamic tabs | [Code](Lab/Experiment%2011) · [Report](Lab/Experiment%2011/README.md) |
| **12A** | Express MVC Architecture | Modular controllers, centralized routes, shared EJS layouts | [Code](Lab/experiment%2012%20-%20A) · [Report](Lab/experiment%2012%20-%20A/README.md) |
| **12B** | Cookies & Session Engine | Signed cookies, session store lifecycles, stateful Todo application | [Code](Lab/experiment%2012-B) · [Report](Lab/experiment%2012-B/README.md) |
| **13A** | MongoDB & Mongoose User Auth | Schema validations, pre-save middleware, CRUD REST services | [Code](Lab/experiment%2013%20a) · [Report](Lab/experiment%2013%20a/README.md) |
| **15** | Django Todo MVT Platform | Django ORM, SQLite engine, CSRF verification, dynamic template tags | [Code](Lab/Experiment%2015%20-%20Django%20Todo%20App%20v1%20Basic) · [Report](Lab/Experiment%2015%20-%20Django%20Todo%20App%20v1%20Basic/README.md) |
| **P01** | **Eisenhower Matrix Task Engine** | Full-stack priority engine: Node/Express, PostgreSQL, 4-quadrant layout | [Code](Lab/Lab%20Evaluation%2001) · [Report](Lab/Lab%20Evaluation%2001/README.md) |

---

### 2. Theory Modules & Lectures (`/Theory`)

| Code | Topic | Description & Core Concepts | Links |
| :---: | :--- | :--- | :---: |
| **L01** | Node.js Foundations | Native HTTP module, low-level routing, non-blocking I/O operations | [Folder](Theory/L01-Node.js-Basics) |
| **L04** | HTTP Mechanics & Flask | Protocol inspect, MIME types, custom headers, Flask REST endpoints | [Folder](Theory/L04-HTTP-Requests-and-Responses) |
| **L05** | FastAPI REST Framework | Type hints, schema validation via Pydantic, Swagger OpenAPI auto-docs | [Folder](Theory/L05-RESTful-APIs-FastAPI) |
| **L06** | Session Security | Cookie flags (`HttpOnly`, `SameSite`, `Secure`), session store synchronization | [Folder](Theory/L06-Session-Control) |
| **L07** | Client Storage Systems | Synchronous `localStorage` & `sessionStorage` boundaries, serialization | [Folder](Theory/L07-Web-Storage) |
| **L08** | Server-Side Rendering | Express/EJS vs FastAPI/Jinja2 architectural benchmarks | [Folder](Theory/Lecture%208) |
| **L13** | SQL vs NoSQL Paradigms | Relational constraints (ACID) vs MongoDB flexible document trees | [Folder](Theory/Lecture%2013) |
| **L14** | Database Normalization | Eliminating insert/update anomalies across 1NF, 2NF, and 3NF designs | [Folder](Theory/Lecture%2014) |
| **L15** | Advanced Mongoose Design | Embedded documents vs referenced `ObjectId` associations, virtuals | [Folder](Theory/Lecture%2015) |
| **L26** | Django Enterprise API | Django REST framework principles, migrations, model relations | [Folder](Theory/Lecture%2026) |
| **DB** | Docker Bind Mounts | Zero-downtime container volume syncing for live development | [Folder](Theory/docker-bind) |
| **DI** | Docker Image Construction | Multi-stage Dockerfile design, Nginx configuration, Docker Compose | [Folder](Theory/docker-build) |
| **EX** | Express Modular Engine | Custom middleware chaining, error boundary interceptors | [Folder](Theory/express-project) |

---

### 3. Evaluated Assignments (`/Theory/Assignment-*`)

#### **Assignment 1 — Interactive Notes Manager (`Theory/Assignment-1-Notes-Manager`)**
- In-browser persistent note taking suite utilizing the browser's Web Storage API.
- Live filtering (Pending vs Completed), inline title and note body editing, search indexing.
- Direct JSON serialization maintaining data integrity across browser sessions.

#### **Assignment 2 — PostgreSQL as SQL + NoSQL: Working with JSONB (`Theory/Assignment-2-PostgreSQL-JSONB`)**
- Hybrid schema engineering uniting structured SQL transactional fields with semi-structured `JSONB` document attributes.
- GIN (Generalized Inverted Index) indexing optimization with query cost analysis (`EXPLAIN ANALYZE`).
- Deep attribute filtering with `->>` extraction and `@>` containment operators.
- Side-by-side performance and syntax benchmark against native MongoDB (`mongosh`).

---

## Production Code Snippets (From Codebase)

### 1. Hybrid Relational + Document Architecture (PostgreSQL JSONB)
*File: `Theory/Assignment-2-PostgreSQL-JSONB/solution.sql`*

Demonstrating dual-paradigm data modeling: fixed transactional columns with polymorphic document attributes queried using GIN indexes:

```sql
-- Hybrid table structure
CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    attributes JSONB
);

-- Fast containment query leveraging Generalized Inverted Index (GIN)
CREATE INDEX idx_products_attributes_gin ON products USING GIN (attributes);

-- Deep attribute filtering with type casting
SELECT name, price, (attributes ->> 'ram_gb')::int AS ram_gb
FROM products
WHERE category = 'laptop'
  AND (attributes ->> 'ram_gb')::int >= 16;

-- Atomic JSONB document extension without schema alteration
UPDATE products
SET attributes = attributes || '{"os": "macOS Sequoia", "warranty_years": 3}'::jsonb
WHERE name = 'MacBook Pro 14';
```

---

### 2. Full-Stack Quadrant Prioritization (Eisenhower Matrix)
*File: `Lab/Lab Evaluation 01/src/routes/tasks.js`*

Real-world categorization routing dividing database records into an actionable decision matrix:

```javascript
// Partition tasks across urgency and importance metrics
router.get('/', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM tasks ORDER BY due_date ASC');
    const allTasks = result.rows;

    const matrix = {
      q1_do: allTasks.filter(t => t.is_urgent && t.is_important && !t.is_completed),
      q2_schedule: allTasks.filter(t => !t.is_urgent && t.is_important && !t.is_completed),
      q3_delegate: allTasks.filter(t => t.is_urgent && !t.is_important && !t.is_completed),
      q4_eliminate: allTasks.filter(t => !t.is_urgent && !t.is_important && !t.is_completed),
      completed: allTasks.filter(t => t.is_completed)
    };

    res.render('index', { matrix, title: 'Eisenhower Priority Dashboard' });
  } catch (err) {
    console.error('Error fetching tasks:', err);
    res.status(500).send('Internal Server Error');
  }
});
```

---

### 3. FastAPI RESTful Endpoints with Pydantic Validation
*File: `Theory/L05-RESTful-APIs-FastAPI/main.py`*

Type-safe, self-documenting REST controller with structured exception handling:

```python
from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel, Field
from typing import Optional, List

app = FastAPI(title="Student Management API", version="1.0.0")

class Student(BaseModel):
    id: int
    name: str = Field(..., min_length=2, max_length=50)
    course: str
    gpa: float = Field(..., ge=0.0, le=10.0)

db: List[Student] = []

@app.post("/students", status_code=status.HTTP_201_CREATED, response_model=Student)
def create_student(student: Student):
    for existing in db:
        if existing.id == student.id:
            raise HTTPException(status_code=400, detail="Student ID already exists")
    db.append(student)
    return student

@app.get("/students/{student_id}", response_model=Student)
def get_student(student_id: int):
    student = next((s for s in db if s.id == student_id), None)
    if not student:
        raise HTTPException(status_code=404, detail="Student record not found")
    return student
```

---

### 4. Enterprise Mongoose Document Schema & Pre-Save Middleware
*File: `Lab/experiment 13 a/models/User.js`*

Data integrity, unique constraints, and regex email validation:

```javascript
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'User name is mandatory'],
    trim: true,
    minlength: 2
  },
  email: {
    type: String,
    required: [true, 'Email address is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email']
  },
  role: {
    type: String,
    enum: ['student', 'instructor', 'admin'],
    default: 'student'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
```

---

### 5. Persistent Local Storage Client Architecture
*File: `Theory/Assignment-1-Notes-Manager/script.js`*

Synchronous storage abstraction with JSON serialization:

```javascript
const STORAGE_KEY = 'assignment1NotesManager';

function getNotes() {
  const json = localStorage.getItem(STORAGE_KEY);
  if (!json) return [];
  try {
    return JSON.parse(json);
  } catch (e) {
    console.error('Storage corrupt, resetting store:', e);
    return [];
  }
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function toggleNoteStatus(noteId) {
  const notes = getNotes();
  const target = notes.find(n => n.id === noteId);
  if (target) {
    target.completed = !target.completed;
    saveNotes(notes);
    renderNotesList();
  }
}
```

---

## Local Development & Execution Guide

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **Python**: v3.10+ with `pip`
- **PostgreSQL**: v14+ / **MongoDB**: v6+
- **Docker & Docker Compose**: (Optional, for containerized services)

### Running Node.js Practicals (e.g. Lab 12 / Eisenhower Task App)
```bash
# Navigate to the target module
cd "Lab/Lab Evaluation 01"

# Install project dependencies
npm install

# Configure environment variables (.env)
# DATABASE_URL=postgres://user:password@localhost:5432/taskdb
# PORT=3000

# Start server with hot-reload
npm run dev
```

### Running FastAPI Services
```bash
cd "Theory/L05-RESTful-APIs-FastAPI"
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
# OpenAPI Swagger docs available at: http://localhost:8000/docs
```

### Running Docker Environments
```bash
cd "Theory/docker-build"
docker compose up --build
```

---

## Author Contact

- **Harshit Singh**
- **SAP ID:** 590015972
- **GitHub:** [@harshit77177](https://github.com/harshit77177)
- **Course Portfolio:** [https://harshit77177.github.io/BackendDevelopment/](https://harshit77177.github.io/BackendDevelopment/)
