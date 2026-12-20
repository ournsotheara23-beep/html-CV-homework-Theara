// 1. Initial data stored in an array of objects
let books = [
    { id: "1", title: "JavaScript Basics", author: "Sokha", category: "Programming" },
    { id: "2", title: "World History", author: "Maly", category: "History" }
];

// Track editing
let editIndex = null;

// Get HTML elements
const bookForm = document.getElementById("bookForm");
const bookIdInput = document.getElementById("bookId");
const bookTitleInput = document.getElementById("bookTitle");
const bookAuthorInput = document.getElementById("bookAuthor");
const bookCategoryInput = document.getElementById("bookCategory");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const tableBody = document.getElementById("bookTableBody");

// 2. Display books in table
function renderTable() {
    tableBody.innerHTML = "";

    books.forEach((book, index) => {
        const row = document.createElement("tr");

        row.innerHTML = 
            <><td>${book.id}</td><td>${book.title}</td><td>${book.author}</td><td>${book.category}</td><td>
            <div class="actions-cell">
              <button type="button" class="icon-btn"
                title="Edit" onclick="editBook(${index})">
                Edit
              </button>

              <button type="button" class="icon-btn"
                title="Delete" onclick="deleteBook(${index})">
                Delete
              </button>
            </div>
          </td></>
        ;

        tableBody.appendChild(row);
    });
}

// 3. Add and Update books
bookForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newBook = {
        id: bookIdInput.value.trim(),
        title: bookTitleInput.value.trim(),
        author: bookAuthorInput.value.trim(),
        category: bookCategoryInput.value
    };

    if (editIndex === null) {
        books.push(newBook);
    } else {
        books[editIndex] = newBook;
        editIndex = null;

        submitBtn.textContent = "Add Book";
        cancelBtn.classList.add("hidden");
    }

    bookForm.reset();
    renderTable();
});

// 4. Edit book
function editBook(index) {
    const book = books[index];

    bookIdInput.value = book.id;
    bookTitleInput.value = book.title;
    bookAuthorInput.value = book.author;
    bookCategoryInput.value = book.category;

    editIndex = index;

    submitBtn.textContent = "Update Book";
    cancelBtn.classList.remove("hidden");
}

// 5. Cancel editing
cancelBtn.addEventListener("click", function () {
    editIndex = null;

    bookForm.reset();

    submitBtn.textContent = "Add Book";
    cancelBtn.classList.add("hidden");
});

// 6. Delete book
function deleteBook(index) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this book?"
    );

    if (confirmDelete) {
        books.splice(index, 1);

        if (editIndex === index) {
            editIndex = null;
            bookForm.reset();

            submitBtn.textContent = "Add Book";
            cancelBtn.classList.add("hidden");
        } else if (editIndex !== null && editIndex > index) {
            editIndex--;
        }

        renderTable();
    }
}

// 7. Initial table display
renderTable();