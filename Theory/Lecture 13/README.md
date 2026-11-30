# Lecture 13: Introduction to Databases (SQL vs NoSQL)

**Course:** Backend Development (CSFS3008) — Theory Unit 2  
**Author:** Harshit Singh  
**SAP ID:** 590015972  

---

## 1. Overview
This module explores foundational database engineering:
- **Relational SQL Database:** PostgreSQL student management database with normalized tables, foreign keys, and analytical joins (`student_management.sql`).
- **Document NoSQL Database:** MongoDB equivalent schema with embedded arrays, indexing, and aggregation pipelines (`mongodb_students.js`).
- **Theoretical Comparison:** In-depth trade-off analysis between SQL and NoSQL architectures (`sql-vs-mongodb.md`).
- **PostgreSQL Reference:** CLI cheat sheet and query guide (`postgresql-quick-reference.md`).

## Relational Schema Example

The PostgreSQL implementation uses a junction table to represent student-course enrolments. This resolves the many-to-many relationship while protecting referential integrity.

```sql
CREATE TABLE enrollments (
    enrollment_id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(student_id) ON DELETE CASCADE,
    course_code VARCHAR(20) REFERENCES courses(course_code) ON DELETE CASCADE,
    semester VARCHAR(10) NOT NULL,
    grade VARCHAR(2),
    UNIQUE(student_id, course_code, semester)
);
```

## Learning Outcome

This lecture compares structured relations, keys, and joins with MongoDB documents, embedded data, indexing, and aggregation. The linked SQL and JavaScript files contain the complete implementations.
