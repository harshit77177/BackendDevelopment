# Experiment 07: DOM Manipulation

## 1. Aim

To understand and use JavaScript DOM operations for selecting HTML elements and handling button clicks to modify text, change styles, add new elements, and remove existing elements from a webpage.

## 2. Learning objectives

- Understand how an HTML page is represented using the DOM tree.
- Select HTML elements using `document.getElementById()`.
- Handle button clicks using `addEventListener()`.
- Modify element text using `textContent`.
- Add or remove CSS classes using `classList`.
- Create new HTML elements using `document.createElement()`.
- Insert new elements using `appendChild()`.
- Identify and safely remove the last element from a container.

## 3. Project files and technologies

- `index.html` contains the webpage structure, CSS styles, initial elements, and four buttons.
- `script.js` contains the JavaScript code used for DOM manipulation and event handling.
- `sceernshots/` stores screenshots of different DOM operations.
- **HTML5** is used to define the structure and content of the webpage.
- **CSS** is used to design the page and define the highlighted state.
- **JavaScript** is used to interact with and modify DOM elements.

The experiment can be executed by opening `index.html` directly in a web browser. The JavaScript file is connected using `<script src="./script.js"></script>`, so no backend server or additional package installation is needed.

## 4. Initial page and DOM structure

The webpage uses the HTML5 document structure with English as the document language. It also includes UTF-8 character encoding and a viewport meta tag for proper display. The browser tab title is **“Experiment 07 - DOM Manipulation.”**

The body contains:

- An `<h1>` element with `id="heading"` and the initial text **“DOM Manipulation.”**
- A paragraph with `id="message"` containing the starting message.
- A `<div>` with `id="container"` and `class="box"`.
- Two paragraphs inside the container named **“First item”** and **“Second item.”**
- Four buttons with IDs `changeBtn`, `styleBtn`, `addBtn`, and `removeBtn`.
- A script tag that connects the webpage with `script.js`.

The IDs allow JavaScript to easily identify specific elements. The `box` class defines the default appearance of the container, while the `item` class is applied to the paragraph items.


<img width="1126" height="525" alt="image" src="https://github.com/user-attachments/assets/b4a14f78-b80a-4c36-aaf0-5e80217251ae" />


## 5. CSS and page presentation

The CSS is written inside the `<style>` section of the HTML document:

- The `body` uses Arial with sans-serif as a fallback font, a maximum width of 600 pixels, vertical margins of 40 pixels, and 20 pixels of padding.
- `.box` gives the container a light-gray background, padding, and spacing.
- `.highlight` changes the background of the container to yellow.
- `button` styling provides padding, spacing, and a pointer cursor.

Instead of changing the background color directly through JavaScript, the program toggles the `highlight` CSS class. This keeps the styling responsibility in CSS while JavaScript controls when the style is applied.

## 6. Button 1: Change Text

When the user clicks `changeBtn`, JavaScript changes the content of two existing elements:

- `heading.textContent` changes to **“DOM Manipulation Successful!”**
- `message.textContent` changes to **“The paragraph text has been changed using JavaScript.”**

The `textContent` property is used to replace the existing text of an HTML element. The assigned value is treated as normal text and is not interpreted as HTML code.

## 7. Button 2: Change Style

The `styleBtn` button changes the appearance of the container using:

<img width="1152" height="441" alt="image" src="https://github.com/user-attachments/assets/760c7a8a-f093-4399-9c18-a7baa60996ea" />


The `classList.toggle()` method adds the `highlight` class when it is not present and removes it when it is already active. Therefore, clicking the button repeatedly switches the container between the normal gray background and the yellow highlighted background.

## 8. Button 3: Add Element

When `addBtn` is clicked, the program performs the following operations:

1. A new paragraph is created using `document.createElement("p")`.
2. Its text is set to **“New item added using the DOM!”** with `textContent`.
3. The `item` class is assigned using `classList.add("item")`.
4. The new paragraph is inserted into the container using `container.appendChild(newItem)`.

Every click creates a new paragraph and places it at the end of the container. This demonstrates how JavaScript can dynamically create and insert DOM elements after the webpage has loaded.

<img width="1097" height="497" alt="image" src="https://github.com/user-attachments/assets/3b5957af-d78d-444e-b5c6-d4329a1489ef" />


## 9. Button 4: Remove Element

When `removeBtn` is clicked, JavaScript uses `container.lastElementChild` to find the last element inside the container.

If an element exists, the `.remove()` method deletes it from the page. This may remove an original item or an item created using the Add Element button.

The `if (lastItem)` condition ensures that the program does not produce an error when the container has no elements left. Each click removes one element until the container becomes empty.

<img width="1100" height="531" alt="image" src="https://github.com/user-attachments/assets/5703b608-4e72-4d5f-a35e-85d9e8278b91" />


## 10. DOM APIs and concepts used

- **`document.getElementById(id)`** selects an HTML element using its ID.
- **`addEventListener("click", handler)`** executes a function when a button is clicked.
- **`textContent`** is used to read or modify the text of an element.
- **`classList.toggle(name)`** adds or removes a CSS class depending on its current state.
- **`classList.add(name)`** adds a CSS class to an element.
- **`document.createElement(tagName)`** creates a new HTML element.
- **`appendChild(node)`** inserts a new child element at the end of a parent.
- **`lastElementChild`** returns the final child element of a container.
- **`Element.remove()`** deletes an element from the webpage.
- **Arrow functions** are used to write simple callback functions for button click events.

## 11. Expected result

After opening the webpage, the original heading, paragraph, gray container with two items, and four control buttons are displayed.

The **Change Text** button modifies the heading and paragraph text. The **Change Style** button switches the container between gray and yellow. The **Add Element** button creates and adds a new paragraph, while the **Remove Element** button deletes the last available paragraph from the container.

## 12. Conclusion

Experiment 07 shows how JavaScript can use the DOM to dynamically interact with an HTML webpage. The experiment demonstrates changing text, switching CSS classes, creating new elements, adding them to the page, and safely removing existing elements. It also shows how HTML, CSS, and JavaScript work together to manage webpage structure, appearance, and user interaction.
