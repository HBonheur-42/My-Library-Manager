const myLibrary = [] ;

function book(title, author, pages, read){
    this.title = title ;
    this.author = author ;
    this.pages = pages ;
    this.read = read ;
    this.id = crypto.randomUUID();
}

const book1 = new book("The Hobbit", "J.R.R. Tolkien", 295, false);
const book2 = new book("Harry Potter", "J.K. Rowling", 350, true);

function addBookToLibrary(){
  const Book = new book(title, author , pages, read);

  myLibrary.push(book);
    }


const bookContainer = document.querySelector("#book-container");

function displayBooks() {
    bookContainer.innerHTML = "";

    myLibrary.forEach((Book) => {
        const bookCard = document.createElement("div");
        bookCard.classList.add("book-card");

        const title = document.createElement("h3");
        title.textContent = Book.title;

        const author = document.createElement("p");
        author.textContent = `Author: ${Book.author}`;

        const pages = document.createElement("p");
        pages.textContent = `Pages: ${Book.pages}`;

        const read = document.createElement("p");
        read.textContent = Book.read ? "Read" : "Not read";

        bookCard.append(title, author, pages, read);

        bookContainer.appendChild(bookCard);
    });
}

const newBookButton = document.querySelector("#new-book-btn");
const bookDialog = document.querySelector("#book-dialog");
const closeDialog = document.querySelector("#close-dialog");

newBookButton.addEventListener("click", () => {
    bookDialog.showModal();
});

closeDialog.addEventListener("click", () => {
    bookDialog.close();
});

const bookForm = document.querySelector("#book-form");

bookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = Number(document.querySelector("#pages").value);
    const read = document.querySelector("#read").checked;

    addBookToLibrary(title, author, pages, read);

    displayBooks();

    bookForm.reset();
    bookDialog.close();
});

const removeButton = document.createElement("button");

removeButton.textContent = "Remove";

removeButton.dataset.id = Book.id;

removeButton.addEventListener("click", () => {
    myLibrary = myLibrary.filter((item) => item.id !== Book.id);

    displayBooks();
});

bookCard.appendChild(removeButton);

Book.prototype.toggleRead = function () {
    this.read = !this.read;
};

const toggleButton = document.createElement("button");

toggleButton.textContent = Book.read
    ? "Mark as Not Read"
    : "Mark as Read";

toggleButton.addEventListener("click", () => {
    Book.toggleRead();

    displayBooks();
});

bookCard.appendChild(toggleButton);