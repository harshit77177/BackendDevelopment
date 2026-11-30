# Lecture 15: ORM, MongoDB, and Data Validation

**Course:** Backend Development (CSFS3008) — Theory Unit 2  
**Author:** Harshit Singh  
**SAP ID:** 590015972  

---

## 1. Overview
This module explores NoSQL document schema design, Mongoose ORM models, and strict validation:
- **Task 1: Data Modeling (`Task1_Data_Modeling/`):** Trade-off analysis between Embedded vs Referenced document patterns.
- **Task 2: E-Commerce Modeling (`Task2_Ecommerce_Model/`):** Hybrid schema architecture balancing read performance with normalization.
- **Task 3: Mongoose Blog System (`Task3_Mongoose_Blog/`):** Full Mongoose schema with timestamps, virtual properties, and embedded comments.
- **Task 4: Data Validation (`Task4_Data_Validation/`):** Custom validators, regex matching, numeric bounds, and enum constraints.

## Mongoose Schema Example

The blog task uses a Mongoose schema with required fields, a nested comment schema, timestamps, and a virtual property. The snippet below is from `Task3_Mongoose_Blog/blog_model.js`.

```js
const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, minlength: 5 },
  slug: { type: String, lowercase: true, unique: true },
  content: { type: String, required: true },
  comments: [commentSchema],
  published: { type: Boolean, default: false }
}, { timestamps: true });

postSchema.virtual('commentCount').get(function () {
  return this.comments.length;
});
```

## Learning Outcome

The lecture demonstrates when to embed or reference documents, how Mongoose maps schemas to collections, and how validation rules improve data quality before a document is saved.
