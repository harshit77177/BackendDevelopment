# Experiment 13 - A: Express.js & MongoDB / Mongoose User Management System

**Course:** Backend Development Laboratory (CSFS3008P)  
**Author:** Harshit Singh  
**SAP ID:** 590015972  


## 1. Aim

To create a basic server-side user management application where users can register, log in, and view stored user information. The application uses Express for handling requests and MongoDB with Mongoose for storing and retrieving user records.

## 2. Learning objectives

- Create an Express server and work with GET and POST routes.
- Handle JSON and form data submitted by users.
- Create a Mongoose schema and model for storing user information.
- Connect a Node.js application with MongoDB.
- Save and retrieve documents using Mongoose.
- Handle duplicate-user, login, and database errors.
- Generate HTML responses using data received from MongoDB.
- Understand the difference between basic login functionality and secure production authentication.

## 3. Tools, dependencies, and files

- **Node.js** runs JavaScript on the server side.
- **Express 5** is used for routing, middleware, HTTP requests, and responses.
- **MongoDB** stores user information inside the local `userdb` database.
- **Mongoose** provides the connection between the application and MongoDB and defines the user model.
- **npm** is used to install the required project dependencies.
- `server.js` contains the MongoDB connection, schema, routes, and server startup code.
- `package.json` contains the Express and Mongoose dependencies.
- `package-lock.json` stores the exact versions of installed dependencies.

## 4. Database connection and request parsing

Before defining the routes, the Express application uses two middleware functions:

- `express.json()` processes request data sent in JSON format.
- `express.urlencoded({ extended: true })` processes HTML form data and makes it available through `req.body`.

Mongoose connects to the local MongoDB database using:

```text
mongodb://localhost:27017/userdb
```

MongoDB must be installed and running before the application can store or retrieve user information.

When the database connection is successful, a confirmation message is displayed in the terminal. If the connection fails, the error is displayed using `console.error()`.

The Express application runs on port `3000`, so it can be accessed through:

```text
http://localhost:3000
```

## 5. User schema and model

The Mongoose `userSchema` defines four main fields:

- `username`: required string and must be unique.
- `email`: required string and must also be unique.
- `password`: required string used during login.
- `createdAt`: stores the date and time when the user record is created using `Date.now`.

The following model is created from the schema:

```js
mongoose.model("User", userSchema)
```

The `User` model is then used by different routes to save and retrieve information from MongoDB.

The unique settings on username and email help prevent duplicate records. Duplicate entries are handled by the registration route.

## 6. Home page and registration/login forms

The `GET /` route displays the main page of the application.

It contains three main options:

- A registration form where the user enters a username, email, and password. The form sends data to `/signup` using POST.
- A login form where the user enters a username and password. The form sends data to `/login` using POST.
- A link to `/users` for viewing the stored user records.

The form fields use the HTML `required` attribute to prevent empty submissions. The registration email field also uses `type="email"` for basic browser validation.

The HTML for this page is returned directly from the Express route instead of using a separate template engine.

<img width="1423" height="1105" alt="image" src="https://github.com/user-attachments/assets/00ba3d20-76d0-452f-b47c-57cc0b3e01f9" />


## 7. User registration: POST /signup

The `/signup` route handles new user registration.

The registration process performs the following steps:

1. Reads `username`, `email`, and `password` from `req.body`.
2. Creates a new `User` object containing these values.
3. Saves the new user to MongoDB using `await newUser.save()`.
4. Displays a successful registration message when the record is stored correctly.
5. Provides a link that allows the user to return to the home page.

If MongoDB returns duplicate-key error `11000`, the application responds with HTTP status `400` and informs the user that the username or email already exists.

For other database errors, HTTP status `500` is returned with a registration failure message.

Once registration succeeds, the saved user can also be retrieved through the `/users` route.

<img width="1451" height="1084" alt="image" src="https://github.com/user-attachments/assets/3c88221f-3985-443c-9854-3e8bf8b5bbe4" />


## 8. User login: POST /login

The `/login` route reads the submitted username and password.

It searches MongoDB using:

```js
User.findOne({ username })
```

If no matching user exists, the server returns HTTP status `401` with **“User not found.”**

If the username exists but the password does not match, it returns HTTP status `401` with **“Incorrect password.”**

When both username and password are correct, the application displays a successful login message and provides a link back to the home page.

If an unexpected database error occurs, HTTP status `500` is returned with **“Login failed.”**

This implementation only demonstrates basic credential checking. It does not create a session or authentication token to keep the user logged in.

<img width="920" height="703" alt="image" src="https://github.com/user-attachments/assets/50a5c5fc-1b64-4058-8ee4-b6cb71483f34" />


## 9. Listing users: GET /users

The `/users` route retrieves the stored user records using:

```js
User.find()
```

The returned records are displayed in an HTML table containing:

- Username
- Email
- Created At

Each MongoDB document is converted into a table row. A link is also provided for returning to the main page.

If retrieving the user records fails, the server responds with HTTP status `500` and the message **“Failed to retrieve users.”**

Currently, this route displays all stored users and does not require authentication or use pagination.

<img width="931" height="697" alt="image" src="https://github.com/user-attachments/assets/3f71b194-c964-49fc-a76f-5c108912e23a" />


## 10. Route summary

| Method | Route | Purpose |
|---|---|---|
| GET | `/` | Displays registration, login, and user-list options. |
| POST | `/signup` | Creates and saves a new user in MongoDB. |
| POST | `/login` | Finds a user and checks the submitted password. |
| GET | `/users` | Retrieves stored users and displays them in a table. |

## 11. Running the application

To run the application from the `Experiment13A` folder:

1. Make sure MongoDB is installed and running.
2. Install the required dependencies using:

```bash
npm install
```

3. Start the Express server using:

```bash
node server.js
```

4. Open the following address in a browser:

```text
http://localhost:3000
```

The user can then register an account, test the login functionality, or select **View All Users** to see the records stored in MongoDB.

The current project uses `node server.js` directly to start the application.

## 12. Scope and security limitations

This application is mainly designed to demonstrate Express and MongoDB concepts and is not suitable as a production authentication system.

- Passwords are stored as plain text. A real application should securely hash passwords before storing them.
- The login route only verifies credentials and does not create a session or authentication token.
- There is no logout functionality or access control.
- `/users` can display stored usernames and email addresses without requiring authentication.
- User-provided values should be properly escaped before inserting them into generated HTML.
- The application mainly depends on basic HTML validation and Mongoose schema rules.
- The MongoDB connection string is
