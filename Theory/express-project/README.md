# Express Project: Introduction to Express.js

**Course:** Backend Development (CSFS3008) — Theory Unit 3 L25  
**Author:** Harshit Singh  
**SAP ID:** 590015972  

---

## 1. Overview
A clean, modular **Express.js** starter boilerplate demonstrating:
- JSON request parsing (`express.json()`).
- Custom logging middleware.
- RESTful endpoints (`GET /api/items`, `POST /api/items`).
- Centralized error-handling middleware.

---

## 2. How to Run
```bash
cd "Theory/express-project"
npm install
node app.js
```
Open `http://localhost:3000/` in browser or Postman.

## 3. Implementation Snippet

The project validates the request body before adding a new in-memory item.

```javascript
app.post('/api/items', (req, res) => {
  const { name, status } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });

  const newItem = { id: items.length + 1, name, status: status || 'pending' };
  items.push(newItem);
  res.status(201).json(newItem);
});
```

Source file: `Theory/express-project/app.js`

## 4. Expected Output

Opening `/` returns API information and the available endpoints. `GET /api/items` returns the current items, and a valid `POST /api/items` request returns the newly created item with HTTP status 201.

## 5. Learning Outcome

This practical introduces Express middleware, JSON parsing, route handlers, basic validation, REST-style status codes, and centralized error handling.
