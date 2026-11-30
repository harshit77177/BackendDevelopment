# Experiment 08: Programs to Demonstrate DOM and Event Handling

**Course:** Backend Development  
**Author:** Harshit Singh  
**SAP ID:** 590015972  

---

## 1. Objective
To learn and demonstrate **DOM (Document Object Model) manipulation** and **event handling**, and build an interactive practical web application.

---

## 2. Directory Structure

```
Experiment 08/
├── index.html                               # Experiment 08 dashboard
├── README.md                                # Experiment documentation
│
├── Part_B_DOM_Manipulation/                 # DOM Manipulation
│   ├── index.html                           # Interactive DOM playground
│   ├── dom_demo.js                          # Selecting, modifying, creating, and removing nodes
│   └── style.css                            # Styling
│
├── Part_C_Event_Handling/                   # Event Handling
│   ├── index.html                           # Interactive Event demo page
│   ├── events_demo.js                       # Click, keyboard, form events, bubbling & delegation
│   └── style.css                            # Styling
│
└── Part_D_Practical_Exercise_ToDo_App/      # Practical Exercise
    ├── index.html                           # To-Do application UI
    └── app.js                               # State, ES6 class, DOM rendering & event delegation
```


## 3. Learning objectives

- Link an external JavaScript file with an HTML webpage.
- Access HTML elements using `document.getElementById()`.
- Create a class for storing task information.
- Check and clean user input using `trim()`.
- Display task data dynamically as HTML elements.
- Work with mouse click and keyboard events.
- Use event delegation for handling actions on dynamically created tasks.
- Update arrays using the spread operator, `map()`, and `filter()`.
- Work with DOM features such as `textContent`, `dataset`, and `classList`.

## 4. Project files and technologies

- `index.html` contains the webpage structure and CSS styling.
- `app.js` manages the task data and contains the logic for adding, completing, and deleting tasks.
- `screenshots/` stores screenshots showing different stages of the application.
- **HTML** provides the heading, input field, button, and task list.
- **CSS** controls the page design, task layout, completed-task style, and Delete button appearance.
- **JavaScript** manages task information and dynamically updates the webpage.

The application can be used by opening `index.html` directly in a browser. It does not require any server, external library, package, or backend.

## 5. Page structure and initial state

The HTML page uses English as its document language and includes UTF-8 character encoding along with a viewport meta tag. The browser tab title is **“ES6 To-Do App.”**

The page contains:

- An `<h1>` heading with the text **“My To-Do List.”**
- A text input with `id="taskInput"` where the user can enter a task.
- An Add button with `id="addBtn"`.
- An empty unordered list with `id="taskList"` where tasks are displayed.
- A script element that connects the page with `app.js`.

Initially, the task list is empty. Tasks appear dynamically when the user adds them.

<img width="1118" height="638" alt="image" src="https://github.com/user-attachments/assets/f979810a-0b02-44b1-a51a-b0e745f47a07" />


## 6. CSS and visual presentation

The CSS is included inside the `<style>` section of `index.html`:

- The body uses Arial font, a maximum width of 500 pixels, centered margins, padding, and a light-gray background.
- The main heading is aligned to the center.
- The input field contains padding and takes about 65% of the available width.
- Buttons include padding and display a pointer cursor when hovered.
- Default markers and padding are removed from the task list.
- Every task appears as a white row using flexbox for proper alignment.
- The `.done` class displays completed tasks with gray text and a line through the task title.
- The `.delete-btn` class gives the Delete button a red background with white text.

These styles provide a simple and clear interface for managing tasks.

## 7. Task data and `Task` class

The JavaScript begins with an empty `tasks` array. It also selects the input field, Add button, and task list using their element IDs.

The `Task` class is used to create task objects containing:

- `id`: a unique value created using `Date.now() + Math.random()`.
- `title`: the task entered by the user.
- `completed`: initially set to `false`.

All tasks are stored temporarily in the JavaScript `tasks` array. Since the application does not use local storage, a database, or a backend, refreshing or closing the page removes the existing tasks.

## 8. Rendering tasks

The `renderTasks()` function displays the current contents of the `tasks` array on the webpage.

It performs the following operations:

1. Clears the existing task list using `list.innerHTML = ""`.
2. Goes through the `tasks` array using `forEach()`.
3. Creates an `<li>` element for each task and a `<span>` for its title.
4. Uses `textContent` to safely display the task title.
5. Applies the `done` class when the task has been completed.
6. Creates a Delete button and assigns the `delete-btn` class.
7. Adds the task title and Delete button to the list row.
8. Stores the task ID using `li.dataset.id` and adds the row to the task list.

This function keeps the displayed task list synchronized with the data stored in the `tasks` array.

<img width="1022" height="476" alt="image" src="https://github.com/user-attachments/assets/bcc1b6cc-f0d5-46d2-9f4a-b1fea32ede15" />


## 9. Adding a task

The `addTask()` function takes the value entered in the input field and uses `trim()` to remove unnecessary spaces from the beginning and end.

If the resulting title is empty, an alert is displayed asking the user to enter a task. The input field is focused again, and no new task is created.

For a valid title, a new `Task` object is created and added to the `tasks` array using the spread operator. The input field is then cleared, `renderTasks()` is called, and focus returns to the input.

The user can add a task in two ways:

- Clicking the **Add** button.
- Pressing the **Enter** key while typing in the input field.

Both actions execute the same `addTask()` function.

## 10. Completing and deleting tasks

Instead of adding a separate click event to every task, the application attaches one event handler to the complete task list. This technique is known as **event delegation**.

When the user clicks inside the task list:

1. `event.target.closest("li")` identifies the task row that was clicked.
2. If no task row is found, the function stops.
3. The task ID is obtained from `li.dataset.id` and converted into a number.
4. If the Delete button was clicked, `filter()` removes the selected task from the array.
5. Otherwise, `map()` is used to change the selected task's `completed` value.
6. `renderTasks()` runs again to display the updated task list.

Clicking on a task switches its completed state and applies or removes the `.done` style. Clicking the Delete button completely removes that task from the list.

<img width="1037" height="510" alt="image" src="https://github.com/user-attachments/assets/45fe4a17-81d0-48d7-93d8-1a933ba07bb8" />


## 11. JavaScript and DOM concepts used

- **`document.getElementById()`** selects specific elements using their IDs.
- **`class Task`** defines the properties of each task object.
- **`addEventListener()`** handles button clicks and keyboard input.
- **`trim()`** removes extra spaces from user input.
- **`alert()` and `focus()`** handle invalid empty input and return focus to the text field.
- **Spread syntax (`...tasks`)** creates a new array when a task is added.
- **`forEach()`** processes each task during rendering.
- **`createElement()`** creates new HTML elements dynamically.
- **`appendChild()`** inserts created elements into the page.
- **`textContent`** safely displays task titles.
- **`dataset`** stores the ID of each task in its list element.
- **`closest()`** identifies the related task row when an element inside it is clicked.
- **`map()`** updates the completion status of a selected task.
- **`filter()`** removes a selected task from the array.
- **`classList.add()`** applies CSS classes to elements.

## 12. Expected result

When the application is opened, an empty to-do list is displayed. The user can type a task and click **Add** or press **Enter** to create it.

Each new task appears with a Delete button. Clicking the task changes its completed state and displays the completed style. Clicking **Delete** removes that task from the list.

If the user tries to add an empty task or enters only spaces, an alert is displayed and no task is created.

## 13. Scope and limitations

- Tasks are temporarily stored in memory and disappear after refreshing the webpage.
- The application does not provide task editing, due dates, categories, or filtering.
- No database or backend is used for permanent task storage.
- Task IDs are generated using the current time with a random value instead of permanent identifiers.
- Empty input is handled using an alert rather than an inline error message.
- The application focuses mainly on basic task creation, completion, and deletion.

## 14. Conclusion

Experiment08 demonstrates how HTML, CSS, and JavaScript can be combined to create an interactive to-do list application. JavaScript maintains the task data and updates the DOM whenever a task is added, completed, or deleted. The experiment also demonstrates useful concepts such as classes, event handling, event delegation, array methods, and dynamic DOM manipulation.

---

#
