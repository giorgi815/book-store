document.addEventListener("DOMContentLoaded", () => {
  const bookSection = document.querySelector('.books-container');

  const params = new URLSearchParams(window.location.search);
  const bookId = params.get("id");
  console.log("Book ID from URL:", bookId);

  bookSection.innerHTML = `
    <div class="loader">
      <div class="spinner"></div>
    </div>
  `;


  async function fetchBook() {
    try {

      const bookResponse = await fetch(`https://fakerestapi.azurewebsites.net/api/v1/Books/${bookId}`);
      const book = await bookResponse.json();

  
      const coverResponse = await fetch(`https://fakerestapi.azurewebsites.net/api/v1/CoverPhotos/books/covers/${bookId}`);
      const cover = await coverResponse.json();

  
      renderBook(book, cover.url);
    } catch (error) {
      console.error(error);
      bookSection.innerHTML = "<p>Failed to load book details.</p>";
    }
  }

  fetchBook();

  function renderBook(book, coverUrl) {
    bookSection.innerHTML = `
      <div class="card m-4" style="max-width: 600px; margin: auto;">
        <img src="${coverUrl}" class="card-img-top" alt="${book.title} cover">
        <div class="card-body">
          <h3 class="card-title">${book.title}</h3>
          <p class="card-text">${book.description || "No description available."}</p>
          <p class="card-text"><strong>Pages:</strong> ${book.pageCount}</p>
          <p class="card-text"><small class="text-muted">Published: ${new Date(book.publishDate).toLocaleDateString()}</small></p>
          <a href="index.html" class="btn btn-primary">Back to Books</a>
        </div>
      </div>
    `;
  }
});
