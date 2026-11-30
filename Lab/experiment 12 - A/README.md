# Experiment 12 - A: Express.js MVC Web Application with EJS View Templating

**Course:** Backend Development Laboratory (CSFS3008P)  
**Author:** Harshit Singh  
**SAP ID:** 590015972  

---

## 1. Objective
To familiarize with server-side scripting using Node.js, npm, Express.js, nodemon, and EJS dynamic view templating.

## 2. Features
- Multi-route Express application (`/`, `/users`, `/profile`, `/register`, `/results`, `/timetable`).
- Dynamic server-side rendering using Embedded JavaScript (`EJS`) templates.
- Parameter handling and request body parsing.

## 3. How to Run
```bash
npm install
node app.js
```
Open `http://localhost:3000/` in your browser.

## 4. Route Example

The Express application defines simple response routes before rendering EJS views. This is taken from `app.js`.

```javascript
app.get('/json', (req, res) => {
  res.json({
    message: 'This is JSON response',
    status: 'success',
    data: { name: 'Student', course: 'Backend Development' }
  });
});
```

Source file: `Lab/experiment 12 - A/app.js`

## 5. Expected Output

The running server responds on port 3000. Opening `/`, `/text`, `/html`, or `/json` shows the corresponding response, while EJS routes such as `/home` and `/users` render dynamic pages.

## 6. Learning Outcome

This exercise shows how Express maps routes to handlers, accepts request data, returns JSON or HTML, and renders server-side EJS templates.
