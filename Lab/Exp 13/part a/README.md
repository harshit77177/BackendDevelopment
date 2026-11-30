# Experiment 13 Part A: Express and MongoDB User Management

Course: Backend Development Laboratory<br>
Author: Harshit Singh<br>
SAP ID: 590015972

## Objective

To connect an Express backend to MongoDB using Mongoose, define a user schema, and provide registration, login, and user-listing workflows.

## Features

- MongoDB connection created through Mongoose.
- Unique username and email fields defined in the schema.
- Password policy validation and bcrypt password hashing.
- Registration, login, and user-listing routes.

## Authentication Snippet

This route validates a password, hashes it, and saves the new user. It is taken from `mongoose-demo/server.js`.

```js
if (!strongPasswordPattern.test(password)) {
  return res.status(400).send('Password does not meet the required policy.');
}

const hashedPassword = await bcrypt.hash(password, 12);
const newUser = new User({ username, email, password: hashedPassword });
await newUser.save();
```

## How to Run

```bash
cd mongoose-demo
npm install
node server.js
```

Ensure MongoDB is running and then open `http://localhost:3000`.

## Learning Outcome

The experiment demonstrates document modeling, asynchronous database operations, validation, and safer credential storage in a Node.js backend.
