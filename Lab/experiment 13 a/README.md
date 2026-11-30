# Experiment 13 - A: Express.js & MongoDB / Mongoose User Management System

**Course:** Backend Development Laboratory (CSFS3008P)  
**Author:** Harshit Singh  
**SAP ID:** 590015972  

---

## 1. Objective
To connect a Node.js/Express.js backend to a MongoDB database using the Mongoose ODM, design user schemas, and implement full user registration and authentication workflows.

## 2. Features
- MongoDB database connection handling via Mongoose.
- User schema definition with validation rules.
- RESTful routes for user registration, login, and profile lookup.

## 3. How to Run
```bash
npm install
node server.js
```

## 4. Schema and Login Example

The user schema defines required unique fields. The server checks a stored bcrypt hash during login instead of comparing an unprotected password.

```javascript
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

if (!(await bcrypt.compare(password, user.password))) {
  return res.status(401).send(resultPage('Login error', 'Incorrect password.'));
}
```

Source file: `Lab/experiment 13 a/server.js`

## 5. Expected Output

After MongoDB is running, the browser opens a registration and login interface at `http://localhost:3000`. A valid registration creates a user document; login verifies the stored password hash.

## 6. Learning Outcome

The experiment uses Mongoose for document modeling, Express for routes, and bcrypt for safer password storage and comparison.
