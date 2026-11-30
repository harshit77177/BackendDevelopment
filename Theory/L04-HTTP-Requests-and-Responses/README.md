# L04: HTTP Requests and Responses

This folder contains tasks 4 through 8 for HTTP responses, templating, Flask routes, and browser developer tools.

## Tasks

- `Task-4-HTML-Responses` - Node.js server returning HTML
- `Task-5-EJS-Templating` - Express app using EJS templates
- `Task-6-Flask-Hello-World` - basic Flask app
- `Task-7-Flask-Routes-JSON-POST` - Flask API with routes, JSON, and POST request handling
- `Task-8-DevTools` - browser DevTools screenshot

## How to Run

For Node.js tasks:

```bash
node server.js
```

For Flask tasks:

```bash
python app.py
```

## Code Reference

Task 7 validates a JSON body before adding a student to the in-memory collection.

```python
student_data = request.get_json(silent=True)
if not student_data:
    return jsonify({'error': 'Request body must contain JSON data'}), 400

new_student = {
    'id': len(students) + 1,
    'name': student_data['name'],
    'course': student_data['course']
}
students.append(new_student)
```

Source file: `Theory/L04-HTTP-Requests-and-Responses/Task-7-Flask-Routes-JSON-POST/app.py`

## Expected Output

The Node tasks return HTML or EJS content on port 3000. The Flask task runs on port 5000 and returns JSON for `GET /students`; a valid `POST /students` request returns the created student with status 201.

## Learning Outcome

The lecture compares native Node responses, Express/EJS rendering, Flask routes, JSON request handling, POST validation, and browser network inspection.
