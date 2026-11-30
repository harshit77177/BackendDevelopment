# Backend Development

**Author:** Harshit Singh  
**SAP ID:** 590015972  
**Programme:** B.Tech CSE — Backend Development Specialization  
**Repository:** [https://github.com/harshit77177/BackendDevelopment](https://github.com/harshit77177/BackendDevelopment)  
**Published Portfolio:** [https://harshit77177.github.io/BackendDevelopment/](https://harshit77177.github.io/BackendDevelopment/)

---

## Repository Structure & Overview

This repository documents the complete coursework, practical experiments, lecture demonstrations, and standalone evaluated assignments for Backend Development. It covers runtime environments (Node.js, Python), web application frameworks (Express, FastAPI, Django, Flask), persistent storage (PostgreSQL, MongoDB, SQLite), and DevOps tools (Docker, Docker Compose).

---

## 1. Assignments

### Assignment 1: Notes Manager
- **Directory:** [`Theory/Assignment-1-Notes-Manager`](Theory/Assignment-1-Notes-Manager/README.md)
- **Tech Stack:** HTML5, CSS3, JavaScript (ES6+), Web Storage API (`localStorage`)
- **Key Concepts:** Client-side state synchronization, JSON serialization/deserialization, live task filtering (All, Pending, Completed), dynamic in-place note editing and deletions.

#### Real Implementation Snippet (`Theory/Assignment-1-Notes-Manager/script.js` / `index.html`):
The core persistence engine reads and writes serialized state into `localStorage` and maintains UI synchronicity:

```javascript
const STORAGE_KEY = 'assignment1NotesManager';

// Reads and parses JSON notes array safely from localStorage
function getNotes() {
  const json = localStorage.getItem(STORAGE_KEY);
  if (!json) return [];
  try {
    return JSON.parse(json);
  } catch (err) {
    console.error('Failed to parse notes from storage:', err);
    return [];
  }
}

// Persists updated notes array to browser storage
function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

// Toggles completion status and triggers reactive UI re-render
function toggleNoteStatus(noteId) {
  const notes = getNotes();
  const note = notes.find(n => n.id === noteId);
  if (note) {
    note.completed = !note.completed;
    saveNotes(notes);
    renderNotes();
  }
}
```

---

### Assignment 2: PostgreSQL as SQL + NoSQL (Working with JSONB)
- **Directory:** [`Theory/Assignment-2-PostgreSQL-JSONB`](Theory/Assignment-2-PostgreSQL-JSONB/README.md)
- **Report & Analysis:** [`Theory/590015972_assignment2.md`](Theory/590015972_assignment2.md)
- **Tech Stack:** PostgreSQL 15+, MongoDB 7.x (`mongosh`), SQL, GIN Indexes
- **Key Concepts:** Hybrid schema modeling combining rigid relational columns with dynamic semi-structured JSONB documents, Generalized Inverted Indexing (`GIN`), JSON path extraction (`->`, `->>`), containment operators (`@>`), dynamic document updates (`||`), and performance benchmarking (`EXPLAIN ANALYZE`).

#### Real Implementation Snippet (`Theory/Assignment-2-PostgreSQL-JSONB/solution.sql`):
Hybrid relational/document schema creation, index tuning, and containment queries:

```sql
-- 1. Hybrid Table: Fixed SQL columns + Dynamic attributes JSONB
CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    attributes JSONB
);

-- 2. GIN Index for rapid inverted-index lookup on nested JSON keys
CREATE INDEX idx_products_attributes_gin ON products USING GIN (attributes);

-- 3. Attribute extraction with type casting for numeric evaluations
SELECT name, price, (attributes ->> 'ram_gb')::int AS ram_gb
FROM products
WHERE category = 'laptop'
  AND (attributes ->> 'ram_gb')::int >= 16;

-- 4. JSONB Containment query utilizing GIN index
SELECT name, price, attributes
FROM products
WHERE attributes @> '{"brand": "Apple"}';

-- 5. Non-destructive dynamic document extension using the concatenation operator
UPDATE products
SET attributes = attributes || '{"os": "macOS Sequoia", "warranty_years": 3}'::jsonb
WHERE name = 'MacBook Pro 14';
```

---

## 2. Featured Project

### Eisenhower Matrix To-Do List
- **Directory:** [`Lab/Lab Evaluation 01`](Lab/Lab%20Evaluation%2001/README.md)
- **Tech Stack:** Node.js, Express.js, PostgreSQL (`pg` pool), EJS Templating, CSS Grid
- **Overview:** A full-stack web application designed for task prioritization based on the Eisenhower decision framework. Tasks are partitioned into 4 distinct quadrants: *Do First*, *Schedule*, *Delegate*, and *Eliminate*.

#### Real Implementation Snippet (`Lab/Lab Evaluation 01/src/routes/tasks.js`):
Categorization routing logic grouping active tasks by urgency and importance flags:

```javascript
// Partition tasks across Eisenhower decision quadrants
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

    res.render('index', { matrix, title: 'Eisenhower Priority Matrix' });
  } catch (err) {
    console.error('Database query error:', err);
    res.status(500).send('Database connection error');
  }
});
```

---

## 3. Laboratory Experiments

- **[Exp 1](Lab/Exp%201/README.md)** ([Report](Lab/Exp%201/README.md)): Introductory HTML work and its accompanying report.
- **[Exp 5](Lab/Exp%205/README.md)** ([Report](Lab/Exp%205/README.md)): JavaScript exercises covering arrays, objects, functions, and a browser-based library utility.
- **[Experiment 07](Lab/Experiment%2007/README.md)** ([Report](Lab/Experiment%2007/README.md)): ES6 practice: scoped declarations, arrows, template strings, destructuring, spread/rest, defaults, classes, modules, and async flows.
- **[Experiment 08](Lab/Experiment%2008/README.md)** ([Report](Lab/Experiment%2008/README.md)): DOM selection and updates, styling and traversal, events, bubbling, delegation, and an interactive task list.
- **[Experiment 09](Lab/Experiment%2009/README.md)** ([Report](Lab/Experiment%2009/README.md)): AJAX examples that consume HTML, XML, and JSON through Fetch, DOMParser, and partial-page updates.
- **[Experiment 10](Lab/Experiment%2010/README.md)** ([Report](Lab/Experiment%2010/README.md)): jQuery selectors, style changes, effects, animations, and asynchronous retrieval with `$.ajax` and `$.getJSON`.
- **[Experiment 11](Lab/Experiment%2011/README.md)** ([Report](Lab/Experiment%2011/README.md)): Academic portal using HTML, CSS, JavaScript, and AJAX with JSON/XML switching, client-side filtering, and on-demand course data.
- **[Experiment 12 - A](Lab/experiment%2012%20-%20A/README.md)** ([Report](Lab/experiment%2012%20-%20A/README.md)): Express MVC application rendered with EJS for home, users, profile, registration, results, and timetable pages.
- **[Experiment 12 - B](Lab/experiment%2012-B/README.md)** ([Report](Lab/experiment%2012-B/README.md)): Express demonstrations for cookies and sessions together with a stateful Todo application.
- **[Exp 12](Lab/Exp%2012/Report.md)** ([Report](Lab/Exp%2012/Report.md)): Existing Experiment 12 submission report.
- **[Experiment 13 - A](Lab/experiment%2013%20a/README.md)** ([Report](Lab/experiment%2013%20a/README.md)): Express and MongoDB/Mongoose user-management system featuring schema design, CRUD, sign-up, and login.
- **[Exp 13](Lab/Exp%2013/README.md)** ([Report](Lab/Exp%2013/README.md)): Existing Experiment 13 submission.
- **[Experiment 15 - Django Todo App v1 Basic](Lab/Experiment%2015%20-%20Django%20Todo%20App%20v1%20Basic/README.md)** ([Report](Lab/Experiment%2015%20-%20Django%20Todo%20App%20v1%20Basic/README.md)): A database-backed Django Todo project using the MVT pattern, SQLite, reusable templates, and static assets.
- **[Lab Evaluation 01](Lab/Lab%20Evaluation%2001/README.md)** ([Report](Lab/Lab%20Evaluation%2001/README.md)): Eisenhower-matrix Todo site with Node, Express, EJS, PostgreSQL, task categorization, search, and CRUD.

---

## 4. Theory Lectures & Modules

- **[L01-Node.js-Basics](Theory/L01-Node.js-Basics/README.md)** ([Report](Theory/L01-Node.js-Basics/README.md)): Plain Node HTTP server, multiple routing, and REST-like JSON endpoints.
- **[L04-HTTP-Requests-and-Responses](Theory/L04-HTTP-Requests-and-Responses/README.md)** ([Report](Theory/L04-HTTP-Requests-and-Responses/README.md)): Native HTTP server returning styled HTML, dynamic EJS views, starter Flask app, Flask JSON POST API, and browser DevTools network inspection.
- **[L05-RESTful-APIs-FastAPI](Theory/L05-RESTful-APIs-FastAPI/README.md)** ([Report](Theory/L05-RESTful-APIs-FastAPI/README.md)): FastAPI REST APIs for student and course management with Pydantic validation and Uvicorn.
- **[L06-Session-Control](Theory/L06-Session-Control/README.md)** ([Report](Theory/L06-Session-Control/README.md)): Express implementations of sessions, cookies, and query strings.
- **[L07-Web-Storage](Theory/L07-Web-Storage/README.md)** ([Report](Theory/L07-Web-Storage/README.md)): `localStorage`, `sessionStorage`, JSON conversion, and a hands-on Notes web app.
- **[Lecture 8](Theory/Lecture%208/README.md)** ([Report](Theory/Lecture%208/README.md)): Server-side rendering and static-page delivery using Express/EJS and FastAPI/Jinja2.
- **[Lecture 13](Theory/Lecture%2013/README.md)** ([Report](Theory/Lecture%2013/README.md)): PostgreSQL and MongoDB foundations, student schemas, queries, and relational-vs-NoSQL comparison.
- **[Lecture 14](Theory/Lecture%2014/README.md)** ([Report](Theory/Lecture%2014/README.md)): Library database modeling and order normalization through 1NF, 2NF, and 3NF.
- **[Lecture 15](Theory/Lecture%2015/README.md)** ([Report](Theory/Lecture%2015/README.md)): MongoDB modeling choices, Mongoose schemas, virtuals, and validation practices.
- **[Lecture 26](Theory/Lecture%2026/README.md)** ([Report](Theory/Lecture%2026/README.md)): Django student-management API with REST endpoints, migrations, and SQLite.
- **[docker-bind](Theory/docker-bind/README.md)** ([Report](Theory/docker-bind/README.md)): Docker bind-mount exercise showing immediate host-to-container file synchronization.
- **[docker-build](Theory/docker-build/README.md)** ([Report](Theory/docker-build/README.md)): Nginx image assembled with a custom Dockerfile and orchestrated with Docker Compose.
- **[express-project](Theory/express-project/README.md)** ([Report](Theory/express-project/README.md)): Standalone Express setup with logging middleware and REST endpoints.

---

## Published Site

The GitHub Pages website for this Backend Development coursework is available at:  
👉 **[https://harshit77177.github.io/BackendDevelopment/](https://harshit77177.github.io/BackendDevelopment/)**

The site provides direct navigation to all Theory materials, Lab experiments, assignments, and backend projects maintained in this repository.
