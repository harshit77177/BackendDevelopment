# Lecture 14: Database Schema Design and Normalization

**Course:** Backend Development (CSFS3008) — Theory Unit 2  
**Author:** Harshit Singh  
**SAP ID:** 590015972  

---

## 1. Overview
This module demonstrates rigorous relational schema modeling and normal form decomposition:
1. **Library Management Schema (`library_schema.sql`):** Fully constrained relational design with publishers, authors, books, members, and loan transactions.
2. **Entity-Relationship Architecture (`library_er_diagram.md`):** Conceptual entity relationships and cardinalities.
3. **Hands-on Normalization (`normalized_orders.sql`):** Step-by-step resolution of raw unnormalized orders through 1NF, 2NF, and 3NF.
4. **Theory Documentation (`order_normalization.md`):** Complete guide on functional dependencies and anomaly prevention.

## Normalization Example

The normalization exercise separates customer details, order details, and item details so they are stored once and linked through keys.

```sql
CREATE TABLE orders_3nf (
    order_id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES customers_3nf(customer_id),
    order_date DATE DEFAULT CURRENT_DATE
);

CREATE TABLE order_items_3nf (
    order_id INT REFERENCES orders_3nf(order_id) ON DELETE CASCADE,
    item_id INT REFERENCES items_3nf(item_id),
    quantity INT NOT NULL,
    PRIMARY KEY (order_id, item_id)
);
```

## Learning Outcome

The work shows how moving from an unnormalised order record to 1NF, 2NF, and 3NF reduces repetition and prevents update, insertion, and deletion anomalies.
