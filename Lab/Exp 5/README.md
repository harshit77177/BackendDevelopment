Experiment 5: JavaScript Fundamentals and Methods
Course: Backend Development

Student: Harshit Singh

Roll number: 590015972

Experiment: JavaScript arrays, objects, functions, methods, and a small library program

1. Aim
To practice JavaScript fundamentals by creating and updating arrays and objects, defining and calling a function, applying common string/array/object operations, and writing a small in-memory library program that can add and find books.

2. Learning objectives
Declare values with const and let.
Create arrays and objects and read their values.
Use push() to append an array item.
Define and invoke a function with a parameter and return value.
Use string methods to change letter case and split text into words.
Read and update array elements.
Add and update object properties.
Store structured records in an array and search with find().
View output in the browser developer console and the Node.js terminal.
3. Files and execution
index.html is a small browser page that loads script.js.
script.js demonstrates an array, a student object, and a greeting function. Open index.html in a browser and use the developer console (F12) to view its output.
script2.js demonstrates string, array, and object operations. It is a standalone Node.js script and is not loaded by index.html. Run it from this folder with node script2.js.
pbl.js demonstrates an in-memory book library and a title search. It is also standalone; run it with node pbl.js.
sceernshot/ contains the screenshots placed in the sections below, each next to the exercise it illustrates.
4. Task 1: Arrays, objects, and functions
The browser page displays the heading “Exp 5: JavaScript Demo” and tells the user to open the browser console. It loads script.js with a <script> element.

Array demonstration
The script declares a fruits array containing Apple, Banana, and Mango. It prints the original array, appends Orange with fruits.push("Orange"), and then prints the updated array. This demonstrates array creation, logging, and adding an element to the end of an array.

Object demonstration
The script creates a student object with name, age, and course properties. It prints the complete object and accesses the student’s name with dot notation (student.name).

Function demonstration
The greet(name) function accepts a name and returns a greeting using a template literal. The script calls it with "Student" and prints the returned message.

