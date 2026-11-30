# L01: Node.js Basics

This folder contains the first three Node.js practice tasks.

## Tasks

- `Task-1-Hello-World` - basic Node.js HTTP server
- `Task-2-Multiple-Routes` - server with multiple routes
- `Task-3-JSON-Data` - server returning JSON data

## How to Run

Open any task folder and run:

```bash
node server.js
```

Then visit `http://localhost:3000` in the browser.

## Code Reference

Task 2 demonstrates route selection with Node's built-in `http` module.

```javascript
if (req.url === '/about' && req.method === 'GET') {
  res.writeHead(200);
  return res.end('This is the about page.');
}

res.writeHead(404);
res.end('Page not found.');
```

Source file: `Theory/L01-Node.js-Basics/Task-2-Multiple-Routes/server.js`

## Expected Output

The server starts on port 3000. Visiting `/`, `/about`, `/contact`, or `/services` returns the matching plain-text response; an unknown URL returns a 404 response.

## Learning Outcome

These tasks introduce Node.js modules, HTTP server creation, URL-based routing, status codes, and JSON response basics.
