# Assignment 1: Notes Manager

A simple browser-based Notes Manager built with HTML, CSS, and JavaScript.

## Features

- Add new notes
- Mark notes as completed or pending
- Edit existing notes
- Delete one note or clear all notes
- Filter notes by all, pending, or completed
- Save notes permanently in `localStorage`

## Files

- `index.html` - complete Notes Manager app

## How to Run

Open `index.html` in any modern web browser.

## Implementation Snippet

The application reads the saved note collection from browser storage and writes it back after an add, edit, delete, or status update. This code is taken from `index.html`.

```js
const STORAGE_KEY = 'assignment1NotesManager';

function getNotes() {
  const json = localStorage.getItem(STORAGE_KEY);
  if (!json) return [];
  return JSON.parse(json);
}

function saveNotes(notes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}
```
## Output

<img width="1527" height="933" alt="image" src="https://github.com/user-attachments/assets/1282d314-17ab-41ad-ad65-49b50f20d326" />

<img width="1611" height="870" alt="image" src="https://github.com/user-attachments/assets/1877e87f-28c1-4494-81b4-e2588af11fcf" />


## Key Learning Points

- `localStorage` keeps data after the browser tab is closed.
- `JSON.stringify()` converts the note array into text for storage.
- `JSON.parse()` restores the stored text to a usable JavaScript array.
- Rendering the list again after each change keeps the interface and data synchronized.
