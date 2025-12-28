const container = document.querySelector(".books-container");
const aside = document.querySelector("aside")


container.innerHTML = `
  <div class="loader">
    <div class="spinner"></div>
  </div>
`;



async function fetchBooks() {
  try {
    const response = await fetch(
      "https://fakerestapi.azurewebsites.net/api/v1/Books"  
    );

    const books = await response.json();

  
    container.innerHTML = "";


    renderBooks(books.slice(0, 12));
  } catch (error) {
    container.innerHTML = "<p>Failed to load books.</p>";
    console.error(error);
  }
}

fetchBooks();


function renderBooks(books) {
  books.forEach(book => {
    const cardWrapper = document.createElement("div");

    cardWrapper.innerHTML = `
      <div class="card m-2" style="width: 18rem;">
        <img
          src="https://via.placeholder.com/286x180?text=Book+Cover"
          class="card-img-top"
          alt="Book cover"
        >
        <div class="card-body">
          <h5 class="card-title">${book.title}</h5>
          <p class="card-text">${book.description || "No description available."}</p>
          <p class="card-text"><strong>Pages:</strong> ${book.pageCount}</p>
          <p class="card-text"><small class="text-muted">Published: ${new Date(book.publishDate).toLocaleDateString()}</small></p>
          <button class="btn btn-primary" data-book-id="${book.id}">View Details</button>
        </div>
      </div>
    `;

    const button = cardWrapper.querySelector(".btn-primary");
    button.addEventListener("click", () => {
      const bookId = button.dataset.bookId;
      fetch(`https://fakerestapi.azurewebsites.net/api/v1/CoverPhotos/books/covers/${bookId}`)
        .then(resp => resp.json())
        .then(data => {
          console.log("Cover data:", data);
          window.location.href = `books.html?id=${bookId}`;
        });
    });

    container.appendChild(cardWrapper);
  });
}