const container = document.querySelector(".authors-container")

async function fetchAuth() {
  try {
    const response = await fetch(
      "https://fakerestapi.azurewebsites.net/api/v1/Authors"
    );

    const auth = await response.json();

    container.innerHTML = ""


    renderAuthors(auth.slice(0, 12));
  } catch (error) {
    container.innerHTML = "<p>Failed to load authors</p>"
    console.log(error);
  }

}

fetchAuth();


function renderAuthors(auth){

  auth.forEach(el => {
      let card = document.createElement("div")

      card.innerHTML = `
        <div class="card" style="width: 15rem;">
  <img src="..." class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${el.firstName}</h5>
    <p class="card-text">${el.lastName}</p>
    <a href="#" class="btn btn-primary">Read author's books</a>
  </div>
</div>
      `

      container.appendChild(card)
  });
}