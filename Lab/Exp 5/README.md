# Experiment 5: JavaScript Fundamentals and Methods

**Course:** Backend Development  
**Student:** Harshit Singh  
**SAP ID:** 590015972  
**Experiment:** JavaScript arrays, objects, functions, methods, and a small library program  

---

## 1. Aim
To practice JavaScript fundamentals by creating and updating arrays and objects, defining and calling a function, applying common string/array/object operations, and writing a small in-memory library program that can add and find books.

---

## 2. Learning Objectives
- Declare values with `const` and `let`.
- Create arrays and objects and read their values.
- Use `push()` to append an array item.
- Define and invoke a function with a parameter and return value.
- Use string methods to change letter case and split text into words.
- Read and update array elements.
- Add and update object properties.
- Store structured records in an array and search with `find()`.
- View output in the browser developer console and the Node.js terminal.

---

## 3. Files and Execution
- `index.html`: A browser page that loads `script.js`. Open `index.html` in a browser and use the developer console (<kbd>F12</kbd>) to view its output.
- `script.js`: Demonstrates an array, a student object, and a greeting function.
- `script2.js`: Demonstrates string, array, and object operations. It is a standalone Node.js script. Run it from this folder with:
  ```bash
  node script2.js
  ```
- `library.js`: Demonstrates an in-memory book library and a title search. Run it with:
  ```bash
  node library.js
  ```
- `screenshots/`: Contains the captured screenshots illustrating terminal and browser execution.

---

## 4. Task 1: Arrays, Objects, and Functions
The browser page displays the heading *"Exp 5: JavaScript Demo"* and loads `script.js`.

### Array Demonstration
The script declares a `fruits` array containing `['Apple', 'Banana', 'Mango']`. It prints the original array, appends `'Orange'` using `fruits.push("Orange")`, and prints the updated array.

### Object Demonstration
The script creates a `student` object with `name`, `age`, and `course` properties. It prints the complete object and accesses the student's name using dot notation (`student.name`).

### Function Demonstration
The `greet(name)` function accepts a parameter and returns a greeting using a template literal. The script calls it with `"Student"` and logs the greeting.

![Experiment 5 Task 1: Terminal Output](./screenshots/task1_terminal.jpg)

---

## 5. Task 2: String, Array, and Object Methods
`script2.js` groups its demonstrations into three console sections.

### String Methods
- The string `"Backend Development"` is printed as the original value.
- `.toUpperCase()` produces `"BACKEND DEVELOPMENT"`.
- `.toLowerCase()` produces `"backend development"`.
- `.split(" ")` separates the string at space and returns `["Backend", "Development"]`.

### Array Methods and Element Access
- The `items` array starts with `["Node", "Express"]`.
- `items.push("MongoDB")` appends `"MongoDB"`.
- `items[0]` reads the first item (`"Node"`).
- Assigning `"Node.js"` to `items[0]` updates the first item.

### Object Property Operations
- The `user` object starts with `{ name: "John", role: "Dev" }`.
- Assigning `user.age = 25` adds a new property.
- `user.name` reads the name property.
- Assigning `"Senior Dev"` to `user.role` updates the role property.

![Experiment 5 Task 2: String, Array, and Object Methods Output](./screenshots/task2_terminal.jpg)

---

## 6. Task 3: Browser Page and Developer Console
`index.html` is a minimal HTML document that links `script.js`. The script's output is logged directly to the browser's developer console (<kbd>F12</kbd>).

The browser developer console displays the array before and after `push()`, the student object inspection tree, and the formatted greeting message.

![Experiment 5 Task 3: Browser Console Output](./screenshots/task3_browser_console.jpg)

---

## 7. Task 4: In-Memory Library Program
`library.js` demonstrates using an array of structured objects to model an in-memory book catalog:

- `library` is initialized as an array of book objects.
- `addBook(title, author)` creates a book record and appends it with `.push()`.
- Sample books added: *"Clean Code"*, *"The Pragmatic Programmer"*, and *"JavaScript: The Good Parts"*.
- `findBook(title)` searches the collection using `Array.prototype.find()` with an exact string match.
- The script logs all cataloged records and demonstrates retrieving a specific book by title.

```javascript
const library = [];

function addBook(title, author) {
  library.push({ title, author });
}

function findBook(title) {
  return library.find(book => book.title === title);
}

addBook("Clean Code", "Robert C. Martin");
addBook("The Pragmatic Programmer", "Andrew Hunt & David Thomas");
addBook("JavaScript: The Good Parts", "Douglas Crockford");

console.log("All Books:", library);
console.log("Search Result:", findBook("Clean Code"));
```

---

## 8. Concepts Used
- **Variables:** `const` for immutable bindings; `let` where array and object references or loop states modify.
- **Arrays:** Ordered zero-indexed collections created with literal syntax and manipulated via methods (`push`, `find`).
- **Objects:** Key-value pairs accessed and modified using dot notation.
- **Functions:** Reusable blocks accepting parameters and returning values.
- **Template Literals:** Multi-line string interpolation using backticks (`` `...` ``).
- **String & Array Built-ins:** `toUpperCase()`, `toLowerCase()`, `split()`, `push()`, `find()`.

---

## 9. Expected Outcome
The browser console displays the fruit array before and after `Orange` is appended, the student object properties, and the greeting output. Running `script2.js` in Node.js logs string case conversions, split arrays, and mutated object states. Running `library.js` outputs the structured book array and retrieved book query.

---

## 10. Conclusion
Experiment 5 introduces core JavaScript data structures and built-in manipulation methods. It demonstrates array mutability, object manipulation, functional encapsulation, and in-memory searching with `Array.prototype.find()`. These fundamental concepts serve as the direct foundation for developing asynchronous backend controllers and handling data models in Node.js and Express.
