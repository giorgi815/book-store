const container = document.querySelector(".container")

fetch("https://fakerestapi.azurewebsites.net/api/v1/CoverPhotos").then(resp => resp.json())
.then(data => {
  console.log(data)
})