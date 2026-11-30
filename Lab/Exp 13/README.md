# Experiment 13: MongoDB and Mongoose

Course: Backend Development Laboratory<br>
Author: Harshit Singh<br>
SAP ID: 590015972

## Objective

To use MongoDB with a Node.js application through Mongoose, model user data with a schema, and implement registration and login routes.

## Included Work

- `part a/mongoose-demo/`: Express application with Mongoose, password hashing, registration, login, and user listing.
- `part a/README.md`: Setup notes for the first part of the experiment.

## Schema Example

The project describes the shape of a user document before it is stored in MongoDB.

```js
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});
```

## How to Run

```bash
cd "part a/mongoose-demo"
npm install
node server.js
```

Start MongoDB locally first, then open `http://localhost:3000`.

## Learning Outcome

This experiment connects Express to a document database, applies schema validation, and shows why passwords should be hashed before being saved.
