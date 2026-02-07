// Load books from localStorage
let books = JSON.parse(localStorage.getItem("books")) || [];

// DOM elements
const bookTitle = document.getElementById("bookTitle");
const category = document.getElementById("category");
const shelf = document.getElementById("shelf");
const row = document.getElementById("row");
const addBtn = document.querySelector("button");
const message = document.querySelector(".message");

const searchTitle = document.getElementById("searchTitle");
const findBtn = document.querySelectorAll("button")[1];
const result = document.querySelector(".result");

const tableBody = document.querySelector("tbody");

// VALIDATION FUNCTION 
function isOnlyLetters(str) {
  if (str === "") return false;
  for (let i = 0; i < str.length; i++) {
    let char = str[i].toLowerCase();
    if ((char < "a" || char > "z") && char !== " ") {
      return false;
    }
  }
  return true;
}

// event handling
addBtn.addEventListener("click", function () {

  // Empty fields check
    if (
    bookTitle.value === "" &&
    category.value === "" &&
    shelf.value === "" &&
    row.value === ""
  ) {
    message.textContent = "❌ Please Fill In All Fields";
    message.style.color = "red";
    return;
  }
  if (
    bookTitle.value === "" 
  ) {
    message.textContent = "❌ Please Fill the Title";
    message.style.color = "red";
    return;
  }
 if (  
    category.value === ""
  ) {
    message.textContent = "❌ Please Fill In category";
    message.style.color = "red";
    return;
  }
  if (  
    shelf.value === ""
  ) {
    message.textContent = "❌ Please Fill In shelf";
    message.style.color = "red";
    return;
  }
  if (  
    row.value === ""
  ) {
    message.textContent = "❌ Please Fill In row";
    message.style.color = "red";
    return;
  }

  // validate shelf and row
  if (Number(shelf.value) < 1 || Number(row.value) < 1) {
    message.textContent = "❌ Please Enter A positive Number";
    message.style.color = "red";
    return;
  }

  // Validate Book Title
  if (!isOnlyLetters(bookTitle.value)) {
    message.textContent = "❌ Book title can only contain letters";
    message.style.color = "red";
    return;
  }

  // Validate Category
  if (!isOnlyLetters(category.value)) {
    message.textContent = "❌ Category can only contain letters";
    message.style.color = "red";
    return;
  }

  // Create book object
  let book = {
    title: bookTitle.value.toLowerCase(),
    category: category.value.toLowerCase(),
    shelf: shelf.value,
    row: row.value
  };

  // Save book
  books.push(book);
  localStorage.setItem("books", JSON.stringify(books));

  displayBooks();

  message.textContent = "✅ Book added successfully";
  message.style.color = "green";

  // Clear inputs
  bookTitle.value = "";
  category.value = "";
  shelf.value = "";
  row.value = "";
});

// ------------------ DISPLAY BOOKS ------------------
function displayBooks() {
  tableBody.innerHTML = "";
  for (let i = 0; i < books.length; i++) {
    let tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${books[i].title}</td>
      <td>${books[i].category}</td>
      <td>${books[i].shelf}</td>
      <td>${books[i].row}</td>
    `;
    tableBody.appendChild(tr);
  }
}

// ------------------ SEARCH BOOK ------------------
findBtn.addEventListener("click", function () {

  if (searchTitle.value === "") {
    result.textContent = "❌ Please enter a book title";
    result.style.color = "red";
    return;
  }

  if (!isOnlyLetters(searchTitle.value)) {
    result.textContent = "❌ Search can only contain letters";
    result.style.color = "red";
    return;
  }

  let foundBook = null;
  for (let i = 0; i < books.length; i++) {
    if (books[i].title.includes(searchTitle.value.toLowerCase())) {
      foundBook = books[i];
      break;
    }
  }

  if (foundBook) {
    result.textContent =
      "✅ Shelf " +
      foundBook.shelf +
      ", Row " +
      foundBook.row +
      ", Category (" +
      foundBook.category +
      ")";
    result.style.color = "green";
  } else {
    result.textContent = "❌ The book is not in the library";
    result.style.color = "red";
  }
});

// ------------------ SHOW SAVED BOOKS ------------------
displayBooks();