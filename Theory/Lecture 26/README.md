# Lecture 26: Django Student Management System API

**Course:** Backend Development (CSFS3008) — Theory Unit 3 L26  
**Author:** Harshit Singh  
**SAP ID:** 590015972  

---

## 1. Overview
This experiment implements a RESTful Student Management API using the **Django Framework** and SQLite:
- `models.py`: Strongly typed `Student` model with roll numbers, GPA, and timestamps.
- `views.py`: JSON response views handling student listing, detail view, and JSON payload creation.
- `urls.py`: Dispatched under `/api/students/`.

---

## 2. API Endpoints
- `GET /api/students/`: Retrieve all enrolled student records.
- `POST /api/students/create/`: Create a new student from JSON request body.
- `GET /api/students/<id>/`: Retrieve single student record by ID.

---

## 3. How to Run
```bash
cd "Theory/Lecture 26/student_system"
py manage.py migrate
py manage.py runserver
```
Visit `http://127.0.0.1:8000/api/students/` in your browser or Postman.

## 4. Model and View Snippet

The `Student` model defines the stored fields, while the view returns the saved record as JSON after a successful POST request.

```python
class Student(models.Model):
    name = models.CharField(max_length=100)
    roll_number = models.CharField(max_length=20, unique=True)
    email = models.EmailField(unique=True)
    gpa = models.DecimalField(max_digits=4, decimal_places=2, default=0.0)

student = Student.objects.create(
    name=data.get('name'),
    roll_number=data.get('roll_number'),
    email=data.get('email')
)
return JsonResponse({'status': 'created', 'id': student.id}, status=201)
```

Source files: `Theory/Lecture 26/student_system/students/models.py` and `Theory/Lecture 26/student_system/students/views.py`

## 5. Expected Output

After migrations, `GET /api/students/` returns a JSON list and count. Sending valid JSON to `POST /api/students/create/` creates a row in SQLite and returns a JSON response with status 201.

## 6. Learning Outcome

This implementation demonstrates Django models, migrations, JSON views, HTTP method handling, SQLite persistence, and REST endpoint design.
