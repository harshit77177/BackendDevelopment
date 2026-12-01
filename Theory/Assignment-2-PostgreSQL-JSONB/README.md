# Assignment 2: PostgreSQL as SQL + NoSQL: Working with JSONB

**Course:** Backend Development  
**Author:** Harshit Singh  
**SAP ID:** 590015972  

---

## Project Overview
This repository contains the complete implementation and theoretical analysis for **Assignment 2: PostgreSQL as SQL + NoSQL (Working with JSONB)**.

## Contents
1. **[solution.sql](solution.sql):** Complete PostgreSQL SQL script covering:
   - Task 1: Hybrid schema creation (`products` with fixed SQL columns and dynamic `attributes JSONB`).
   - Task 2: Data population across 4 distinct categories (Books, Laptops, Accessories, Smartphones).
   - Task 3: Category-specific attribute filtering using `->>` and explicit type casting.
   - Task 4: JSONB containment query using `@>`.
   - Task 5: Dynamic document updates using `||` concatenation without schema alterations.
   - Task 6: GIN indexing (`CREATE INDEX USING GIN`) and `EXPLAIN ANALYZE` benchmarks.
2. **[mongo_comparison.js](mongo_comparison.js):** Equivalent MongoDB (`mongosh`) implementation, including document ingestion, filtering, indexing, and syntax comparisons.
3. **[Assignment 2 report](../590015972_assignment2.md):** Written responses and the JSONB implementation report.

## Core JSONB Example

The project keeps fixed fields in normal SQL columns while category-specific values remain in the `attributes` JSONB document.

```sql
CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    attributes JSONB
);

SELECT name, price, (attributes ->> 'ram_gb')::int AS ram_gb
FROM products
WHERE category = 'laptop'
  AND (attributes ->> 'ram_gb')::int >= 16;
```

## Output

<img width="1055" height="507" alt="image" src="https://github.com/user-attachments/assets/456af6dc-ca53-4d42-b02e-a656db154607" />

## Learning Points

- JSONB provides flexible attributes without changing the table schema for every product category.
- The `->>` operator extracts a JSON value as text; it can then be cast for numeric comparisons.
- The assignment also demonstrates containment queries, JSONB updates, and a MongoDB comparison using the accompanying source files.
